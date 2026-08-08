# NOVA Pay — Salary Advance

**Live:** _add the Vercel URL here once deployed — see [Deploying](#deploying)._

A clickable prototype of a salary-advance flow for a digital wallet in Pakistan.
Six scenarios, built for a phone. React + Vite + TypeScript, styled with CSS
variables, no UI framework.

Built from the Figma file
[NOVA Pay](https://www.figma.com/design/eFEstSElBOoXvUs3kcGScH/NOVA-Pay).

---

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:5173` at 390px wide. The home route lists the six
scenarios; picking one opens it full-screen. `#/gallery` shows every shared
component on one page.

## The six scenarios

| Scenario | Flow |
|---|---|
| Full Offer | Home → Choose amount → Before you accept → Advance sent |
| Over Their Limit | Home → Choose amount → *About your limit* → Before you accept → Advance sent |
| Haircut | Home → Choose amount → Before you accept → Offer reduced → Advance sent |
| Declined — Income | Home → Declined |
| Declined — Credit | Home → Declined |
| 6 Days Late | Home → Your advance |

Nine distinct screens in total.

---

## How it's put together

Three layers, in that order:

1. **Tokens** — every colour and measurement comes from the Figma file, pulled
   into [`src/styles/tokens.css`](src/styles/tokens.css). Nothing anywhere else
   in the codebase contains a colour literal.
2. **Components** — [`src/components/`](src/components) holds the shared pieces,
   built once against the Figma component sets: Button, AmountOption, SpecRow,
   Callout, Accordion, BottomBar and the rest. One `.tsx` and one `.css` each.
3. **Scenarios** — the six flows are assembled from those components.

**One app, not six copies.** The screens take numbers and callbacks and know
nothing about scenarios, which is why the same four screens serve Full Offer,
Over Their Limit and Haircut. A scenario is just configuration — its limit,
which screen the Home promo leads to, whether the offer gets cut at the last
step — all of it in [`src/lib/scenarios.ts`](src/lib/scenarios.ts). Position
lives in the URL hash, so refresh, deep links and the phone's back gesture all
work; [`src/lib/useFlow.ts`](src/lib/useFlow.ts) is the whole router.

## Every figure is calculated

No rupee amount is typed into a screen. The whole cost model is
[`src/lib/money.ts`](src/lib/money.ts):

```ts
feeFor(a)   = Math.round(a * FEE_RATE)   // 3% → 150 · 300 · 450
totalFor(a) = a + feeFor(a)              //      5,150 · 10,300 · 15,450
```

The fee is charged once, on the amount **actually disbursed** — which is what
makes the haircut work: 10,000 requested, 5,000 approved, fee recomputed on
5,000. A borrower is never charged for money they did not receive.

**One repayment date**, `REPAYMENT_DATE` in
[`src/lib/constants.ts`](src/lib/constants.ts), shared by every screen in every
scenario. Every date string and day count on every screen derives from it — the
long form, the short form, "28 days from today", "24 days before this is
recorded as a default".

When a repayment is late, nothing is added. The late screen's late fees and
extra interest are literally `formatPKR(0)`, and the amount owed is the same
`totalFor()` call the acceptance screen made.

---

## Token naming

Figma names are kept **byte-identical** wherever they are legal CSS custom
property names — `--bg-white`, `--text-neutral-900`, `--gray-700`, `--rounded-md`.

A CSS custom property is a `<dashed-ident>`, so it cannot contain `/`, `:`, `#`,
`[`, `]` or a space. Eighteen Figma names use those characters. One rule covers
all of them:

> `/` and `:` become `-`. Brackets, `#` and spaces are stripped.

| Figma | CSS |
|---|---|
| `rounded-[40px]` | `--rounded-40px` |
| `from-[#14122E]` | `--from-14122e` |
| `via-[#241F5C]` | `--via-241f5c` |
| `to-[#322B84]` | `--to-322b84` |
| `Gradient/Night` | `--gradient-night` |
| `text-white/70` | `--text-white-70` |
| `border-white/16` | `--border-white-16` |
| `body background` | `--body-background` |
| `active:bg-brand-pressed` | `--active-bg-brand-pressed` |
| `disabled:bg-neutral-300` | `--disabled-bg-neutral-300` |
| `bg-black/40` | `--bg-black-40` |
| `placeholder:text-neutral-500` | `--placeholder-text-neutral-500` |
| `disabled:text-neutral-500` | `--disabled-text-neutral-500` |
| `disabled:text-neutral-300` | `--disabled-text-neutral-300` |
| `border-[#E6E6E6]` | `--border-e6e6e6` |
| `border-[#DADADA]` | `--border-dadada` |
| `focus:border-brand` | `--focus-border-brand` |
| `focus:ring-brand/30` | `--focus-ring-brand-30` |

Foundations-page tokens follow the same rule: `spacing/lg` → `--spacing-lg`,
`radius/md` → `--radius-md`, `size/control-lg` → `--size-control-lg`.

---

## Components added or changed

| Component | Why |
|---|---|
| **Card** | Figma ships `Card` and `Panel` separately, but its own notes say "two components, one job — consolidate before build". Merged into one `Card` with a `tone`. |
| **Button** | `size` (height) split from `labelSize`. Figma's BottomBar already overrides the lg button's 20px label to 14px because real commit copy wraps; the Figma notes flag the coupling as a bug. |
| **Button** | New `surface="night"` variant — the violet fill measures 2.42:1 on the night gradient, below the 3:1 an interactive control needs. |
| **HeroCard** | The eyebrow notch is a CSS mask that measures the pill, not Figma's fixed 358px export, so it survives any width. Bottom corners squared because the sheet overlaps them. |
| **SentHeroCard** | The tick sits in a concave notch that `border-radius` cannot express, so Figma's own `Subtract` vector is exported to `src/assets/shapes/` and used as the card's mask. |
| **Accordion** | Built to the Accordion *component* (grey fill, 12px radius, 1px border), not the detached one-off in the full-scroll artboard. |
| **CostCard**, **NeverDoCard** | New. Each is the same object repeated on three screens, so it is one component. |
| **ScreenLayout**, **Sheet**, **Icon** | New. Plumbing — the shared screen shape, the white panel, and the inlined icon set. |

Not built: `TextField`, `Toast`, `AppBar` and `AmountText` exist in the Figma
library but appear on none of the six scenarios.

Three accessibility divergences are deliberate and commented in `tokens.css`:
the muted grey darkened for body-text contrast, the night-surface button
treatment above, and disabled secondary label text raised off `neutral/300`.

---

## Deploying

The repo is ready to push and deploy; both need your own GitHub and Vercel
accounts.

```bash
gh auth login
gh repo create nova-pay-salary-advance --public --source=. --push
```

Then either run `npx vercel --prod` from the project root, or import the repo at
[vercel.com/new](https://vercel.com/new) — the second gives you automatic
deploys on every push. Vercel auto-detects Vite, and hash routing means no
rewrite rules are needed. Put the resulting URL at the top of this file.

`node_modules/` and `dist/` are git-ignored — both are regenerated by
`npm install` and `npm run build`.
