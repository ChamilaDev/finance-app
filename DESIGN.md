# Fathom: design system

Dark, warm and calm. It should feel like a premium banking app, not a crypto dashboard: warm charcoal instead of pure black, a cream primary instead of a neon accent, and soft category colours.

## Colour (all in globals.css)
| Token | Hex | Use |
|---|---|---|
| bg | #12110f | app background, browser theme-color |
| bg-2 | #191816 | bottom sheets |
| card / card-2 | #1f1e1b / #272522 | cards / raised controls, track of bars |
| line / line-2 | #2f2d29 / #3d3a35 | dividers / outlines, switch off |
| tx / tx-2 / tx-3 / tx-4 | #f1ece2 / #bdb6a8 / #8c8578 / #5f5a51 | text levels |
| cream | #efe6d2 (hover #fff6e2) | primary buttons, active chip, Send tab button, toast |
| mint | #7fd4a4 | money in, switch on, success, Groceries |
| coral | #ff8a6b | over budget, errors, Eating out |
| sun | #f2c46b | Bills, round-ups, "request sent" |
| sky | #86b7ff | Transport |
| lilac | #c3a6ff | Shopping |
| pink | #f29ccf | Fun |
Soft versions (12–14% alpha) are the icon tile backgrounds. Text on cream is #1a1814.

## Type
- **Onest** 400/500/600/700: body 15px, sm 13.5px, xs 12px, h1 26/600 (−0.025em), h2 18/600.
- **Martian Mono** 400/500/600: all amounts (`.num`, tabular-nums, −0.03em). Big balances use `.big` (500, −0.06em, line-height 1): 44px on Home, 42px on Goals, 56px on the Send keypad.
- Label style: Martian Mono 10.5px uppercase, +0.04em, tx-3.

## Shape and spacing
- Screen padding 20px. Gaps 12–16px between cards.
- Cards radius 22px; icon tiles 42px radius 14px; icon buttons 40px radius 14px; chips 34px pill; segmented control radius 14 (inner 10); sheets radius 28px top; buttons 48px radius 16 (sm 36 radius 12).
- Switch 46×28, mint when on, knob moves 18px.
- Tab bar: 84px including the home-indicator area, blurred bg (rgba(18,17,15,.92) + blur 12px), top hairline; active tab tx with a 4px cream dot under it; the centre Send button is a 52px cream circle.

## Motion (design-system/motion.ts)
Easing `cubic-bezier(.2,.8,.2,1)` everywhere.
- Screen enter: children rise 10px and fade in, staggered 60ms (`.up .a1–.a5` in the reference).
- Balance counts up over 900ms (600ms when switching accounts). Sparkline draws in (stroke-dashoffset).
- Rings fill over 800ms. Bars grow from the left (1.1s); weekly bars grow from the bottom.
- Sheets slide up 450ms; toasts rise 350ms and leave after 2s.
- Card: 3D flip 700ms (perspective 1000px), a shine sweep across the front every few seconds, frost overlay fades in when frozen.
- Send: over-balance amount shakes (400ms); the slide-to-send knob pulses mint until used; the success check draws itself.
- Face ID: a scan line moves down a rounded frame for 1.5s, then turns into a mint check.
- Buttons scale to .97 while pressed. Call `tap()` (light vibration on Android) on send, freeze, goal top-up and split request.

## App feel checklist (every screen)
1. `index.html` viewport: `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover`.
2. `<meta name="theme-color" content="#12110f">`, `apple-mobile-web-app-capable=yes`, `apple-mobile-web-app-status-bar-style=black-translucent`, `apple-mobile-web-app-title=Fathom`, `<link rel="apple-touch-icon">`.
3. `html, body, #root { height: 100%; overflow: hidden; overscroll-behavior: none; background: #12110f }`. The app frame is `height: 100dvh`; only the inner content area scrolls (`overflow-y: auto; overscroll-behavior: contain`, hidden scrollbar).
4. Safe areas: header gets `padding-top: max(18px, env(safe-area-inset-top))`, tab bar gets `padding-bottom: env(safe-area-inset-bottom)`.
5. `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `user-select: none` on buttons, chips, tabs and the keypad (inputs stay selectable).
6. Inputs use 16px font so iOS doesn't zoom in on focus.
7. Bottom sheets: backdrop tap and a downward drag over 80px close them; body behind them doesn't scroll.
8. No hover-only interactions; every hover style also has an `:active` style.
