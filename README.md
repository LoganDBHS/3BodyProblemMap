# Three-Body Problem Interactive Space Map

An interactive, browser-based space map visualizing the major locations from Liu Cixin's Remembrance of Earth's Past trilogy. Step through the story chronologically — the map auto-pans to each location as the narrative unfolds — or explore freely at your own pace.

> **Spoiler warning:** This map covers the entire trilogy, including Death's End. All three books are represented.

## Features

- Narrative walkthrough — step through ~60-90 locations in reading order, with story context for each
- Auto-pan and zoom transitions that carry you from location to location
- Click any location to jump directly to it and read its story description
- Book toggles — show or hide locations from each book independently
- Animated wires tracing the narrative path across the map
- Pan and zoom freely with mouse drag and scroll wheel
- Keyboard shortcuts for hands-free navigation
- Dark star-chart aesthetic with book-color-coded locations and wires

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens a local dev server at `http://localhost:5173` (or the next available port).

### Production Build

```bash
npm run build
npm run preview
```

## How to Use

- **Next / Previous buttons** (bottom center) or **Left / Right arrow keys** — step through the narrative in reading order
- **Click any location node** — jump to that location and open its info panel
- **Drag** to pan the map; **scroll wheel** to zoom in and out
- **+ / - / Fit All buttons** (bottom right) — zoom controls
- **Book 1 / 2 / 3 toggle buttons** (top left) — show or hide locations from each book; "All Books" resets all to visible
- **Escape or X button** — close the info panel

## Tech Stack

- **Vanilla JavaScript** — no framework
- **D3.js** — zoom/pan behavior and SVG path rendering
- **SVG** — all map elements render as scalable vector graphics
- **Vite** — development server and production bundler

## Data

Location data lives in `data/locations.json`. The file contains two top-level keys:

- `locations` — array of location objects. Each entry has: `id`, `name`, `book` (1/2/3), `chapter`, `character`, `icon`, `x`, `y` (coordinates in a 4000×3000 space), and `description`.
- `narrativePath` — ordered array of location IDs representing the reading-order sequence.

To add a new location, append an entry to `locations` and insert its `id` at the appropriate position in `narrativePath`. Icon values map to built-in SVG glyphs defined in `src/icons.js` (e.g., `planet`, `satellite-dish`, `city`, `spaceship`, `star`, `cosmic`, `military`).

## License

MIT License — see [LICENSE](LICENSE) for details.
