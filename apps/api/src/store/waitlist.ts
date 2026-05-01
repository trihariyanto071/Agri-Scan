import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { config } from '../config.js';

export interface WaitlistEntry {
  id: string;
  email: string;
  source: string | null;
  createdAt: string;
}

const FILE = 'waitlist.json';

interface FileShape {
  version: 1;
  entries: WaitlistEntry[];
}

let cache: FileShape | null = null;
/** Serializes writes so two parallel inserts cannot clobber each other. */
let writeLock: Promise<void> = Promise.resolve();

async function load(): Promise<FileShape> {
  if (cache) return cache;
  await mkdir(config.dataDir, { recursive: true });
  const path = join(config.dataDir, FILE);
  try {
    const raw = await readFile(path, 'utf8');
    const parsed = JSON.parse(raw) as FileShape;
    if (parsed && parsed.version === 1 && Array.isArray(parsed.entries)) {
      cache = parsed;
      return cache;
    }
    cache = { version: 1, entries: [] };
    return cache;
  } catch (err) {
    if (isNoEnt(err)) {
      cache = { version: 1, entries: [] };
      return cache;
    }
    throw err;
  }
}

async function persist(): Promise<void> {
  if (!cache) return;
  const path = join(config.dataDir, FILE);
  const tmp = `${path}.tmp`;
  const body = JSON.stringify(cache, null, 2);
  // Two-step write so a crash mid-flight does not corrupt the file.
  await writeFile(tmp, body, 'utf8');
  await rename(tmp, path);
}

function isNoEnt(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code: string }).code === 'ENOENT'
  );
}

export async function findByEmail(email: string): Promise<WaitlistEntry | null> {
  const data = await load();
  const normalized = email.trim().toLowerCase();
  return data.entries.find((e) => e.email === normalized) ?? null;
}

export async function insert(input: {
  email: string;
  source: string | null;
}): Promise<WaitlistEntry> {
  // Serialize through the lock; the await runs inside the chain.
  let result!: WaitlistEntry;
  writeLock = writeLock.then(async () => {
    const data = await load();
    const normalized = input.email.trim().toLowerCase();
    const existing = data.entries.find((e) => e.email === normalized);
    if (existing) {
      result = existing;
      return;
    }
    const entry: WaitlistEntry = {
      id: randomUUID(),
      email: normalized,
      source: input.source,
      createdAt: new Date().toISOString(),
    };
    data.entries.push(entry);
    await persist();
    result = entry;
  });
  await writeLock;
  return result;
}

export async function count(): Promise<number> {
  const data = await load();
  return data.entries.length;
}
