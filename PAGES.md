# Fathom: routes and behaviour

"Today" in the demo is **Tuesday 15 December 2026**. Hard-code it in demo.ts (`TODAY`); never use the real date.

## `/` Showcase (desktop) or redirect (phone)
- Phone (`isPhone()` and no `?desktop=1`): `<Navigate to="/app" replace />`.
- Desktop layout, dark bg, max-width 1200, two columns, vertically centred:
  - **Left:** Fathom logo, h1 "Fathom", one line ("A calm, dark-mode money app: budgets, cards, splitting bills and savings goals."), feature list of 5 short lines, **QR panel** (white rounded square with a `QRCodeSVG` of `${location.origin}/app`, caption "Scan to open it on your phone. No install needed."), a "Built with React, Vite and Tailwind" line and a back link to the portfolio (`VITE_PORTFOLIO_URL`).
  - **Right:** **PhoneFrame**: a 390×844 iframe of `/app?embed=1` inside a device body (radius 56, 12px dark bezel, soft shadow, no fake notch or status bar), scaled with CSS `transform: scale()` to fit the window height minus 80px. Under it, small chips that jump the iframe to a screen (Home, Activity, Budgets, Card, Send, Split, Goals) by changing its `src`.
  - **InstallTip** under the QR: "On your phone, tap Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android) to open it full screen."
- Entrance: left column rises in, phone floats in 200ms later.

## `/app` Welcome (reference/Main.dc.html)
Logo, three tilted floating cards (balance, December budget ring, Japan goal) that bob slowly, headline "Know where every dollar goes, before it goes.", sub line "Budgets that update as you spend, bills split in two taps, and savings that grow on their own.", **Sign in with Face ID** (FaceIdScan overlay: scan 1.5s → mint check → "Welcome back, Nimali" → navigate to `/app/home`), "Try the demo account" (straight to Home), "Use passcode instead" (toast "Demo only. Use Face ID or the demo account."). If already signed in this session, skip to Home.

## Tab screens (TabBar visible): Home, Activity, Budgets, Card
### `/app/home` (reference/Home.dc.html)
- Header: avatar NF, "Tuesday, 15 December", "Good morning, Nimali", bell icon button.
- Balance card: account name label, BalanceCounter (whole dollars big, cents smaller), delta in mint ("+$1,214.30 vs last month"), Hide/Show (stored; all amounts on Home become dots), sparkline that draws in and shifts per account.
- Account chips: All accounts, Everyday, Savings, Joint. Switching re-runs the count-up.
- Quick actions: Send (/app/send), Request (Send in request mode or toast), Split (/app/split), Goals (/app/goals).
- "December so far" card: ring 89%, "$2,146.80 of $2,400 budget · 16 days left", "Safe to spend today: $15.82" → links to Budgets.
- Tip card (coral, dismissible): "Eating out is $36 over", "You've spent $286 of $250. Cooking twice this week would bring you back under.", "See budget" → Budgets.
- Recent: first five transactions; "See all" → Activity. A transfer sent in this session appears at the top.

### `/app/activity` (reference/Activity.dc.html)
- Search (16px input), filter chips (All, Money in, Money out, Eating out, Groceries, Bills, Transport).
- Month card: Spent $2,146.80, In +$5,245.00, weekly bars (1–7 $1,021.00, 8–14 $1,038.65, 15–21 $87.15 highlighted cream, 22–31 empty).
- Day-grouped list with a day total. Empty state for no matches.
- Tap a row → bottom Sheet: icon, name, amount, date and time, category chips (change category, stored), "Count in budgets" switch, "Split this" (→ /app/split?tx=id), Done.

### `/app/budgets` (reference/Budgets.dc.html)
- Month segmented control (Nov, Dec, Jan; only Dec has data, the others show a short note).
- Left to spend $253.20, "$15.82 a day for 16 days", stacked bar by category.
- December calendar: Mon-first grid, Dec 1 2026 is a Tuesday (column 2). Cell tint = amount / max ($560). Days after the 15th are empty outlines. Tap a day → shows "Mon 14 Dec · $230.15" in a line under the grid. Default selected: 15th.
- Categories list with bars; Eating out is coral and says "$36 over". Tap a category → inline −/+ $25 stepper on its limit; totals, left-to-spend and the per-day figure update.

### `/app/card` (reference/Card.dc.html)
- Segmented Physical / Virtual (•••• 4821 dark card, •••• 7350 cream virtual card).
- PhysicalCard: tap to flip, shine sweep, frost overlay when frozen.
- Buttons: Show details (flips to the back, full number and CVC, auto-hides after 30s with a note), Freeze/Unfreeze (toast + tap()).
- Daily limit slider $100–$2,000 step 50, default $800, "$87.15 used today" with a small bar.
- Controls (switches): Online payments (on), Contactless (on), Cash withdrawals (off).
- Rows: Change PIN, Report lost or stolen (toast "Demo only"), and **Reset demo** (clears all stores, back to Welcome).

## Pushed screens (no TabBar, back button top-left)
### `/app/send` (reference/Send.dc.html)
Steps inside one route (`?step=`), each sliding horizontally:
1. **pick**: search, recent people row, everyone list (name, handle or masked bank account), QR scan icon (toast).
2. **amount**: recipient pill (tap → pick), big amount, quick chips $10/$25/$50, note input, Keypad (1–9, ., 0, delete; max 2 decimals, 7 digits). Over $4,182.40 (Everyday) the amount turns coral, the hint says so and Review shakes it.
3. **confirm** Sheet: from/to/amount/note, **SlideToConfirm** (drag the knob past 85% to send; keyboard: Enter on the focused knob), then "Sending…" 1.1s.
4. **done**: check draws, "Sent $40.00 to Asel Perera", note, Done (→ Home) and Send again. The transfer is added to Activity (today, Transfer) and Everyday balance drops.
Default state for the demo: Asel Perera, $40, note "Pizza on Sunday".

### `/app/split` (reference/Split.dc.html)
- Bill card (default Pizza Napoli $38.40, or the transaction from `?tx=`).
- "Who was there?": You (always) + Asel, Maya, Tharindu, Ishan toggles (default first three).
- Segmented: Split equally / Custom amounts. Equal splits round to cents and You absorb the remainder. Custom shows −/+ $1 steppers; the total turns coral with "$x still to assign" until it matches.
- CTA "Request $28.80 from 3 people" (disabled until balanced) → rows show "Request sent" (sun), after 1.8s the first person shows "Paid you back" (mint) and a mint banner "Asel already paid. 2 to go." + "Nudge the rest" → "Reminder sent".

### `/app/goals` (reference/Goals.dc.html)
- "Saved across goals" big total ($9,260), "+$300 this month".
- Round-ups card with switch: "$14.37 rounded up this month, into Japan".
- Goal cards (Japan, April: $2,480 / $4,000, Apr 2027, sun; Emergency fund $6,000 / $9,000, Dec 2027, mint; New laptop $780 / $1,800, Jul 2027, sky): ring with %, tap to expand: plan line ("$1,520 to go. Saving $380 a month gets you there by Apr 2027."), +$25 / +$50 / +$100 buttons (ring and total animate, toast, tap()), "Auto-save $380 on payday" switch. At 100% the line says "Done! Time to book it".
- "New goal" opens a Sheet (name, target, monthly amount; adds a card).

## `*` NotFound
Small centred message with a cream button back to `/app/home`.
