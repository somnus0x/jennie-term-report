# Handoff: Jennie's Term Report — Initia Onchain Reputation NFT

## Run locally / deploy

```bash
npm install
npm start              # http://localhost:3000
```

### Railway

The repo is pre-wired for Railway:

- `package.json` declares `npm start` → `node server.js`
- `server.js` is a tiny Express static server that listens on `process.env.PORT`
- `railway.json` + `Procfile` give Railway both autodetect paths
- `.jsx` files are served with `Content-Type: application/javascript` so Babel-in-browser still works

Deploy:

```bash
# from this directory
railway init
railway up
```

…or push to a GitHub repo and click *New Project → Deploy from GitHub* on Railway. No env vars required.

### Real Jennie asset

Couldn't find a publicly-distributable Initia "Jennie" PNG (Intergaze's *Jolly Jennies* NFT chain shut down; no public press kit on initia-labs GitHub). Pixel art is the canonical render for now, but `jennie.jsx` accepts a drop-in URL map:

```js
// before any other script tag in index.html
window.JENNIE_ASSETS = {
  idle:    '/assets/jennie-idle.png',
  magical: '/assets/jennie-magical.png',
  baby:    '/assets/jennie-baby.png',
};
```

If a variant is set, the component renders an `<img>` instead of the CSS-box-shadow grid. Missing variants fall back to pixel art. Drop the assets in this directory once you have them.

## Overview
A soulbound (non-transferable) on-chain reputation card for the Initia L1 ecosystem, themed as a **Japanese elementary school report book** (通信簿). Each Initia rollup is a "school subject"; the connected wallet is the "student"; **Jennie** (the Initia mascot) is the student's PFP. The card surfaces a single hero score (学力 / *gakuryoku*, out of 1000), per-subject grades (甲乙丙 / A-B-C), an attendance grid of epoch stamps, and a teacher comment.

The deliverable is a clickable prototype showing the full **connect → scan → mint → view → share** flow, with the report card itself as the centerpiece artwork. Default tier on the demo is **S-rank** ("Magical Jennie", gold + holographic shimmer).

## About the Design Files
The files in this bundle are **design references created in HTML/CSS/React** — prototypes showing intended look and behavior, **not production code to copy directly**. The task is to **recreate these designs in the target codebase's existing environment** (React, Next.js, SwiftUI, etc.) using its established patterns, design system, and component library. If no environment exists yet, choose the framework most appropriate to the project (likely Next.js + Tailwind for a web dApp, given Initia tooling).

The HTML files are intentionally hand-rolled with vanilla CSS + React (via Babel-in-browser) for fast design iteration; production should use proper build tooling, real wallet connectors (Initia Wallet SDK / WalletConnect / wagmi), and on-chain data instead of the mocked subject/score values.

## Fidelity
**High-fidelity.** Final colors, typography, spacing, and interaction patterns. The developer should match these pixel-for-pixel using the codebase's component library. The pixel-art elements (Jennie portrait, attendance stamps) are deliberately rendered via CSS `box-shadow` grids — see `jennie.jsx` for the technique; in production this is fine to keep as CSS or swap for a sprite atlas / SVG.

## Screens / Views

### 1. Connect Screen (`ConnectScreen` in `app.jsx`)
- **Purpose:** Wallet connection. First screen the user sees.
- **Layout:** Centered modal-style card, max-width 480px, on the dark wood-grain backdrop. Vertical stack: eyebrow → title (EN + JP subtitle) → body copy → wallet list → fine-print.
- **Components:**
  - **Eyebrow tag:** `Soulbound · ERC-1155 · Initia L1` — `--f-mono` 11px uppercase, `--gold` color, 0.2em tracking.
  - **Title:** "Jennie's Term Report" in `--f-pixel` (VT323) 38px + JP subtitle "ジェニー先生の通信簿" in `--f-jp` (Zen Kurenaido) 18px gold-pale.
  - **Wallet rows (3):** Initia Wallet (recommended), Keplr (cosmos), MetaMask (via interop). Each row: 32px icon square + name + meta tag, 14px padding, hover lift.
  - **CTA copy:** "Free to mint · Soulbound · Refreshes each epoch"

### 2. Scanning Screen (`ScanningScreen`)
- **Purpose:** Loading state while pretending to read on-chain history.
- **Layout:** Same modal card. Pixel Jennie (96px, magical variant, floating animation) + ordered checklist of 5 steps that progress every ~750–1150ms.
- **Steps shown:** "Reading wallet history" → "Scanning Yominet · Civitia · MilkyWay activity" → "Computing Echelon · Rave · Intergaze scores" → "Calculating gakuryoku (学力)" → "Sealing report card with Sensei Jennie".
- **States per row:** pending (muted), active (gold border + spinner), done (green border + checkmark).

### 3. Mint Screen (`MintScreen`)
- **Purpose:** Preview the final card before mint.
- **Layout:** Eyebrow + title centered, then the full report card scaled to 0.55x as a preview, then primary CTA button "✦ Mint your report card" + token-id meta.
- **Mint action:** Disables button, shows "✦ Sealing the booklet…", advances to viewer after 1.4s.

### 4. Viewer Screen (`ViewerScreen`) — the hero
- **Purpose:** The minted card with full app chrome around it.
- **Layout:** 2-column grid. Left: the report card (720px wide, ~1072px tall). Right: 380px sticky side panel with metadata, subject breakdown, share actions, scoring explainer.

### The Report Card (`ReportCard` in `card.jsx`) — the centerpiece
The card is a fake bound report book sitting on a dark desk:

1. **Outer frame** (`.card-frame`): Wooden desk-tone backing (`--desk-wood` #7A4F2A) with subtle wood-grain via repeating-linear-gradients. S-rank only: rotating conic-gradient holographic overlay (14s loop, mix-blend-mode: screen).
2. **Paper** (`.paper`): Cream parchment (`--cream` #F2E4C2) with horizontal ruled blue lines (24px stride, `--ruled-blue` rgba), red left margin line at 56px (shuniku #C8362A), and 5 binding-hole punches on the left edge.
3. **Header band** (`.card-header`): Navy (`--ink` #0E1733) on cream, contains:
   - Gold crest (36×36 square, `--gold` #E9B949) with a knot glyph (the Initia "interwoven" mark, drawn with two CSS pseudo-element circles)
   - Centered title "INITIA ELEMENTARY" in VT323 22px + JP subtitle "初田小学校 · 通信簿" in Zen Kurenaido 13px
   - Right-aligned term badge: "Y26 · S2" in pixel font + "Spring · Year 3" caption
4. **Identity row** (`.identity`): 130px portrait card on the left + key/value rows on the right:
   - **Portrait:** dashed-border cream-hi box, label "STUDENT PFP", **Jennie at 80px (magical variant for S-rank, idle for others, baby for F)**, name = wallet short address ("0xIsagi.init")
   - **Meta rows:** Class · Interwoven 6-A 六年A組 / Homeroom · Sensei Jennie 先生 / Term · Spring · Year 3 (Y26 · S2) / Updated · 2026-04-29 23:14 UTC
5. **Hero score band** (`.hero-score`): Diagonal-hatched cream with 2px navy borders top + bottom. Left: kanji "学力" big + "GAKURYOKU · OVERALL" caption. Right: massive `872/1000` in VT323 64px with gold drop-shadow (S-rank uses gold gradient text with `background-clip: text`). Top-right corner: tilted shuniku circular tier stamp showing "優" for S-rank.
6. **Subjects table** (`.subjects`): 6 rows, each with a textbook-spine icon (28×38, colored bookbinding with gold band + glyph), subject name (EN + JP — e.g., "Yominet · P.E." / "体育"), JP grade letter (甲/乙/丙) + EN equivalent (A/B/C), and a hanko stamp (gold *hanamaru* flower for top marks, red *hanko* for normal). Hover any row → tooltip with chain detail.
7. **Attendance grid** (`.attendance`): 6×2 grid of cells, one per epoch (E1-E12). Most cells contain a hanamaru or red hanko; special epochs use Freezing Jennie (snowflake), Jolly Jennie (pink flower), and Magical Jennie (gold final-epoch stamp). Hover → tooltip with epoch detail.
8. **Comment + seal** (`.comment-block`): Quote from Sensei Jennie in Zen Kurenaido on cream-hi panel with gold left border, signed `— Sensei Jennie`. Right: 84px circular wax seal (radial-gradient red, scalloped clip-path, "印" character in cream, tilted 8°).
9. **Doodles:** Sakura asterisks in margins (jennie-blush color), a tiny Junimo-like green pixel creature in the bottom-left, faint ★ accents.
10. **Dog-ear:** Bottom-right corner triangular fold using clip-path + drop-shadow.

### Side Panel (right column on viewer)
Four `.side-card` blocks, each: dark glassmorphic background, `--gold` accents:
- **Token #4271:** soulbound metadata (owner, score, tier, term, last update, refresh countdown)
- **Subject Breakdown:** click any subject pill → tooltip
- **Share:** primary "✦ Share to X / Twitter" + secondary "Copy permalink" + ghost "Download PNG"
- **How scoring works:** explainer prose

### Top Bar
- Brand mark (gold-on-navy "学" character) + "Initia Elementary" wordmark + "Term Report v1" tag
- Nav: My Report / Leaderboard / Stamps / Roster
- Right side: Disconnect + ✦ Share (in viewer mode), or Skip-to-viewer button (in flow modes)

## Interactions & Behavior

| Trigger | Behavior |
|---|---|
| Click any wallet on Connect | Sets fake address, advances to Scanning |
| Scanning auto-progresses | Each step 750–1150ms; on completion, advances to Mint |
| Click "Mint your report card" | Disables button 1.4s, advances to Viewer |
| Hover subject row (in card) | Tooltip with chain activity detail (`tooltip` portal) |
| Hover attendance cell | Tooltip with epoch label + detail |
| Hover side-panel subject pill | Same tooltip as in-card row |
| Click Share to X | Toast: "Composing share-to-X intent…" (mocked; production should open a `https://twitter.com/intent/tweet` URL with image + permalink) |
| Click Copy permalink | Toast: "Permalink copied to clipboard" (production: `navigator.clipboard.writeText`) |
| Click Download PNG | Toast: "Rendering PNG snapshot…" (production: html-to-image / canvas snapshot of `.card-frame`) |
| Tweaks panel: tier radio | Live updates score, Jennie variant, tier stamp letter; for S also enables holo shimmer |
| Tweaks panel: flow buttons | Jump directly to any flow phase (debug helper) |

## State Management
Top-level state in `App`:
- `phase: 'connect' | 'scanning' | 'mint' | 'view'` — flow state machine
- `walletShort: string` — display address
- `tooltipData: { title, body, x, y } | null` — global tooltip
- `toast: string | null` — toast banner
- `tweaks: { tier, season, layout, showTweaks }` — design knobs (persisted via host EDITMODE protocol)

Production state needs:
- Real wallet adapter (Initia Wallet SDK or wagmi if EVM-bridged)
- On-chain query for: rollup activity per subject, epoch attendance log, computed gakuryoku score
- Mint transaction submission + tx-status polling
- IPFS / Arweave for off-chain card metadata if soulbound NFT contract pulls JSON externally

## Design Tokens (in `styles.css :root`)

### Colors
| Token | Hex | Use |
|---|---|---|
| `--cream` | `#F2E4C2` | Paper background |
| `--cream-hi` | `#FAF1D6` | Paper highlight panels |
| `--bone` | `#FAF6EC` | Light text on dark chrome |
| `--ruled-blue` | `#A7BBD6` | Notebook ruled lines |
| `--shuniku` | `#C8362A` | Red hanko ink, margin line |
| `--wax-red` | `#8B1E1E` | Wax seal base |
| `--ink` | `#0E1733` | Primary dark navy |
| `--ink-soft` | `#1A1A2E` | Secondary navy |
| `--graphite` | `#3A3A3A` | Body ink |
| `--pencil` | `#5C4A35` | Pencil-stroke captions |
| `--gold` | `#E9B949` | Primary accent (S-rank) |
| `--gold-deep` | `#B98818` | Gold shadow |
| `--gold-pale` | `#F4D984` | Gold highlight |
| `--jennie-blush` | `#F2A6B6` | Sakura accents, Jennie tongue |
| `--jennie-cream` | `#FFF5E1` | Jennie body fur |
| `--jennie-tan` | `#C68B5C` | Jennie tan markings |
| `--jennie-mask` | `#2B1F18` | Jennie ear/eye dark |
| `--junimo` | `#7AB648` | Margin-doodle green |
| `--desk-wood` | `#7A4F2A` | Card frame wood |
| `--desk-wood-dark` | `#5C3A1E` | Card frame shadow |

### Typography
- `--f-pixel`: **VT323** (Google Font) — pixel display, hero score, section labels
- `--f-body`: **Inter** 400/500/600/700 — UI body, button labels
- `--f-jp`: **Zen Kurenaido** (Google Font) — Japanese kanji headers, comments
- `--f-mono`: **JetBrains Mono** — addresses, metadata, eyebrows

### Scale
- Hero score: 64px / line-height 0.85 / letter-spacing -0.02em
- Section heads: 16px pixel + 14px JP subtitle
- Subject row name: 16px pixel
- Body copy: 13–14px Inter
- Eyebrow / metadata: 10–11px JetBrains Mono uppercase

### Spacing & Radii
- Card outer radius: 14px / paper inner radius: 6px
- Side card radius: 12px
- Button radius: 8px
- Card padding (frame → paper): 22px
- Paper internal padding: 24/22/30px (top/sides/bottom)
- Section gap: 12px

## Tier System
| Tier | Score | Label | JP | Jennie | Stamp char |
|---|---|---|---|---|---|
| F | 142 | Freshman | 新入生 | baby | F |
| C | 380 | Average | 普通 | idle | 丙 |
| B | 612 | Honors | 優等 | idle | 乙 |
| A | 786 | Top of Class | 首席 | idle | 甲 |
| S | 872 | Iridium · Magical | 神童 | magical | 優 |

S-rank exclusive: gold gradient hero score, holographic conic-gradient shimmer overlay, animated header gradient.

## Subject Roster (default 6)
Each subject = one Initia rollup, mapped to a Japanese school subject:
| Rollup | Subject | JP | Color | Default mark |
|---|---|---|---|---|
| Yominet | P.E. | 体育 | `#42F771` | 甲 (A) hanamaru |
| Civitia | Civics | 社会 | `#B8763A` | 優 (A+) hanamaru |
| Echelon | Math | 算数 | `#E9B949` | 甲 (A) hanko |
| MilkyWay | Science | 理科 | `#5A4FCF` | 優 (A+) hanamaru |
| Intergaze | Art | 図工 | `#C8A8E8` | 乙 (B) hanko |
| Rave | Athletics | 部活 | `#E8418A` | 甲 (A) hanamaru |

## Assets
- **Jennie pixel art:** original 16×16 grid drawn via CSS `box-shadow`. Three variants (idle, magical, baby) defined in `jennie.jsx` as ASCII templates. Production: keep as-is or convert to a single SVG sprite atlas. **Do not** ship as a PNG sprite if you want it to scale crisply; the CSS technique gives you free pixel-perfect scaling.
- **Hanko / hanamaru stamps:** drawn with CSS clip-path + pseudo-elements, no images.
- **Wax seal:** CSS radial-gradient + scalloped clip-path.
- **Crest knot:** two pseudo-element circles (intentionally abstract — not a copy of Initia's official knot logo).
- **Fonts:** All from Google Fonts. Already imported in `<head>`.
- **No bitmap images** required — the entire design is CSS-only.

## Files in this bundle
- `index.html` — entry point, loads scripts in order
- `styles.css` — design tokens + app chrome (topbar, side panel, flow screens, buttons)
- `card.css` — the report card itself (paper, header, hero score, subjects table, attendance, seal)
- `jennie.jsx` — Jennie pixel-pup React component (CSS box-shadow technique)
- `card.jsx` — `ReportCard` component + subject/attendance data + stamp glyphs
- `app.jsx` — `App` root, flow state machine, screens (Connect/Scan/Mint/Viewer), tooltip + toast
- `tweaks-panel.jsx` — tweak panel framework (skip in production; tweaks are dev-only)

## Notes for Production
1. **Wallet integration:** Replace mocked wallet picker with the **Initia Wallet SDK** as primary, **Keplr** for cosmos-compatible chains, and **wagmi** if EVM interop is needed. The fake address pattern (`0xIsagi.init`) shows the intended display style — short alias + `.init` suffix when an Initia name is registered.
2. **Score calculation:** The 0–1000 *gakuryoku* metric is currently arbitrary. Define a real weighting formula per rollup (TVL participated in, transactions, NFTs minted, governance votes, etc.) and document it in the contract.
3. **Soulbound contract:** ERC-1155 with transfer disabled. Include an `epoch()` getter so the card can show "refreshes in 4d 12h."
4. **Image generation for share:** the "Download PNG" + share-to-X flows need a server-side or client-side rasterizer (html-to-image works for client; for X cards, generating SVG → PNG server-side gives better fidelity). The card is fixed at 720px wide, ~1072px tall — render at 2× for retina.
5. **Tooltips:** simple position-follows-cursor portal; in production use Radix / Floating UI for collision detection on small screens.
6. **Accessibility gaps to fix:** add `aria-label`s on icon-only buttons, keyboard focus styles on the wallet rows and trait pills, and a `prefers-reduced-motion` guard on the holographic shimmer + Jennie float animation.
7. **Mobile:** layout currently breaks below 980px (side panel stacks). The card itself is fixed 720px and would need a responsive scale wrapper or a single-column mobile variant.
