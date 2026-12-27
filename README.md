# Wick n’ Ore · Restaurant website concept

[Open the live design](https://22muppasa.github.io/Wick-n-Ore/) · [Navigation](src/components/Navbar.jsx) · [Restaurant links](src/components/links.js)

A React concept for a Vernon Hills restaurant. A guest checking the menu, ordering carryout or asking about a table can reach each task from the opening screen.

[![Wick n’ Ore dining room with menu and carryout actions](wick.jpg)](https://22muppasa.github.io/Wick-n-Ore/)

## Interaction decisions

- **Separate paths.** Menu and carryout link to the restaurant’s own pages. Reservations moves to the phone contact so the user can decide whether to call. This prototype never submits an order or books a table.
- **Mobile layout.** The previous page could scroll 166 px sideways on a 390 px screen. Images now fit inside flexible grid columns. The hero clips only its moving background.
- **Input and motion.** The menu button exposes its expanded state. Escape closes the menu and returns focus to the toggle. Reduced motion disables the entrance effect, smooth scrolling and parallax.

## Local development

With Node 22, install the locked dependencies, then start Vite.

```sh
npm ci --ignore-scripts
npm run dev
```

Run `npm run lint` and `npm run build -- --base=/Wick-n-Ore/` before publishing. GitHub Pages builds from main. Run `npm run preview -- --base=/Wick-n-Ore/` to inspect the production bundle.

## Regression checks

Use widths 320, 390, 768, 1024, 1280 and 1366 px. Check that the document width matches the viewport. On a narrow screen, use Tab and Enter to open the menu and Escape to close it. Follow Reservations to the visit section, then return to the top. Check that Menu and Carryout have different destinations.

This is an independent design study. Brand assets belong to their respective owners. Refer to [the restaurant website](https://www.wicknore.com/) for current information.
With Python Playwright and Chrome installed, run `python check_layout.py` against the running local preview, or pass the published URL as its first argument.
