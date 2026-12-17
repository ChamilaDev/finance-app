# Fathom: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`. You get a folder called `fathom`.
2. Check that `CLAUDE.md` sits directly inside that folder, not one level deeper.
3. Open a terminal there and run `claude`. It reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order, checking each in the browser (`npm run dev`). Use Chrome DevTools device mode (iPhone 14 / Pixel 7) while building.
5. Don't rename `design-system`, `data` or `reference`.

This project has **no photos**: avatars are initials and the cards, rings and charts are drawn in code, so there's nothing to download.

Tip: plan mode (Shift+Tab twice) for prompt 1; `/clear` between prompts if the session gets long.

**How it reaches visitors:** phones open the app full screen in the browser (no install), and can optionally "Add to Home Screen" for a true full-screen app. Desktop visitors see a Showcase page with the app running inside a phone frame and a QR code to open it on their phone. See the table in CLAUDE.md.

---

## Prompt 1: Project setup, PWA and Netlify
```
Read CLAUDE.md, DESIGN.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder), Tailwind CSS v4 with @tailwindcss/vite, and the "@/" alias to src.
- Install react-router-dom, zustand, motion, lucide-react, clsx, tailwind-merge, qrcode.react, and dev dependencies vite-plugin-pwa and @vite-pwa/assets-generator.
- Replace src/index.css with design-system/globals.css. Copy data/demo.ts to src/data/demo.ts and design-system/motion.ts to src/lib/motion.ts.
- index.html: everything in DESIGN.md "App feel checklist" items 1–2 (viewport with viewport-fit=cover and no zoom, theme-color #12110f, apple-mobile-web-app tags, apple-touch-icon), title "Fathom", a short meta description, and Open Graph tags.
- Icons: make public/favicon.svg (Fathom logo from reference/Main.dc.html: cream rounded square with the dark mark), then generate pwa-192.png, pwa-512.png, maskable-512.png and apple-touch-icon.png from it with @vite-pwa/assets-generator (background #12110f).
- vite-plugin-pwa (registerType "autoUpdate") with manifest: name "Fathom", short_name "Fathom", start_url "/app", scope "/", display "standalone", orientation "portrait", background_color and theme_color "#12110f", the icons above (one maskable). Precache the app shell and the Google Fonts (runtime caching, CacheFirst).
- netlify.toml: build command "npm run build", publish "dist", SPA redirect "/*" → "/index.html" 200, and headers: no-cache for /sw.js and /index.html, long cache for /assets/*.
- src/lib/utils.ts (cn, money re-export from demo.ts), src/lib/device.ts (isPhone(), useIsPhone(), isEmbed() reading ?embed=1, forceDesktop() reading ?desktop=1), src/lib/haptics.ts (tap()).
- App.tsx: <MotionConfig reducedMotion="user"> and the router. routes.tsx: "/" (Showcase or redirect to /app on phones), "/app" Welcome, "/app/home", "/app/activity", "/app/budgets", "/app/card", "/app/send", "/app/split", "/app/goals", and 404. Use placeholder pages for now.
Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: App frame, UI kit, tab bar and screen transitions
```
Open reference/Home.dc.html and reference/Card.dc.html (look at buttons, chips, segmented control, switches, cards, the tab bar, the sheet and the toast).
1. components/app/AppFrame: the .app-frame from globals.css (100dvh, safe areas). On a wide screen without ?embed=1, centre it in a 430px column with rounded corners and a hairline border on the bg; with ?embed=1 it fills the iframe.
2. components/ui: Button (cream / dark / outline; md 48 radius 16, sm 36 radius 12; .press), IconButton (40px, aria-label required), Chip, Segmented (animated pill with motion layoutId), Switch (role="switch", 46×28, mint when on), Card (radius 22), Avatar (initials + colour), Ring (SVG progress ring that animates from 0), Toast (store-driven, aria-live, cream, auto-hide TOAST_MS), Sheet (bottom sheet via a portal inside AppFrame: backdrop, slide up, drag down past SHEET_CLOSE_DRAG to close using motion drag="y", Escape closes, focus trapped, background scroll locked).
3. components/app/TabBar exactly as the reference: Home, Activity, a centre 52px cream Send circle (→ /app/send), Budgets, Card; active tab has a cream dot; safe-bottom padding; blurred background. ScreenHeader (back button, title, optional right action) with safe-top padding.
4. Layouts: TabLayout (screen + TabBar) for home/activity/budgets/card, PushLayout (no TabBar) for send/split/goals. Animate routes with AnimatePresence: tab screens use tabScreen with direction from tab order, pushed screens use pushScreen. Only the .app-scroll area scrolls; scroll position resets per screen.
5. store/app.ts with zustand persist to sessionStorage (signedIn, hideBalances, accountId, tipDismissed, reset()) and a reset that clears every store.
Check in device mode that nothing on the page zooms, bounces or highlights blue when tapped. Build and lint.
```

## Prompt 3: Welcome and Home
```
Open reference/Main.dc.html and reference/Home.dc.html and build both per PAGES.md.
- Welcome: the three tilted floating cards (wrap each card in a div that holds the position and rotation; animate the inner card with float, so the animation never overrides the rotation), headline, sub line, Sign in with Face ID → FaceIdScan overlay (rounded frame, scan line for FACE_SCAN_MS, then a mint check that draws, "Welcome back, Nimali", then navigate to /app/home), Try the demo account, Use passcode instead (toast). If signedIn, redirect to /app/home.
- Home: header, BalanceCounter (requestAnimationFrame count-up with easeOutCubic, COUNT_UP_MS first time and COUNT_SWITCH_MS on account change, aria-live polite with the final value only), Hide/Show balances, Sparkline (SVG path from SPARKLINE + sparkShift, draws in, end dot pulses), account chips, quick actions, December card with Ring 89%, dismissible coral tip, Recent list using a shared TxRow (sent transfers from store/money.ts appear first).
Build and lint.
```

## Prompt 4: Activity and Budgets
```
Open reference/Activity.dc.html and reference/Budgets.dc.html and build both per PAGES.md.
- store/money.ts (persisted, sessionStorage): sent transfers, category overrides per transaction, excluded-from-budget ids, budget limits per category.
- Activity: search, filter chips (horizontal scroll, no scrollbar), month card with weekly bars that grow from the bottom, day-grouped list with day totals, empty state, transaction Sheet (category chips, Count in budgets switch, Split this → /app/split?tx=id, Done).
- Budgets: month segmented control, left to spend and per day (recalculate from limits), stacked bar, December calendar (Monday-first, Dec 1 in column DEC_FIRST_COL, tint by amount, future days outlined, tap to show the day's amount, default the 15th), category list with bars (Eating out coral with "over" text), tap to open a −/+ LIMIT_STEP stepper; totals update with a short count animation.
All figures must match demo.ts: spent $2,146.80, budget $2,400, left $253.20, $15.82 a day. Build and lint.
```

## Prompt 5: Card
```
Open reference/Card.dc.html and build /app/card per PAGES.md.
- store/card.ts (persisted): selected card, frozen per card, daily limit, controls.
- PhysicalCard: front and back faces with backface-visibility hidden, 3D flip on tap (CARD_FLIP_MS, perspective 1000px), shine sweep on the front, frost overlay + lock icon when frozen, virtual card in cream.
- Show details flips to the back with the full number and CVC, then flips back and hides after revealSeconds; Hide details does it at once. Freeze/Unfreeze with toast and tap().
- Daily limit slider (native range input styled to the design, 44px tall touch area), used-today bar, control switches, Change PIN / Report lost (toasts "Demo only"), Reset demo (confirm Sheet, then reset() and go to /app).
Build and lint.
```

## Prompt 6: Send money
```
Open reference/Send.dc.html and build /app/send per PAGES.md, with the steps pick → amount → confirm sheet → done animated using the step variants.
- Keypad component (3×4, big touch targets, press feedback, tap() on press; physical keyboard digits, "." and Backspace also work).
- Amount rules from PAGES.md; over the Everyday balance the amount turns coral and Review shakes it.
- SlideToConfirm: a track with a 52px knob you drag (motion drag="x" constrained to the track); past SLIDE_CONFIRM_AT it snaps to the end and sends; released earlier it springs back. The knob pulses mint while idle. Keyboard: Enter or Space on the focused knob sends. Then "Sending…" for SENDING_MS.
- Done step: check draws, "Sent $40.00 to Asel Perera", note, Done and Send again. Save the transfer in store/money.ts so it shows in Home Recent and Activity (Today) and lowers the Everyday and All balances.
Build and lint.
```

## Prompt 7: Split a bill and Savings goals
```
Open reference/Split.dc.html and reference/Goals.dc.html and build both per PAGES.md.
- store/split.ts and store/goals.ts (persisted).
- Split: bill card (from ?tx= or SPLIT_DEFAULT), people toggles with coloured rings, Split equally / Custom amounts (equal amounts rounded to cents with the remainder on You; custom steppers), total check with "still to assign" / "more than the bill" in coral, Request CTA (disabled until balanced, tap()), status lines Request sent → Paid you back after paidAfterMs, mint banner, Nudge the rest.
- Goals: total saved with count animation, round-ups switch, goal cards with animated Rings, accordion (one open at a time, motion layout), +$25/+$50/+$100 top-ups (ring + totals animate, toast, tap()), auto-save switch, Done state at 100%, New goal Sheet (name, target, monthly; validates numbers; adds a card with a colour from the palette).
Build and lint.
```

## Prompt 8: Desktop Showcase page with phone frame and QR code
```
Build "/" per PAGES.md (Showcase).
- useIsPhone(): phones (and not ?desktop=1) redirect to /app. Everyone else sees the Showcase.
- PhoneFrame: device body (radius 56, 12px #0b0a09 bezel, 1px #3d3a35 edge, large soft shadow, no fake notch or status bar) containing an iframe of /app?embed=1 at exactly 390×844, scaled with transform to fit the viewport height minus 80px (recalculate on resize). Title attribute "Fathom app preview". Under it, chips that change the iframe src to each screen.
- QrPanel: QRCodeSVG of `${window.location.origin}/app` (fgColor #12110f on a cream rounded card, level "M", 168px), caption "Scan to open it on your phone. No install needed." and a Copy link button.
- InstallTip, feature list, "Built with React, Vite and Tailwind", and a back link to my portfolio from import.meta.env.VITE_PORTFOLIO_URL (hide it if empty). Add VITE_PORTFOLIO_URL to .env.example.
- Under 900px wide (e.g. a tablet) stack the columns and keep the phone frame.
Build and lint.
```

## Prompt 9: App polish and phone testing
```
Go through every screen against DESIGN.md "App feel checklist" and fix anything missing:
- Safe areas on the header and tab bar, 100dvh frame, only .app-scroll scrolls, no rubber-band on the body, no zoom on input focus, no tap highlight, 44px touch targets, :active styles for every hover style.
- Reduced motion: count-ups, draws, the scan and flips finish instantly.
- Lighthouse (mobile) in Chrome: aim for 90+ on Performance, Accessibility, Best Practices, and make the PWA installable (manifest + service worker + icons pass). Lazy-load each page with React.lazy.
- Then run `npm run build && npx vite preview --host` and tell me the network URL so I can open it on my phone over Wi-Fi to test. List anything you could not check.
Build and lint.
```

## Prompt 10: Deploy to Netlify
```
Prepare the project for Netlify:
- Make sure netlify.toml is correct (build "npm run build", publish "dist", SPA redirect, sw.js and index.html not cached).
- Write a README.md: what Fathom is, the live link placeholder, how phones vs desktop see it, how to install it as an app (iPhone: Share → Add to Home Screen; Android: ⋮ → Install app), the tech stack, and how to run it locally.
- Initialise git (if not already), commit with a clear message, and tell me the exact steps to connect the repo in Netlify (or to deploy with `npx netlify deploy --prod`).
```

---

## After it's live
- **Add to your portfolio:** link the Fathom card to the Netlify URL. Desktop visitors land on the Showcase (phone frame + QR); phone visitors go straight into the app.
- **Screen recording (recommended):** record a 30–60 second walkthrough on your phone (Welcome → Face ID → Home → Budgets → Card flip/freeze → Send slide → Goals top-up) and put it near the top of the case study.
- **Optional, Android APK:** since the app is plain React, you can wrap it with Capacitor (as you did for Sweat Stacks) and offer an APK download link, but the web version is enough for a portfolio.
