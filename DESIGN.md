---
name: Agri-Scan
description: Almanak scan multi-fungsi untuk smallholder farmers Indonesia. Brand register; editorial-publication aesthetic; warm-stone paper + soil terra ink mark; single committed grotesk used editorially.
colors:
  surface: "oklch(0.965 0.005 82)"
  surface-2: "oklch(0.935 0.006 82)"
  surface-sunk: "oklch(0.905 0.007 80)"
  ink: "oklch(0.185 0.018 92)"
  ink-2: "oklch(0.40 0.014 88)"
  ink-3: "oklch(0.58 0.012 86)"
  ink-on-accent: "oklch(0.985 0.004 82)"
  hairline: "oklch(0.86 0.008 85)"
  hairline-strong: "oklch(0.78 0.010 85)"
  accent: "oklch(0.58 0.17 45)"
  accent-deep: "oklch(0.46 0.14 42)"
  accent-soft: "oklch(0.92 0.04 60)"
  moss: "oklch(0.55 0.09 145)"
  moss-soft: "oklch(0.92 0.03 145)"
  sulphur: "oklch(0.74 0.13 95)"
  sulphur-soft: "oklch(0.94 0.06 95)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.625rem, 1.6rem + 4.2vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.3rem + 2.4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.018em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0"
    fontFeature: "tnum, ss01"
rounded:
  xs: "2px"
  sm: "4px"
  md: "6px"
  lg: "10px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "14px 22px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
  button-secondary:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    padding: "4px 2px"
  button-secondary-hover:
    textColor: "{colors.ink}"
  status-pill:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px 10px 4px 8px"
  sample-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 10px 12px 12px"
  sample-chip-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  scan-frame:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.lg}"
    padding: "24px"
  confidence-bar-track:
    backgroundColor: "{colors.surface-sunk}"
    rounded: "{rounded.pill}"
    height: "8px"
  fact-cell:
    backgroundColor: "{colors.surface}"
    padding: "24px 16px"
  footer-input:
    backgroundColor: "oklch(0.24 0.018 90)"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  footer-submit:
    backgroundColor: "{colors.accent}"
    textColor: "oklch(0.99 0.005 80)"
    rounded: "{rounded.md}"
    padding: "12px 22px"
  footer-submit-hover:
    backgroundColor: "{colors.accent-deep}"
---

# Design System: Agri-Scan

## 1. Overview

**Creative North Star: "The Almanac"**

Agri-Scan is dressed not as an app but as an agricultural almanac borrowed into the field — paged, dated, indexed, with marginalia where the science is still arguing with itself. The visual language sits between an Old Farmer's Almanac and a Linear changelog: warm-stone paper surfaces, hairline rule-lines, mono numerals as plate identifiers, restrained ink-mark accent, no decoration that doesn't carry information. The page must read at 09:00 in the kebun cabai, on a 5,5-inch HP under high ambient light, sambil tangan kotor. Calm in the gallery, legible in the sun, indexed enough that a penyuluh flips to "Cabai · Anthracnose" the way they flip to "Padi · April".

The system is committed to *presisi, lapangan, jujur* (precision, field-ready, honest), but reframes the brand object: not "the instrument the farmer carries" but "the compendium the farmer consults". The shift is meaningful — an instrument page positions the product as apparatus and risks closing off qualification ("99% accurate" sounds right next to a spec sheet); an almanac positions the product as a working publication, a genre that *expects* qualifications, regional variation, dated revisions, and "see also" cross-references. Calibrated honesty stops being a counter-cultural brand move and starts being native to the form. Nobody buys an almanac that claims 99%.

It rejects four saturated visual lanes the agriculture-tech category falls into by reflex: SaaS landing-page klise (gradient ungu, hero-metric template, 3-card icon grid, "Trusted by" logo strip), stock-photo agriculture (petani senyum di golden hour, ilustrasi flat green leaf-icon), AI-hype cyberpunk (neon green on black, particle networks, glitch text), and — specific to almanacs — *Dinas Pertanian / Kementan brosur* aesthetics (banner sliders berlapis, blok teks padat tanpa hierarchy, palet biru-kuning, navigasi rakus). The aesthetic family is *editorial agricultural compendium*, not instrument-product-page, not magazine-glossy, not bureaucratic-bulletin, not herbarium-academic.

Density is calibrated, not sparse: every entry comes with its date, every claim with its qualifier, every numeric with its method. Where another publication would write "Trusted by 500+ farms", this almanac writes `Edisi v0.3 · 12.450 entri · 31 jenis tanaman · diperbarui 2026-04-28`. Where another publication would say "AI accuracy 99%", this one writes "78–88% pada kondisi optimal. Kombinasikan dengan penilaian penyuluh." The voice is the agronomist who *wrote* the almanac, not the marketer who sold it.

**Key Characteristics:**

- **Publication-frame, not product-frame.** The page reads as one issue of a working compendium: a masthead in lieu of a marketing header, dated section openers, plate-numbered entries, and a colophon-style footer with edition number, dataset citation, and "lihat juga" cross-references. The hero is not a feature pitch — it is an entry being read.
- **Restrained color, with one ink mark.** Warm-stone neutrals carry the surface as paper. The terra-rust accent is repositioned as the *almanac's printed ink* — the period that closes the entry's title, the rule beneath the plate caption, the marginal star at a noteworthy reading. ≤10% of any rendered screen, by tradition. Moss and sulphur remain semantic *data colors* — the state of a reading — never chrome.
- **Single committed grotesk, cast editorially.** Geist + Geist Mono remain the type system, but their roles shift from UI to publication: title lines read as entry mastheads, mono is reserved for plate identifiers (`Pl. 03`), edition strings (`v0.3`), and tabular numerics (`78%`, `~700 ms`). Labels behave as section tags, not UI eyebrows.
- **Hairlines as rule-lines.** Depth comes from 1px hairlines and tonal layering, reframed as a publication's house rules: a thin horizontal line under each masthead, a vertical rule between fact-cells, dotted leaders linking entry titles to plate numbers. Cards do not bloom; pages do not float.
- **Idle is "the page is open, the eye is travelling".** The signature scan-line in the demo retains its slow vertical sweep but is read as the *almanac's reading-line* — the eye traveling down a printed entry — not a sensor's scan beam. Page-load entrance remains one orchestrated stagger; after settle, the page is editorially still.
- **Mobile-first as substance.** The 360-px composition is the design — single column, generous leading, plate-style entry card. Desktop is the spread, not a re-layout: the gutter gains marginalia, the demo widget sits beside its caption, the plate index reveals in the right margin.

## 2. Colors: The Stone-and-Soil Palette

A four-role palette that maps directly to subject matter: limestone tinted neutrals as the field paper, soil terra-rust as the diagnostic mark, healthy moss and uncertain sulphur as data colors that never become chrome.

### Primary

- **Soil Terra Rust** (`oklch(0.58 0.17 45)`): The single accent. Used on the headline period (`Daun ini sakit apa.`), the active sample-chip indicator, the confidence bar of an infected reading, the primary CTA on hover, and the radial atmosphere wash behind the hero. Never as body text. Never as chrome.
- **Soil Terra Deep** (`oklch(0.46 0.14 42)`): CTA primary background-on-hover state. Footer submit hover. Strict deeper companion to Terra Rust; not a separate role.
- **Soil Terra Tint** (`oklch(0.92 0.04 60)`): The wash version, used in the hero's atmospheric radial gradient at low opacity (≈22%). Never as a fill on UI.

### Tertiary (semantic data, not chrome)

- **Healthy Moss** (`oklch(0.55 0.09 145)`): Status of a healthy scan ("Tidak terdeteksi infeksi"), the live-dot badge in the demo frame header, healthy-state confidence value. Muted by intent — celebration is not the voice.
- **Uncertain Sulphur** (`oklch(0.74 0.13 95)`): Reserved for low-confidence readings (`< 60%`), the "Tidak yakin" state copy. Never used decoratively.
- **Healthy Moss Tint** (`oklch(0.92 0.03 145)`): Hero's secondary atmospheric wash, healthy-mark badge surface in the leaf SVG.
- **Uncertain Sulphur Tint** (`oklch(0.94 0.06 95)`): Reserved tonal companion. Currently unused in the surface; available for future "low-confidence" empty states.

### Neutral

- **Limestone Tinted Stone** (`oklch(0.965 0.005 82)`): The page surface. Warm-stone neutral with a 0.005 chroma tint toward the accent hue — never `#fff`. The whole field-paper substrate.
- **Limestone Sunken** (`oklch(0.935 0.006 82)`): Demo frame container background, header backdrop (mixed with surface). One step deeper, still paper-like.
- **Limestone Deep** (`oklch(0.905 0.007 80)`): Confidence-bar track, batasan-model dashed-border block fill, idle-state preview placeholder shading. The deepest tonal step within paper.
- **Limestone Hairline** (`oklch(0.86 0.008 85)`): Default 1px borders — between sample chips, frame edges, dividers. Always 1px exactly.
- **Limestone Hairline Strong** (`oklch(0.78 0.010 85)`): The CTA-secondary underline, the kbd bottom-border, the "Lihat metode model" border. Used when a hairline needs to read more declarative.
- **Field Ink** (`oklch(0.185 0.018 92)`): Body text, headline, primary CTA background, footer surface. Never `#000` — tinted toward the accent hue at 0.018 chroma.
- **Field Ink Mid** (`oklch(0.40 0.014 88)`): Secondary text — subhead, label-mono, status pill text, fact hints, CTA-secondary default.
- **Field Ink Soft** (`oklch(0.58 0.012 86)`): Tertiary text — input placeholders, scientific names in chips, classification-scientific line, copyright.
- **Field Ink on Accent** (`oklch(0.985 0.004 82)`): Inverse text on the dark footer and CTA primary. Tinted off pure white.

### Named Rules

**The One Voice Rule.** The terra-rust accent appears on ≤10% of any rendered screen. Its rarity is the point. It earns three uses on the hero (period, CTA hover, atmospheric wash) and one in the demo (active-chip tick + confidence bar of an infected reading). Anything more reads as marketing.

**The Semantic-Not-Chrome Rule.** Moss and sulphur are reserved for *data* — the state of a reading. They never appear as decoration, button color, divider, or background. If you want green chrome, you don't.

**The No-Pure-Black-No-Pure-White Rule.** Every neutral carries 0.005–0.018 chroma toward the accent's hue (~85°). `#000` and `#fff` are absent from the system. Compare swatches in OKLCH lightness at fixed hue, never in HSL.

## 3. Typography

**Display Font:** Geist (with `ui-sans-serif`, `system-ui`, and other sans fallbacks)
**Body Font:** Geist (same family)
**Numeric / Spec Font:** Geist Mono (with `ui-monospace`, `SFMono-Regular` fallbacks)

**Character:** A single committed grotesk that does both editorial and technical work, paired with a mono only where numerals carry meaning. Geist is a Vercel open-source family with low-key personality and strong weight contrast — it earns its hire because it is *not* on the reflex-reject list (Inter, IBM Plex, DM Sans, Space Grotesk, Plus Jakarta) but still ships at production grade. Voice register: Leica product page, Linear changelog, Iron Ox press kit. Confident, quiet, technical without costume.

### Hierarchy

- **Display** (Geist 600, `clamp(2.625rem, 1.6rem + 4.2vw, 6rem)`, `line-height: 0.96`, `letter-spacing: -0.022em`): The hero declaration. One per page, *"Daun ini sakit apa."* The terminal period is the accent moment.
- **Headline** (Geist 600, `clamp(1.875rem, 1.3rem + 2.4vw, 3.5rem)`, `line-height: 1.05`, `letter-spacing: -0.018em`): Section titles in CredibilityStrip and PageFooter. *"Apa yang Agri-Scan baca, dan apa yang masih butuh manusia."*
- **Title** (Geist 600, `1.5rem`, `line-height: 1.15`, `letter-spacing: -0.015em`): Result-panel classification line ("Cabai · Anthracnose"). The middle weight that anchors the demo.
- **Body** (Geist 400, `1.0625rem` / 17px, `line-height: 1.55`): Subhead, action items, disclaimer, lede. Capped at 50–65ch where it appears.
- **Label** (Geist 500, `0.8125rem` / 13px, `letter-spacing: 0.06em`, uppercase): Eyebrows, fact-cell labels, kicker text. Mono variant tracks `0.10em` for spec-page feel.
- **Mono** (Geist Mono 500, `0.9375rem` body or `0.7188rem` micro, `tnum`/`ss01`): Numerics — confidence percentages, dataset counts, ROI coordinates, version strings, copyright dates. Tabular-numerals always.

### Named Rules

**The One-Family Rule.** Geist + Geist Mono is the entire type system. No editorial serif, no display-only-display, no humanist-warm-sans inserted "for warmth". Warmth is achieved through copy voice and the Stone-and-Soil palette, not through type pairings.

**The Mono-Means-Data Rule.** Mono is reserved for values that have units. `78%`, `12.450`, `~700 ms`, `2026-04-28`, `model v0.3`. It never appears as decoration ("this looks technical"), as headline, or as body prose.

**The Period-As-Accent Rule.** The hero headline ends in a period in terra-rust. The mark is structural, not ornamental: it asserts that the question has an answer, and the rest of the page is the apparatus that produces it. The period is the hero animation's target moment (a single scale-pop at +540ms of stagger).

## 4. Elevation

The system is functionally flat. Surfaces stack tonally — limestone-tinted-stone above limestone-sunken above limestone-deep — and dividers carry depth via 1px hairlines, not shadows. The demo widget is the single exception: it lifts off the page with a soft ambient drop-shadow because it is the *signature object*, the instrument-frame the rest of the page is built around.

### Shadow Vocabulary

- **Demo Frame Lift** (`box-shadow: 0 1px 0 oklch(1 0 0 / 0.4) inset, 0 1px 1px oklch(0 0 0 / 0.025), 0 24px 48px -32px oklch(0.18 0.02 90 / 0.18)`): Reserved for the ScanDemo container. The inset highlight + faint outer shadow create a borrowed-instrument feel; the outer offset of `-32px` keeps the shadow soft and earth-tinted, never gray-blue.
- **Leaf Drop** (`drop-shadow(0 6px 12px oklch(0.18 0.02 90 / 0.16))`): Applied as `filter` on the leaf SVG inside the preview. Anchors the leaf in the scan grid, prevents float-against-paper.
- **Header Backdrop** (`backdrop-filter: saturate(140%) blur(10px)`): Sticky page header uses backdrop blur because content can scroll under it, not for decoration. Bound to one purposeful surface, never used elsewhere.

### Named Rules

**The Hairline-Over-Shadow Rule.** Depth is conveyed by 1px hairlines and tonal step-down, not by shadows. Cards do not bloom. The exception is the ScanDemo frame, which earns its shadow because it is the page's signature object. If you reach for a shadow on any other surface, ask whether a hairline plus a tonal step would do the work — it usually will.

**The Bound-Blur Rule.** Backdrop-filter is permitted on exactly two surfaces: the sticky header and the ROI badge inside the preview. Both are functional (content scrolls under them, the badge sits over a textured leaf). Never decorative. Never glassmorphism.

## 5. Components

### Buttons

- **Shape:** 6px corners (`rounded.md`). Calibrated, not pillowy. Never fully rounded except the status pill.
- **Primary:** Field Ink fill, Field Ink-on-Accent text, `padding: 14px 22px`, body weight 500. Hover: shifts to Soil Terra Deep with a `translateY(-1px)` lift; arrow icon slides 3px right. Active: returns to Y=0. Focus-visible: 2px Soil Terra Rust outline at `outline-offset: 2px`. Used for the "Coba di kebunmu" CTA and the footer submit.
- **Secondary:** Text-link with a 1px hairline-strong underline, body-sm weight, Field Ink Mid color. Hover: color shifts to Field Ink, underline matches. Focus-visible: 2px ring at offset 4px. Used for "Lihat metode model".
- **Submit (footer surface):** Soil Terra Rust fill on the dark surface, near-white text, same shape and lift as primary. Earns its color because the dark footer is where the accent has the most contrast budget.

### Chips

- **Sample Chip (radio-group selector):** Limestone Tinted Stone background, 1px hairline border, `rounded.md`, `padding: 12px 10px 12px 12px`. Internal layout: 22px SVG glyph (leaf silhouette) + crop name (Field Ink, 500) + scientific name (Field Ink Soft, italic, mono 10.5px) + tick slot. Hover: border shifts to hairline-strong. Active state: border becomes Field Ink with an inset 1px Field Ink shadow (no fill change, no side-stripe, just the entire frame promoting itself), tick mark renders in Soil Terra Rust. Keyboard: arrow-key navigation within `role="radiogroup"`, Home/End jump to first/last. Animation: stagger entrance, 70ms per index, delayed 720ms after page mount.
- **Status Pill (header beta indicator):** Limestone Sunken background, hairline border, `rounded.pill`, `padding: 4px 10px 4px 8px`. 6px Soil Terra Rust dot with 3px halo at left, "BETA" label in tracked uppercase, dot separator, mono "model v0.3". Read-only signal, not interactive.

### Cards / Containers

The system avoids cards as a default affordance. The two container objects in the system have a specific reason to exist:

- **Scan Frame (signature):** Limestone Sunken background, 1px hairline border, `rounded.lg` (10px), full Demo Frame Lift shadow. Internal: a header strip (label + live badge) above, a paper-grain dot pattern overlay (radial-gradient at 22px tile, 5% opacity) for instrument feel, and the demo body. The frame is the page's visual anchor — the only object on the surface that lifts.
- **Fact Cell (CredibilityStrip facts):** Limestone Tinted Stone background, no border on the cell itself (the parent provides a 1px hairline grid via gap-1px-on-hairline-bg), `padding: 24px 16px`. Vertical stack: small mono label at top, large mono value (1.625–2.125rem, weight 500), small body-label hint at bottom. Count-up animation on numeric values when scrolled into view. Cells are *not* identical-card-grid — content varies (string vs number), value sizing varies, the grid structure exists only to align micro-typography across four facts.

### Inputs / Fields

- **Footer Email Input:** Dark-surface input. Background `oklch(0.24 0.018 90)` (one step lighter than the footer ink), 1px border at `oklch(0.34 0.018 90)`, `rounded.md`, `padding: 12px 14px`. Body-sm size, Field Ink-on-Accent text. Placeholder: Field Ink Soft. Focus: border shifts to Soil Terra Rust, background lifts to `oklch(0.28 0.02 90)`, focus-visible adds 2px Soil Terra Rust outline at offset 2px. No floating labels. No icon decoration.

### Navigation

- **Page Header:** Sticky, 56px tall, hairline bottom border, header backdrop (saturate 140%, blur 10px) over color-mixed surface. Three-column grid: brand mark + wordmark (left), status pill (center), nav links (right). On mobile (≤720px), the right nav collapses; the layout becomes brand + pill stacked left.
- **Nav Link:** Body-sm size, Field Ink Mid default. Hover: shifts to Field Ink, with an underline that animates from right-to-left (`right: 100% → 0`) over 220ms ease-out-quart. The underline mechanic is the only navigation animation.

### Signature Component: ScanDemo

The ScanDemo is the single component the brand is built around. Its construction is doctrinal:

1. **Frame head:** Two label-mono kickers separated by a 4px-dot, plus a "live" pill with a pulsing Healthy Moss dot (mass 1.6 outer halo, 1.8s pulse).
2. **Sample selector:** 4 chips (Cabai, Padi, Kopi, Tomat), `role="radiogroup"`, keyboard-navigable, stagger-entrance.
3. **Preview area:** 4:3 aspect ratio, scan-grid SVG overlay (20px grid + 4px fine grid + corner crop marks), centered leaf SVG with per-crop silhouette and lesion markers (only revealed in result state), ROI badge in bottom-left.
4. **Idle scan-line:** subtle 7.5s vertical sweep with mix-blend-mode multiply, signaling the instrument is on. Stops when a sample is selected.
5. **Result panel:** Title (1.5rem) + scientific subtitle, ConfidenceBar (mono % at right, animated fill 720ms ease-out-quart, 4 vertical ticks at 20/40/60/80%), Tindakan ordered list with mono indices `01–04`, Batasan dashed-border block.
6. **Frame foot:** "Backend" label + mono "api.agri-scan · simulated for demo".

The widget is not generic data viz — it IS the brand. Replicating it for other dashboards is forbidden.

## 6. Do's and Don'ts

### Do:

- **Do** use OKLCH for every color decision. If a value isn't in OKLCH, convert before committing. Compare lightness at fixed hue, never in HSL.
- **Do** keep the Soil Terra Rust accent at ≤10% of any rendered screen. Three uses on the hero, one in the demo's active state, one as a CTA hover signal. Anything more, cut.
- **Do** ship Geist + Geist Mono only. If you reach for a serif for "warmth", reach for the Stone-and-Soil palette and copy voice instead.
- **Do** lead numerics with mono and a unit. `78%`, `12.450 gambar`, `~700 ms`, `model v0.3`. Strip units only on counters that have a label cell adjacent.
- **Do** ship hairlines (1px exactly) for dividers and card edges. If a hairline at default `oklch(0.86 0.008 85)` is invisible, step to `hairline-strong` (`oklch(0.78 0.010 85)`); never increase the width.
- **Do** sequence the page-load entrance once, with 80–110ms stagger and 720ms ease-out-expo per element. The hero period is the moment.
- **Do** disable all decorative motion under `prefers-reduced-motion: reduce`. Keep informational state changes (focus rings, error states) instantaneous, not absent.
- **Do** scan-grid every leaf preview. The grid is the credibility cue — it tells the viewer the model is *measuring*, not vibing.

### Don't:

- **Don't** use `#000` or `#fff` anywhere in the system. Tinted Field Ink and Limestone Tinted Stone replace them.
- **Don't** ship gradient text via `background-clip: text`. Headline emphasis comes from weight, scale, or the terra-rust period — never gradient.
- **Don't** ship the SaaS landing-page template kontemporer (gradient ungu/biru, hero-metric template "big number + small label + supporting stats", 3-card icon grid, "Trusted by" logo strip, dashboard-mockup-on-tilt). Every one of these is a banned pattern in PRODUCT.md.
- **Don't** lean on stock-photo agriculture clichés (petani tersenyum di golden hour, tangan menggenggam tanah, ilustrasi flat leaf-icon, brosur Dinas Pertanian / Kementan layout). The leaves are SVG by deliberate choice; do not replace with stock raster.
- **Don't** drift into government-portal feel (banner slider berlapis, palet biru-kuning, blok teks padat, navigasi rakus). The composition stays asimetris and editorial-calm, not bureaucratic.
- **Don't** ship AI-hype aesthetic (neon green on black, particle network diagram, glowing node, glitch text, "powered by AI" badges). The terra-rust + moss + sulphur palette is a *deliberate departure* from that lane.
- **Don't** use side-stripe borders (`border-left` / `border-right` greater than 1px as a colored accent). Not on chips, not on callouts, not on result panels. Active state is signaled by full border + tick mark + inset shadow.
- **Don't** use glassmorphism as decoration. Backdrop-blur is permitted only on the sticky header and the preview ROI badge, both for functional reasons.
- **Don't** stack cards inside cards. The Scan Frame is the only lifted surface; everything inside it is flat.
- **Don't** use moss or sulphur as chrome. They are *data colors* — they describe the state of a scan. Coloring a button moss because "agriculture green looks right" is forbidden.
- **Don't** use em dashes (`—`) in copy. Use commas, colons, semicolons, periods, or parentheses. The whole project copy is em-dash-free.
- **Don't** introduce a second type family for "warmth", "elegance", or "editorial flavor". Geist + Geist Mono is the system.
