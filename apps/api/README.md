# @agri-scan/api

Express + TypeScript backend for Agri-Scan. Single workspace inside the
monorepo at `apps/api/`. Powers the waitlist, returns mocked scan results,
and serves as the contract that the React Native client (and ESP32, later)
will share with the web client.

## Stack

- **Runtime**: Node 20+ (uses `crypto.randomUUID`, top-level await, ESM)
- **HTTP**: Express 5
- **Validation**: zod
- **CORS**: `cors` middleware
- **Storage**: JSON file at `data/waitlist.json`. Atomic two-step write
  (`.tmp` then rename) so a crash mid-write cannot corrupt the file.
  Replace with SQLite or Postgres when waitlist outgrows ~5k entries.

## Endpoints

All public routes live under `/api/*` so the web client and any reverse
proxy can route by prefix.

### `GET /api/health`

Liveness probe.

```json
{ "ok": true, "version": "0.1.0", "uptimeSec": 24, "timestamp": "2026-05-01T..." }
```

### `POST /api/waitlist`

Body:
```json
{ "email": "kamu@kebunmu.id", "source": "footer" }
```
- `email`: required, validated by zod (`.email()`).
- `source`: optional free-form tag, max 64 chars. Use it to track where the
  signup came from (`footer`, `qr-poster-bandung`, `mobile-onboarding`).

Response 201:
```json
{ "ok": true, "id": "uuid", "count": 12 }
```

Idempotent on email: a duplicate insert returns the existing entry's id and
the unchanged count. The email is normalized to lowercase before comparison.

Errors:
- 400 `invalid_body` with `details` from zod's `flatten()` if the email
  fails validation.

### `GET /api/waitlist/count`

```json
{ "count": 12 }
```

Public, used by the web client to show "X petani sudah daftar".

### `POST /api/scan/mock`

Body (all optional):
```json
{ "sampleId": "jeruk-hlb" }
```

If `sampleId` is provided and exists, returns that sample. If omitted,
returns a random one from the catalog. Simulates inference latency
(`config.scanLatencyMs`, default 720ms) so client loading states are
exercised.

Response:
```json
{
  "ok": true,
  "latencyMs": 720,
  "simulated": true,
  "result": {
    "id": "jeruk-hlb",
    "crop": "Jeruk",
    "classification": "HLB / CVPD",
    "scientific": "Candidatus Liberibacter asiaticus",
    "confidence": 0.66,
    "severity": "uncertain",
    "actions": [...],
    "limit": "..."
  }
}
```

Errors:
- 404 `sample_not_found` if `sampleId` doesn't exist.

### `GET /api/samples`

Lightweight catalog, suitable for chip selectors and sample pickers in
the mobile client. Full payloads only via `/scan/mock`.

```json
{
  "count": 7,
  "samples": [
    {
      "id": "cabai-anthracnose",
      "crop": "Cabai",
      "cropLatin": "Capsicum annuum",
      "classification": "Anthracnose",
      "severity": "infected",
      "confidence": 0.78
    },
    ...
  ]
}
```

## Running

From the monorepo root:

```bash
npm install                  # once, installs api + web deps
npm run dev:api              # starts on http://localhost:3000
```

The web dev server (`npm run dev:web`) proxies `/api/*` to this server, so
no CORS setup is needed in dev.

For direct API access (mobile, curl from another origin), set
`CORS_ORIGINS` in `.env` to a comma-separated list of allowed origins.

```bash
cp .env.example .env
# edit .env if needed
```

## Configuration

| Var | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | Server port |
| `CORS_ORIGINS` | `http://localhost:5173,http://localhost:4173` | Allowed origins for CORS |
| `DATA_DIR` | `./data` | Where the waitlist JSON store lives |

## Project layout

```
apps/api/
  src/
    config.ts            // env-driven config
    index.ts             // bootstrap, middleware wiring, error handler
    data/
      samples.ts         // mock catalog (mirror of web samples, will be lifted to packages/shared)
    lib/
      asyncHandler.ts    // explicit async-error wrapper
      httpError.ts       // typed HTTP errors
    routes/
      health.ts
      waitlist.ts
      scan.ts
      samples.ts
    store/
      waitlist.ts        // file-based JSON store, locked writes
  data/
    waitlist.json        // created at runtime, gitignored
```

## Smoke test

```bash
npm run dev:api &        # in one terminal
curl http://localhost:3000/api/health
curl -X POST -H 'Content-Type: application/json' \
  -d '{"email":"test@example.com"}' \
  http://localhost:3000/api/waitlist
curl http://localhost:3000/api/waitlist/count
curl -X POST -H 'Content-Type: application/json' \
  -d '{"sampleId":"jeruk-hlb"}' \
  http://localhost:3000/api/scan/mock
```

## Roadmap (next iteration)

- Lift `data/samples.ts` to `packages/shared/` so web and api don't
  duplicate the catalog.
- Replace JSON store with SQLite (better-sqlite3) once the waitlist needs
  queries beyond append + count.
- Add `POST /api/scan` (real, not mock) once a model server exists. Same
  shape as `/scan/mock` so clients don't change.
- Image upload endpoint (`POST /api/scan/upload`) using `multer` or
  `formidable`. Multipart, store on disk or S3-compatible object store.
- Rate limiting (`express-rate-limit`) on `POST /api/waitlist` and any
  future inference endpoint.
- Structured logging (pino) when console output gets too noisy.
- OpenAPI / Zod-derived schema export for the mobile and ESP32 clients.
