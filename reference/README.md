# Reference designs

The approved Fathom screens (390×844 phone boards), exported from the design canvas. Open any `.dc.html` file in a browser; each loads `fathom.css` from this folder. Make the browser window narrow or use device mode to see them at phone size.

| File | Route |
|---|---|
| Main.dc.html | /app (Welcome + Face ID) |
| Home.dc.html | /app/home |
| Activity.dc.html | /app/activity |
| Budgets.dc.html | /app/budgets |
| Card.dc.html | /app/card |
| Send.dc.html | /app/send |
| Split.dc.html | /app/split |
| Goals.dc.html | /app/goals |

There is no reference for the desktop Showcase page (`/`); build it from PAGES.md in the same style.

They are a visual and copy reference only. `{{…}}`, `<sc-for>` and `<sc-if>` are the canvas's template syntax, so some text shows as placeholders when opened directly; the data and state for each screen are in the script at the bottom of its file (class `Component`, method `renderVals`). Rebuild with React + Tailwind using `src/data/demo.ts`. If a number here differs from `demo.ts`, `demo.ts` wins.
