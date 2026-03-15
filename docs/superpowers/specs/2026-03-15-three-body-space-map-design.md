# Three-Body Problem Interactive Space Map — Design Spec

## Overview

An interactive web-based space map that visualizes the major locations from Liu Cixin's Remembrance of Earth's Past trilogy (The Three-Body Problem, The Dark Forest, Death's End). Users click through the storyline chronologically across all characters, with the camera auto-panning to each location. They can also freely explore the map manually. Each location shows rich story context including what happens at that point in the narrative.

## Tech Stack

- **Rendering:** SVG for locations, wires, and icons — scales crisply at any zoom level
- **Pan/Zoom:** D3.js zoom behavior — smooth, battle-tested
- **UI Overlays:** HTML/CSS positioned over the SVG canvas
- **Dev Tooling:** Vite for dev server and bundling
- **No framework** — vanilla JS, keeping the project lean

## Architecture

### Data Layer

A JSON file (`data/locations.json`) containing:

**Locations array** — each entry:
```json
{
  "id": "red-coast-base",
  "name": "Red Coast Base",
  "book": 1,
  "chapter": "The Red Coast Project",
  "character": "Ye Wenjie",
  "icon": "satellite-dish",
  "x": 120,
  "y": 340,
  "description": "A secret military installation in Inner Mongolia during the Cultural Revolution. Ye Wenjie, disillusioned after witnessing her father's death, uses the base's powerful transmitter to send a message toward the sun, making first contact with Trisolaris."
}
```

**Narrative path** — an ordered array of location IDs representing the storyline in **reading order** (the order events are presented in the text, not in-universe chronology). This matches how readers experience the story, including flashbacks and time jumps.
```json
{
  "narrativePath": ["cultural-revolution-beijing", "red-coast-base", "three-body-game-1", ...]
}
```

~20-30 locations per book, ~60-90 total. The full dataset will be authored as a dedicated implementation step — initial development uses a minimum viable set of 5-10 locations per book.

### Rendering Layer

SVG canvas with D3.js zoom/pan:
- Locations rendered as SVG `<g>` groups (icon + label)
- Wires rendered as SVG `<path>` elements using `d3.line().curve(d3.curveBasis)` for smooth curves between locations. Wire "drawing" animation on arrival uses SVG `stroke-dashoffset` technique.
- Color-coded by book (Book 1: blue, Book 2: green, Book 3: red-amber)
- Starfield background rendered as scattered SVG circles or CSS

### UI Layer

HTML/CSS overlays on top of the SVG:
- **Info panel** — slides in from the right
- **Navigation controls** — Previous/Next at bottom center
- **Book selector** — toggle buttons at top-left
- **Progress indicator** — current step within the info panel
- **Zoom controls** — +/- and "Fit All" at bottom-right

## Map Layout & Spatial Design

### Coordinate Space

The map uses a 4000×3000 coordinate system (origin at top-left). Locations are manually positioned within this space.

### Spatial Regions

| Region | Bounds (approx.) | Contents |
|--------|-------------------|----------|
| Earth & Solar System | x: 200-1200, y: 800-2200 | Red Coast Base, Beijing, Panama Canal, Wallfacer meetings, ships (Gravity, Blue Space), space stations. Dense cluster since many beats happen near Earth. |
| Trisolaris | x: 2200-3000, y: 1000-1800 | The Trisolaran system, VR game world representations. |
| Deep Space | x: 1500-3500, y: 100-800 | Dark Forest deterrence locations, deep space journeys, encounters. |
| Extragalactic | x: 3200-3900, y: 200-1200 | Pocket universe, death lines, DX3906, 4D fragment (Book 3's far-flung locations). |
| The "Dark Forest" | x: 1500-3000, y: 2200-2900 | Broadcast locations, Singer's world. |

### Zoom Levels

- **Fully zoomed out:** Entire map visible. Earth is a dense cluster, Trisolaris separate, deep space spread out. Labels may hide for cleanliness.
- **Mid zoom:** Individual locations visible with names. Wires clearly show narrative path.
- **Zoomed in:** Full detail on icons and labels. Rich info for active location.

## Location Icons

~10-12 simple stylized SVG glyphs. Each has a string identifier used in the data file's `icon` field:

| Identifier | Description | Used for |
|------------|-------------|----------|
| `planet` | Circular body with ring or surface detail | Earth, Trisolaris, DX3906 |
| `satellite-dish` | Dish antenna shape | Red Coast Base, broadcast stations |
| `city` | Skyline silhouette | Beijing, Shanghai, New York |
| `spaceship` | Angular vessel shape | Gravity, Blue Space, Starship Earth |
| `space-station` | Modular orbital structure | Space elevators, orbital stations |
| `star` | Radiating star shape | Trisolaran suns, other stars |
| `cosmic` | Abstract swirl/vortex | 4D fragment, pocket universe, dark domain |
| `military` | Shield/base shape | Military installations, UN facilities |
| `forest` | Tree/nature silhouette | Wallfacer meeting spots, natural settings |
| `tower` | Tall transmitter structure | Broadcast towers, gravitational wave antenna |
| `default` | Simple circle | Fallback for any unmatched icon value |

Designed as elegant, minimal shapes that read well at small sizes. Not detailed illustrations.

## Info Panel

Slides in from the right side of the screen. **Width: 380px**, overlays the map (does not push it). Can be dismissed via a close (X) button or pressing Escape. Clicking a new location while the panel is open updates its content in place.

Contains:
- **Location name** — large heading
- **Book badge** — color-coded pill (e.g., "Book 1: The Three-Body Problem")
- **Chapter reference**
- **Character name** with color indicator
- **Story description** — 2-4 sentences explaining what happens at this location
- **Progress indicator** — "Step 3 of 87"

Styled: dark semi-transparent background (#12162a at 95% opacity), subtle border glow matching active book's color.

## Navigation & Controls

### Narrative Navigation
- Previous/Next arrow buttons fixed at bottom center
- Keyboard shortcuts: Left/Right arrow keys
- Clicking Next triggers smooth animated pan+zoom (D3 transition, ~800ms ease-in-out)
- Active location gets a glowing pulse animation
- Wire segment leading to active location animates in (SVG stroke-dashoffset drawing effect) on arrival
- At first step, Previous is disabled. At last step, Next is disabled. No wrapping.

### Book Selector
- Three toggle buttons in top-left corner, color-coded
- "Book 1: The Three-Body Problem" / "Book 2: The Dark Forest" / "Book 3: Death's End"
- Toggling off fades out that book's locations and wires
- "All Books" button to show everything
- Stepping into a hidden book's territory auto-enables that book (additive — does not disable other books)

### Manual Exploration
- Mouse drag to pan, scroll wheel to zoom (standard D3 zoom)
- Click any visible location to jump to it — info panel updates, narrative position jumps
- Hover shows tooltip with location name (full info on click)

### Zoom Controls
- +/- buttons in bottom-right
- "Fit All" button zooms to show entire map

## Visual Style

- **Background:** Deep dark navy (#0a0e1a) with subtle starfield (small dots of varying brightness). Optional faint nebula gradient.
- **Location nodes:** Soft glowing circles with icon inside. Outer glow matches book color. Active location has brighter animated pulse.
- **Wires:** Semi-transparent colored lines:
  - Book 1: #4a9eff (blue)
  - Book 2: #4aff9e (green)
  - Book 3: #ff6b4a (red-amber)
  - Dashed when inactive, solid when part of current path up to active step.
- **Info panel:** #12162a at 95% opacity, border glow matching book color.
- **Book selector buttons:** Pill-shaped, book color when active, muted gray when off.
- **Typography:** Clean sans-serif (Inter or system font stack). Location labels in small caps for sci-fi feel.
- **Overall vibe:** Dark, clean, spacious — like a star chart. Atmospheric, not flashy.
- **Hover tooltip:** Small dark rounded box positioned above the hovered node, showing location name only. Appears after 200ms delay, disappears immediately on mouse leave.

## Browser Support & Viewport

- **Target browsers:** Modern evergreen browsers (Chrome, Firefox, Safari, Edge — latest 2 versions)
- **Minimum viewport:** 1280×720. Info panel (380px) overlays the map; on smaller screens, it may take up more of the viewport, which is acceptable.
- **No mobile support** in v1 (listed in Out of Scope).

## Project Structure

```
3BodyProblemMap/
├── index.html
├── package.json
├── vite.config.js
├── data/
│   └── locations.json
├── src/
│   ├── main.js          # Entry point, initializes app
│   ├── map.js            # SVG rendering, D3 zoom, location/wire drawing
│   ├── navigation.js     # Narrative step logic, auto-pan, keyboard shortcuts
│   ├── ui.js             # Info panel, book selector, zoom controls
│   ├── icons.js          # SVG icon definitions
│   └── styles.css        # All styles
└── docs/
    └── superpowers/specs/
```

## Out of Scope (Future Enhancements)

- Photorealistic rendering
- Search/filter by character name
- Mobile touch gestures (can add later)
- Audio/music
- Character portraits
- Timeline scrubber
