# Fathom: project rules for Claude Code

Fathom is a **dark-mode personal finance / banking app**, built as a **mobile web app** for a portfolio. It is **not** published to the App Store or Play Store. It runs in the phone's browser, feels like a native app, can be installed to the home screen as a PWA, and is hosted on **Netlify**.

The demo user is **Nimali Fernando**. All money is made up but consistent: December spending is **$2,146.80** of a **$2,400** budget, and the category totals, weekly bars and daily calendar all add up to that. It is **front-end only**: all data is in `src/data/demo.ts`, and changes (sends, splits, goal top-ups, card settings, budget limits) live in zustand stores persisted to **sessionStorage**, so each visit starts fresh. A "Reset demo" link sits on the Card screen.

## How visitors see it (the important part)
| Visitor | URL | What they get |
|---|---|---|
| Phone (any browser) | `/` | Redirects to `/app`: the app full screen, like a native app |
| Desktop / laptop | `/` | **Showcase page**: the app running live inside a phone frame, a QR code to open it on their phone, a short write-up and an "Add to Home Screen" tip |
| Anyone | `/app/...` | The app itself. On a wide screen without `?embed=1` it is centred in a 430px column on the dark background |
| Showcase iframe | `/app?embed=1` | The app with no outer chrome, filling the phone frame |

Detect phones by **capability, not user agent**: `matchMedia('(max-width: 600px) and (pointer: coarse)')`. Put this in `src/lib/device.ts` (`isPhone()`, and a `useIsPhone()` hook that listens for changes). A `?desktop=1` query on `/` forces the Showcase so it can be checked on a phone.

## Read these first
- `DESIGN.md`: tokens, components, motion and the app-feel checklist. Follow it exactly.
- `PAGES.md`: every route, its regions and behaviour.
- `design-system/globals.css` → `src/index.css`; `design-system/motion.ts` → `src/lib/motion.ts`.
- `data/demo.ts` → `src/data/demo.ts`. **If a number in a reference file differs from demo.ts, demo.ts wins.**
- `reference/*.dc.html`: the approved screens (390×844). Open the matching file in a browser before building a screen and match its layout, spacing and copy. Rebuild in React + Tailwind; never paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`). shadcn/ui is optional: this app uses its own small set of components (below), so don't pull in desktop-style shadcn components.
- **React Router v7**, **zustand** + `persist` (sessionStorage), **motion** (`motion/react`), **lucide-react** (stroke 1.7)
- **vite-plugin-pwa** (manifest + service worker), **qrcode.react** (QR on the Showcase)
- No chart library: rings, sparkline, bars and the calendar are SVG/divs as in the design.

## Folder structure
```
public/            icons (pwa-192.png, pwa-512.png, maskable-512.png, apple-touch-icon.png, favicon.svg)
netlify.toml
src/
  main.tsx, App.tsx, routes.tsx, index.css
  data/demo.ts
  lib/motion.ts, lib/utils.ts (cn, money, initials), lib/device.ts, lib/haptics.ts (tap(): navigator.vibrate?.(8), safe no-op)
  store/app.ts       signed-in flag, hide balances, selected account, tip dismissed, reset()
  store/money.ts     sent transfers (added to Activity + balance), category overrides, excluded-from-budget, budget limits
  store/card.ts      physical/virtual, frozen per card, daily limit, controls
  store/goals.ts     goal top-ups, auto-save, round-ups
  store/split.ts     people, mode, custom amounts, sent, paid
  components/ui/     Button (cream / dark / outline, md 48, sm 36), IconButton, Chip, Segmented, Switch, Card, Sheet (bottom sheet with drag-to-close), Toast, Ring, Keypad, SlideToConfirm, Avatar
  components/app/    AppFrame (safe areas + 100dvh), TabBar (Home, Activity, centre Send, Budgets, Card), ScreenHeader (back + title), TxRow, Sparkline, BalanceCounter, FaceIdScan, PhysicalCard (flip + shine + frost)
  components/showcase/ PhoneFrame (iframe of /app?embed=1), QrPanel, InstallTip
  pages/             Showcase, Welcome, Home, Activity, Budgets, Card, Send, Split, Goals, NotFound
```

## Rules
- **Mint means money in, coral means money out or over budget.** Cream is the one primary action colour. Never neon, never purple gradients, never sparkle icons, no emoji.
- Every number uses **Martian Mono** with tabular figures. UI text uses **Onest**.
- **It must feel like an app, not a website**: follow the "App feel" checklist in DESIGN.md on every screen. No page scroll on the body; only the screen's content area scrolls. No text selection on controls, no blue tap flash, no pull-to-refresh bounce, no zoom.
- Screen changes animate: tab screens cross-fade with a small slide; pushed screens (Send, Split, Goals) slide in from the right and back out to the right. Bottom sheets slide up and can be dragged down to close.
- `prefers-reduced-motion`: wrap the app in `<MotionConfig reducedMotion="user">`; count-ups, draws and the Face ID scan finish instantly.
- Accessibility: real buttons and links, labelled icon buttons, `role="switch"` toggles, `aria-live` for the balance, toasts and send status, visible focus, 44px minimum touch targets, colour never the only signal (over-budget also says "over").
- `npm run build` and `npm run lint` pass with zero errors after every prompt.
