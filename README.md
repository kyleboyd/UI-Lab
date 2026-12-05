# UI Lab — The Science of Interface Design

An interactive digital textbook and design laboratory for learning the principles of user interface design. It has fifteen chapters, each with learning objectives, explanations, interactive labs, good vs poor comparisons, challenges, reflective questions, key takeaways and further reading.

| | Chapter | | Chapter |
|---|---|---|---|
| 01 | Foundations | 09 | Components |
| 02 | Typography | 10 | Forms |
| 03 | Spacing | 11 | Motion |
| 04 | Layout and grids | 12 | Accessibility |
| 05 | Sizing | 13 | Interactive style guide |
| 06 | Colour | 14 | Design system playground |
| 07 | Iconography | 15 | Fix the interface |
| 08 | Hierarchy and Gestalt | 16 | Design health check |

## Running it

There is no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8765
```

then visit http://localhost:8765.

It can also be hosted as-is on any static host, such as GitHub Pages.

## Structure

- `index.html` — page shell, navigation and colour-vision simulation filters
- `css/lab.css` — the platform's own design tokens and styles
- `js/core.js` — router, rendering, progress, shared helpers, colour maths and the accessibility checker
- `js/ch01-04.js` … `js/ch13-16.js` — chapter content and labs

Fonts load from Google Fonts and icons from [Lucide](https://lucide.dev) via unpkg. Progress and saved choices are stored only in the student's own browser (`localStorage`).

## Accessibility

The platform targets WCAG 2.2 AA. Its automated checks catch common problems but do not establish conformance; manual review with assistive technology is still needed. Deliberately inaccessible teaching examples are made `inert` so they cannot trap keyboard or screen reader users.
