# WH Admin Dashboard

A clean, fully responsive admin dashboard built with **HTML**, **CSS**, and **Vanilla JavaScript** — featuring dark/light mode, live revenue charts, order management, and real-time analytics.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)

---

## Features

- **Fully Responsive** — optimized for desktop, tablet, and mobile (4 breakpoints: 1200px, 960px, 768px, 480px)
- **Dark / Light Mode** — toggle with persistent theme memory
- **Revenue Chart** — interactive weekly/monthly line chart powered by Chart.js
- **Recent Orders Table** — sortable columns, live search filter, and export button
- **Sales Analytics** — online orders, in-store sales, deliveries, and returns
- **Notification Dropdown** — with unread badge and mark-all-read action
- **Slide-in Sidebar** — collapses to drawer on mobile with smooth animation
- **Progress Rings** — animated SVG rings for key metrics
- **Recent Updates Feed** — live activity log with user avatars

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Structure & semantic markup |
| CSS3 | Styling, CSS Variables, Grid, Flexbox |
| Vanilla JavaScript | Interactivity & DOM manipulation |
| Chart.js v4.4.1 | Revenue overview chart |
| Google Fonts | Plus Jakarta Sans typeface |
| Material Symbols | Icon set |

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/asifn0093/wh-admin-dashboard.git
cd wh-admin-dashboard
```

### 2. Open in browser

Simply open `index.html` in your browser — no build tools or dependencies required.

```bash
# Or use VS Code Live Server for best experience
code .
```

> **Tip:** For full localStorage support (theme persistence), serve via a local server like VS Code Live Server or `npx serve .` rather than opening the file directly.

---

## Project Structure

```
wh-admin-dashboard/
├── index.html       # Main HTML structure
├── style.css        # All styles + responsive breakpoints
├── script.js        # JavaScript — charts, theme, sidebar, table
└── README.md        # You are here
```

---

## Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `> 1200px` | 3-column: sidebar + main + right panel |
| `≤ 1200px` | Collapsed icon sidebar |
| `≤ 960px` | Slide-in drawer sidebar, topbar pinned, 2-col right panel |
| `≤ 768px` | Single column, stacked header |
| `≤ 480px` | Compact single column, full-width cards |

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

Made with by **Asif Nawaz**
