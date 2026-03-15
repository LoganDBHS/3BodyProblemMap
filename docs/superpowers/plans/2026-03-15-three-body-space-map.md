# Three-Body Problem Interactive Space Map — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive web-based space map that lets users click through the Three-Body Problem trilogy's storyline, seeing locations positioned in a stylized space environment with rich story context at each stop.

**Architecture:** Vanilla JS web app using SVG for rendering locations and connecting wires, D3.js for smooth pan/zoom, and HTML/CSS overlays for UI controls and info panels. Data lives in a single JSON file. Vite for dev tooling.

**Tech Stack:** Vanilla JS, D3.js v7, SVG, CSS, Vite

**Spec:** `docs/superpowers/specs/2026-03-15-three-body-space-map-design.md`

---

## Chunk 1: Project Scaffolding & Data

### Task 1: Initialize project with Vite

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `.gitignore`

- [ ] **Step 1: Initialize npm project and install dependencies**

```bash
cd C:/Users/gamin/Documents/3BodyProblemMap
npm init -y
npm install d3@7
npm install --save-dev vite
```

- [ ] **Step 2: Create vite.config.js**

```js
// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'data',
  build: {
    outDir: 'dist',
  },
});
```

- [ ] **Step 3: Create .gitignore**

```
node_modules/
dist/
.superpowers/
```

- [ ] **Step 4: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Three-Body Problem — Interactive Space Map</title>
  <link rel="stylesheet" href="/src/styles.css">
</head>
<body>
  <div id="app">
    <svg id="map-svg"></svg>

    <!-- Book selector -->
    <div id="book-selector">
      <button class="book-toggle active" data-book="1">Book 1: The Three-Body Problem</button>
      <button class="book-toggle active" data-book="2">Book 2: The Dark Forest</button>
      <button class="book-toggle active" data-book="3">Book 3: Death's End</button>
      <button id="all-books-btn">All Books</button>
    </div>

    <!-- Info panel -->
    <div id="info-panel" class="hidden">
      <button id="info-close">&times;</button>
      <div id="info-content">
        <span id="info-book-badge" class="book-badge"></span>
        <h2 id="info-name"></h2>
        <p id="info-chapter" class="info-chapter"></p>
        <p id="info-character" class="info-character"></p>
        <p id="info-description"></p>
        <p id="info-progress" class="info-progress"></p>
      </div>
    </div>

    <!-- Navigation -->
    <div id="nav-controls">
      <button id="prev-btn" class="nav-btn" disabled>&larr; Previous</button>
      <button id="next-btn" class="nav-btn">Next &rarr;</button>
    </div>

    <!-- Zoom controls -->
    <div id="zoom-controls">
      <button id="zoom-in-btn" class="zoom-btn">+</button>
      <button id="zoom-out-btn" class="zoom-btn">&minus;</button>
      <button id="fit-all-btn" class="zoom-btn">Fit All</button>
    </div>

    <!-- Tooltip -->
    <div id="tooltip" class="hidden"></div>
  </div>

  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

- [ ] **Step 5: Add dev script to package.json**

Add to `package.json` scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

- [ ] **Step 6: Verify dev server starts**

```bash
npm run dev
```
Expected: Vite dev server starts, shows a URL (e.g., http://localhost:5173). Opening it shows an empty page with no console errors.

- [ ] **Step 7: Initialize git and commit**

```bash
git init
git add .
git commit -m "feat: scaffold project with Vite, D3, and index.html"
```

---

### Task 2: Create minimum viable location data

**Files:**
- Create: `data/locations.json`

This task creates a starter dataset with 5-10 locations per book (~20 total) covering the most iconic story beats. The full 60-90 locations will be authored in a later task after the app is functional.

- [ ] **Step 1: Create data directory**

```bash
mkdir -p data
```

- [ ] **Step 2: Create locations.json with starter data**

Create `data/locations.json`. Coordinates are placed within the 4000×3000 coordinate space per the spec's spatial regions. The narrative path follows reading order.

```json
{
  "locations": [
    {
      "id": "cultural-revolution-beijing",
      "name": "Cultural Revolution — Beijing",
      "book": 1,
      "chapter": "The Madness Years",
      "character": "Ye Wenjie",
      "icon": "city",
      "x": 400,
      "y": 1000,
      "description": "During the Cultural Revolution, young astrophysicist Ye Wenjie watches her father — a physics professor — beaten to death by Red Guards for refusing to denounce fundamental physics. This trauma shapes her entire worldview and sets the trilogy in motion."
    },
    {
      "id": "red-coast-base",
      "name": "Red Coast Base",
      "book": 1,
      "chapter": "The Red Coast Project",
      "character": "Ye Wenjie",
      "icon": "satellite-dish",
      "x": 350,
      "y": 1150,
      "description": "A secret military installation in Inner Mongolia designed to search for extraterrestrial intelligence. Ye Wenjie, assigned here after her imprisonment, discovers she can use the sun as an amplifier to boost radio signals across interstellar distances."
    },
    {
      "id": "three-body-vr-game",
      "name": "Three-Body VR Game",
      "book": 1,
      "chapter": "The Three-Body Game",
      "character": "Wang Miao",
      "icon": "cosmic",
      "x": 2400,
      "y": 1200,
      "description": "A mysterious online VR game that simulates life on a planet orbiting three suns. Players experience the chaotic Stable and Chaotic Eras. Wang Miao realizes the game depicts the actual conditions on Trisolaris — a real civilization struggling to survive in an unpredictable three-body star system."
    },
    {
      "id": "trisolaris",
      "name": "Trisolaris",
      "book": 1,
      "chapter": "The Listeners",
      "character": "The Listener (1379)",
      "icon": "planet",
      "x": 2600,
      "y": 1400,
      "description": "The homeworld of the Trisolaran civilization, orbiting in the chaotic three-body system of Alpha Centauri. Facing extinction from unpredictable stellar movements, the Trisolarans receive Ye Wenjie's message and begin planning their invasion of Earth — a stable, single-sun paradise."
    },
    {
      "id": "panama-canal",
      "name": "Panama Canal — Judgment Day",
      "book": 1,
      "chapter": "The Frontiers of Science",
      "character": "Wang Miao / Da Shi",
      "icon": "spaceship",
      "x": 600,
      "y": 1400,
      "description": "The ETO's ship Judgment Day is intercepted in the Panama Canal using Operation Guzheng — nano-filament wires stretched across the canal slice the ship into sections, killing everyone aboard. The ship's hard drives are recovered, revealing critical intelligence about the Trisolaran invasion plan."
    },
    {
      "id": "ye-wenjie-sends-message",
      "name": "Red Coast Base — First Contact",
      "book": 1,
      "chapter": "Red Coast IV",
      "character": "Ye Wenjie",
      "icon": "satellite-dish",
      "x": 380,
      "y": 1200,
      "description": "Ye Wenjie receives a warning from a pacifist Trisolaran: 'Do not answer!' But disillusioned with humanity after the Cultural Revolution, she deliberately responds: 'Come here! I will help you conquer this world.' This single act seals Earth's fate and begins the Trisolaran invasion."
    },
    {
      "id": "sophon-construction",
      "name": "Trisolaris — Sophon Construction",
      "book": 1,
      "chapter": "Sophon",
      "character": "Trisolaran Civilization",
      "icon": "cosmic",
      "x": 2500,
      "y": 1300,
      "description": "The Trisolarans unfold a proton from 11 dimensions into 2 dimensions, etch a supercomputer onto its surface, then fold it back into a single proton — creating a 'sophon.' Two sophons are sent to Earth at light speed to disrupt particle accelerators and spy on humanity, locking Earth's science in place."
    },
    {
      "id": "wallfacer-project",
      "name": "United Nations — Wallfacer Project",
      "book": 2,
      "chapter": "The Wallfacers",
      "character": "Luo Ji",
      "icon": "city",
      "x": 500,
      "y": 1300,
      "description": "With sophons monitoring all human communication, the UN devises the Wallfacer Project: four individuals are given unlimited resources to develop secret defense plans entirely within their own minds, where the sophons cannot read. Luo Ji, an unremarkable astronomer, is unexpectedly chosen as the fourth Wallfacer."
    },
    {
      "id": "luo-ji-lake-house",
      "name": "Luo Ji's Lake House",
      "book": 2,
      "chapter": "The Spell",
      "character": "Luo Ji",
      "icon": "forest",
      "x": 550,
      "y": 1500,
      "description": "Instead of working on planetary defense, Luo Ji uses his Wallfacer powers to live a life of luxury — finding his dream woman, settling in a lakeside estate, and ignoring the approaching invasion. He begins to understand Ye Wenjie's 'cosmic sociology' axioms only after the dream is shattered."
    },
    {
      "id": "curse-broadcast",
      "name": "Deep Space — Curse Broadcast",
      "book": 2,
      "chapter": "The Dark Forest",
      "character": "Luo Ji",
      "icon": "tower",
      "x": 1800,
      "y": 400,
      "description": "Luo Ji broadcasts the coordinates of a distant star (187J3X1) into the universe as an experiment. Years later, that star is destroyed — proving the Dark Forest theory: the universe is full of hidden civilizations that destroy any civilization whose location is revealed. This is Luo Ji's weapon."
    },
    {
      "id": "doomsday-battle",
      "name": "Solar System — Doomsday Battle",
      "book": 2,
      "chapter": "Doomsday Battle",
      "character": "Humanity",
      "icon": "spaceship",
      "x": 900,
      "y": 900,
      "description": "Earth's combined space fleet of over 2,000 warships engages a single Trisolaran probe — the 'droplet.' The probe, made of strong-interaction material, is indestructible and moves at near-light speed. It annihilates the entire fleet in minutes. Humanity's military confidence is shattered."
    },
    {
      "id": "dark-forest-deterrence",
      "name": "Dark Forest Deterrence System",
      "book": 2,
      "chapter": "The Dark Forest",
      "character": "Luo Ji",
      "icon": "tower",
      "x": 1000,
      "y": 800,
      "description": "Luo Ji establishes mutual assured destruction: he can broadcast Earth's and Trisolaris's coordinates to the universe, triggering destruction of both worlds. The Trisolarans halt their invasion. Luo Ji becomes the 'Swordholder' — the lonely guardian who must credibly threaten to kill everyone to keep the peace."
    },
    {
      "id": "cheng-xin-swordholder",
      "name": "Deterrence Center — Cheng Xin Takes Over",
      "book": 3,
      "chapter": "Deterrence Era",
      "character": "Cheng Xin",
      "icon": "military",
      "x": 1050,
      "y": 850,
      "description": "After 54 years, humanity votes to replace Luo Ji with aerospace engineer Cheng Xin as Swordholder. Within minutes of the handover, the Trisolarans attack — correctly judging that Cheng Xin lacks the will to trigger mutual destruction. Deterrence fails. The Trisolaran fleet resumes its approach."
    },
    {
      "id": "gravitational-wave-broadcast",
      "name": "Gravity & Blue Space — Broadcast",
      "book": 3,
      "chapter": "Broadcast Era",
      "character": "Gravity Crew",
      "icon": "spaceship",
      "x": 2000,
      "y": 300,
      "description": "The starship Gravity, far from Earth, broadcasts the coordinates of both Trisolaris and Earth into the universe using gravitational waves. The Dark Forest strike is now inevitable for both civilizations. The countdown to destruction begins."
    },
    {
      "id": "trisolaris-destroyed",
      "name": "Trisolaris — Destroyed",
      "book": 3,
      "chapter": "Broadcast Era",
      "character": "Trisolaran Civilization",
      "icon": "star",
      "x": 2700,
      "y": 1500,
      "description": "A Dark Forest strike arrives from the depths of space: a 'photoid' — a small projectile moving at light speed — hits one of the three suns in the Alpha Centauri system, turning it into a flat 2D surface that expands outward, consuming Trisolaris and everything nearby. The Trisolaran homeworld is annihilated."
    },
    {
      "id": "bunker-era",
      "name": "Solar System — Bunker Era",
      "book": 3,
      "chapter": "Bunker Era",
      "character": "Cheng Xin",
      "icon": "space-station",
      "x": 800,
      "y": 1050,
      "description": "Humanity retreats behind the gas giants Jupiter and Saturn, building space cities in their shadows. They believe the giant planets will shield them from a 2D strike. But they are wrong about the nature of the attack that will come."
    },
    {
      "id": "two-dimensional-strike",
      "name": "Solar System — 2D Collapse",
      "book": 3,
      "chapter": "The Great Resettlement",
      "character": "Cheng Xin",
      "icon": "cosmic",
      "x": 850,
      "y": 1200,
      "description": "A Dark Forest strike hits the solar system — not a photoid, but a 'dual-vector foil' that collapses 3D space into 2 dimensions. The entire solar system — planets, ships, space cities — is flattened into a 2D painting. Only lightspeed ships can escape the expanding collapse."
    },
    {
      "id": "lightspeed-escape",
      "name": "Lightspeed Ship — Escape",
      "book": 3,
      "chapter": "The Great Resettlement",
      "character": "Cheng Xin / Guan Yifan",
      "icon": "spaceship",
      "x": 1600,
      "y": 600,
      "description": "Cheng Xin and her companion Guan Yifan escape the 2D collapse aboard a lightspeed ship built by Wade's team. They are among the last survivors of the solar system, hurtling into deep space at the speed of light."
    },
    {
      "id": "four-dimensional-fragment",
      "name": "4D Space Fragment",
      "book": 3,
      "chapter": "The Four-Dimensional Fragment",
      "character": "Blue Space Crew",
      "icon": "cosmic",
      "x": 3400,
      "y": 500,
      "description": "The crew of Blue Space encounters a fragment of four-dimensional space — a 'bubble' left over from the universe's original higher dimensions. Inside, they experience 4D perception: they can see inside sealed rooms, inside human bodies, inside atoms. The fragment is slowly shrinking as the universe loses dimensions."
    },
    {
      "id": "pocket-universe",
      "name": "Pocket Universe",
      "book": 3,
      "chapter": "Outside of Time",
      "character": "Cheng Xin / Guan Yifan",
      "icon": "cosmic",
      "x": 3700,
      "y": 400,
      "description": "Cheng Xin and Guan Yifan discover a small universe created as a refuge — a pocket outside the main universe where time can pass differently. They learn that civilizations across the cosmos have been stealing mass from the main universe to build these refuges, and this theft is why the universe may not have enough mass to collapse and be reborn."
    },
    {
      "id": "singers-world",
      "name": "Singer's World",
      "book": 3,
      "chapter": "Singer",
      "character": "The Singer",
      "icon": "planet",
      "x": 2200,
      "y": 2500,
      "description": "A glimpse into an alien civilization — the 'Singer' — who casually launches Dark Forest strikes at detected civilizations the way a farmer cleans weeds. The Singer flicks a dual-vector foil at Earth's solar system as a routine task, barely paying attention. This chapter reveals the terrifying mundanity of cosmic destruction."
    }
  ],
  "narrativePath": [
    "cultural-revolution-beijing",
    "red-coast-base",
    "ye-wenjie-sends-message",
    "three-body-vr-game",
    "sophon-construction",
    "trisolaris",
    "panama-canal",
    "wallfacer-project",
    "luo-ji-lake-house",
    "doomsday-battle",
    "curse-broadcast",
    "dark-forest-deterrence",
    "cheng-xin-swordholder",
    "gravitational-wave-broadcast",
    "trisolaris-destroyed",
    "singers-world",
    "bunker-era",
    "two-dimensional-strike",
    "lightspeed-escape",
    "four-dimensional-fragment",
    "pocket-universe"
  ]
}
```

- [ ] **Step 3: Verify JSON is valid**

```bash
node -e "JSON.parse(require('fs').readFileSync('data/locations.json','utf8')); console.log('Valid JSON')"
```
Expected: `Valid JSON`

- [ ] **Step 4: Commit**

```bash
git add data/
git commit -m "feat: add starter location data (21 locations across 3 books)"
```

---

### Task 3: Create SVG icon definitions

**Files:**
- Create: `src/icons.js`

- [ ] **Step 1: Create icons.js with all icon SVG paths**

Each icon is a function that returns an SVG `<g>` element. Icons are designed to fit within a 24×24 viewBox centered at (0,0), so they range from -12 to 12.

```js
// src/icons.js

const ICON_SIZE = 24;

function createSVGElement(tag) {
  return document.createElementNS('http://www.w3.org/2000/svg', tag);
}

function pathIcon(d) {
  const g = createSVGElement('g');
  const path = createSVGElement('path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'currentColor');
  g.appendChild(path);
  return g;
}

const icons = {
  planet() {
    const g = createSVGElement('g');
    const circle = createSVGElement('circle');
    circle.setAttribute('r', 9);
    circle.setAttribute('fill', 'currentColor');
    circle.setAttribute('opacity', '0.8');
    g.appendChild(circle);
    // Ring
    const ring = createSVGElement('ellipse');
    ring.setAttribute('rx', 12);
    ring.setAttribute('ry', 4);
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', 'currentColor');
    ring.setAttribute('stroke-width', '1.5');
    ring.setAttribute('opacity', '0.6');
    g.appendChild(ring);
    return g;
  },

  'satellite-dish'() {
    return pathIcon('M-8 4 Q0-10 8 4 L6 6 Q0-6 -6 6 Z M0 6 L0 11 M-4 11 L4 11');
  },

  city() {
    return pathIcon('M-9 10 L-9-2 L-5-2 L-5-6 L-1-6 L-1-10 L3-10 L3-4 L7-4 L7 10 Z M-7 0 L-7 2 M-3-4 L-3-2 M1-8 L1-6 M5-2 L5 0');
  },

  spaceship() {
    return pathIcon('M0-11 L4-3 L6 4 L4 8 L2 6 L-2 6 L-4 8 L-6 4 L-4-3 Z M-3 6 L-6 10 M3 6 L6 10');
  },

  'space-station'() {
    const g = createSVGElement('g');
    // Central module
    const rect = createSVGElement('rect');
    rect.setAttribute('x', '-3');
    rect.setAttribute('y', '-8');
    rect.setAttribute('width', '6');
    rect.setAttribute('height', '16');
    rect.setAttribute('rx', '2');
    rect.setAttribute('fill', 'currentColor');
    g.appendChild(rect);
    // Solar panels
    [-1, 1].forEach(side => {
      const panel = createSVGElement('rect');
      panel.setAttribute('x', String(side * 5));
      panel.setAttribute('y', '-4');
      panel.setAttribute('width', '6');
      panel.setAttribute('height', '8');
      panel.setAttribute('fill', 'currentColor');
      panel.setAttribute('opacity', '0.6');
      g.appendChild(panel);
    });
    return g;
  },

  star() {
    const points = [];
    for (let i = 0; i < 5; i++) {
      const outerAngle = (i * 72 - 90) * Math.PI / 180;
      const innerAngle = ((i * 72) + 36 - 90) * Math.PI / 180;
      points.push(`${Math.cos(outerAngle) * 11},${Math.sin(outerAngle) * 11}`);
      points.push(`${Math.cos(innerAngle) * 5},${Math.sin(innerAngle) * 5}`);
    }
    return pathIcon(`M${points.join('L')}Z`);
  },

  cosmic() {
    const g = createSVGElement('g');
    // Swirl/vortex
    const spiral = createSVGElement('path');
    spiral.setAttribute('d', 'M0 0 Q4-4 8 0 Q12 4 8 8 Q4 12 0 8 Q-4 4-4 0 Q-4-4 0-8 Q4-12 8-8');
    spiral.setAttribute('fill', 'none');
    spiral.setAttribute('stroke', 'currentColor');
    spiral.setAttribute('stroke-width', '2');
    g.appendChild(spiral);
    const dot = createSVGElement('circle');
    dot.setAttribute('r', '2');
    dot.setAttribute('fill', 'currentColor');
    g.appendChild(dot);
    return g;
  },

  military() {
    return pathIcon('M0-11 L10 4 L6 4 L6 10 L-6 10 L-6 4 L-10 4 Z');
  },

  forest() {
    return pathIcon('M0-11 L6-2 L3-2 L8 6 L4 6 L7 10 L-7 10 L-4 6 L-8 6 L-3-2 L-6-2 Z M-1 10 L-1 12 L1 12 L1 10');
  },

  tower() {
    return pathIcon('M-2-11 L2-11 L3 2 L6 2 L6 5 L3 5 L3 10 L-3 10 L-3 5 L-6 5 L-6 2 L-3 2 Z M-4-8 L-8-8 M4-8 L8-8 M-3-5 L-7-5 M3-5 L7-5');
  },

  default() {
    const g = createSVGElement('g');
    const circle = createSVGElement('circle');
    circle.setAttribute('r', 8);
    circle.setAttribute('fill', 'currentColor');
    circle.setAttribute('opacity', '0.7');
    g.appendChild(circle);
    return g;
  },
};

export function getIcon(name) {
  const factory = icons[name] || icons.default;
  return factory();
}

export { ICON_SIZE };
```

- [ ] **Step 2: Commit**

```bash
git add src/icons.js
git commit -m "feat: add SVG icon definitions for all location types"
```

---

## Chunk 2: Core Rendering (Map + Starfield + Locations + Wires)

### Task 4: Create styles.css with all visual styling

**Files:**
- Create: `src/styles.css`

- [ ] **Step 1: Create styles.css**

```css
/* src/styles.css */

/* ============================================
   Reset & Base
   ============================================ */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #0a0e1a;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  color: #e0e6f0;
}

#app {
  width: 100%;
  height: 100%;
  position: relative;
}

/* ============================================
   SVG Map
   ============================================ */
#map-svg {
  width: 100%;
  height: 100%;
  display: block;
}

/* ============================================
   Location Nodes
   ============================================ */
.location-node {
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.location-node .node-glow {
  opacity: 0.3;
  transition: opacity 0.3s ease;
}

.location-node:hover .node-glow {
  opacity: 0.6;
}

.location-node .node-icon {
  transition: transform 0.2s ease;
}

.location-node.active .node-glow {
  opacity: 0.8;
  animation: pulse 2s ease-in-out infinite;
}

.location-node .node-label {
  font-size: 11px;
  fill: #c0c8d8;
  text-anchor: middle;
  font-variant: small-caps;
  letter-spacing: 0.05em;
  pointer-events: none;
  user-select: none;
}

.location-node.dimmed {
  opacity: 0.15;
  pointer-events: none;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

/* ============================================
   Wires
   ============================================ */
.wire {
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  transition: opacity 0.3s ease;
}

.wire.inactive {
  stroke-dasharray: 6 4;
  opacity: 0.25;
}

.wire.active {
  opacity: 0.7;
}

.wire.dimmed {
  opacity: 0.05;
}

/* Wire drawing animation */
.wire.animating {
  animation: draw-wire 0.8s ease-in-out forwards;
}

@keyframes draw-wire {
  from { stroke-dashoffset: var(--wire-length); }
  to { stroke-dashoffset: 0; }
}

/* ============================================
   Book Colors
   ============================================ */
.book-1 { --book-color: #4a9eff; }
.book-2 { --book-color: #4aff9e; }
.book-3 { --book-color: #ff6b4a; }

/* ============================================
   Info Panel
   ============================================ */
#info-panel {
  position: absolute;
  top: 0;
  right: 0;
  width: 380px;
  height: 100%;
  background: rgba(18, 22, 42, 0.95);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.5);
  z-index: 100;
  overflow-y: auto;
  transform: translateX(0);
  transition: transform 0.3s ease, border-color 0.3s ease;
}

#info-panel.hidden {
  transform: translateX(100%);
  pointer-events: none;
}

#info-panel.book-1 {
  border-left-color: rgba(74, 158, 255, 0.4);
  box-shadow: -4px 0 20px rgba(74, 158, 255, 0.1);
}

#info-panel.book-2 {
  border-left-color: rgba(74, 255, 158, 0.4);
  box-shadow: -4px 0 20px rgba(74, 255, 158, 0.1);
}

#info-panel.book-3 {
  border-left-color: rgba(255, 107, 74, 0.4);
  box-shadow: -4px 0 20px rgba(255, 107, 74, 0.1);
}

#info-close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: none;
  border: none;
  color: #808898;
  font-size: 24px;
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}

#info-close:hover {
  color: #e0e6f0;
  background: rgba(255, 255, 255, 0.1);
}

#info-content {
  padding: 24px;
  padding-top: 48px;
}

.book-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.03em;
  margin-bottom: 12px;
}

.book-badge.book-1 {
  background: rgba(74, 158, 255, 0.2);
  color: #4a9eff;
}

.book-badge.book-2 {
  background: rgba(74, 255, 158, 0.2);
  color: #4aff9e;
}

.book-badge.book-3 {
  background: rgba(255, 107, 74, 0.2);
  color: #ff6b4a;
}

#info-name {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
  line-height: 1.3;
}

.info-chapter {
  font-size: 13px;
  color: #808898;
  margin-bottom: 8px;
  font-style: italic;
}

.info-character {
  font-size: 14px;
  color: #a0a8b8;
  margin-bottom: 16px;
  font-weight: 600;
}

#info-description {
  font-size: 15px;
  line-height: 1.65;
  color: #c0c8d8;
  margin-bottom: 24px;
}

.info-progress {
  font-size: 12px;
  color: #606878;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 16px;
}

/* ============================================
   Book Selector
   ============================================ */
#book-selector {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  gap: 8px;
  z-index: 50;
  flex-wrap: wrap;
}

.book-toggle {
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(18, 22, 42, 0.8);
  color: #606878;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.book-toggle.active[data-book="1"] {
  background: rgba(74, 158, 255, 0.2);
  color: #4a9eff;
  border-color: rgba(74, 158, 255, 0.4);
}

.book-toggle.active[data-book="2"] {
  background: rgba(74, 255, 158, 0.2);
  color: #4aff9e;
  border-color: rgba(74, 255, 158, 0.4);
}

.book-toggle.active[data-book="3"] {
  background: rgba(255, 107, 74, 0.2);
  color: #ff6b4a;
  border-color: rgba(255, 107, 74, 0.4);
}

.book-toggle:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

#all-books-btn {
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(18, 22, 42, 0.8);
  color: #a0a8b8;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

#all-books-btn:hover {
  border-color: rgba(255, 255, 255, 0.3);
  color: #e0e6f0;
}

/* ============================================
   Navigation Controls
   ============================================ */
#nav-controls {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 50;
}

.nav-btn {
  padding: 10px 24px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(18, 22, 42, 0.9);
  color: #e0e6f0;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-btn:hover:not(:disabled) {
  background: rgba(30, 36, 60, 0.95);
  border-color: rgba(255, 255, 255, 0.3);
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

/* ============================================
   Zoom Controls
   ============================================ */
#zoom-controls {
  position: absolute;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 50;
}

.zoom-btn {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(18, 22, 42, 0.9);
  color: #a0a8b8;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.zoom-btn:hover {
  background: rgba(30, 36, 60, 0.95);
  color: #e0e6f0;
  border-color: rgba(255, 255, 255, 0.3);
}

#fit-all-btn {
  width: auto;
  padding: 0 10px;
  font-size: 11px;
  margin-top: 4px;
}

/* ============================================
   Tooltip
   ============================================ */
#tooltip {
  position: absolute;
  padding: 6px 12px;
  background: rgba(18, 22, 42, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #e0e6f0;
  pointer-events: none;
  z-index: 200;
  white-space: nowrap;
  transform: translate(-50%, -100%);
  margin-top: -12px;
}

#tooltip.hidden {
  display: none;
}

/* ============================================
   Starfield (CSS background layer)
   ============================================ */
.starfield-dot {
  fill: white;
  opacity: 0.4;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/styles.css
git commit -m "feat: add complete CSS styling for map, panels, and controls"
```

---

### Task 5: Implement map rendering (SVG + D3 zoom + starfield + locations + wires)

**Files:**
- Create: `src/map.js`

- [ ] **Step 1: Create map.js**

```js
// src/map.js
import * as d3 from 'd3';
import { getIcon } from './icons.js';

const BOOK_COLORS = {
  1: '#4a9eff',
  2: '#4aff9e',
  3: '#ff6b4a',
};

const MAP_WIDTH = 4000;
const MAP_HEIGHT = 3000;

let svg, zoomGroup, zoom;
let locationNodes, wireElements;
let onLocationClick = null;
let tooltipTimeout = null;

export function initMap(svgElement, { onLocationSelect }) {
  onLocationClick = onLocationSelect;
  svg = d3.select(svgElement);

  // Size SVG to fill container (D3 zoom handles all scaling)
  svg.attr('width', '100%').attr('height', '100%');

  // Define glow filter
  const defs = svg.append('defs');
  [1, 2, 3].forEach(book => {
    const filter = defs.append('filter')
      .attr('id', `glow-${book}`)
      .attr('x', '-50%').attr('y', '-50%')
      .attr('width', '200%').attr('height', '200%');
    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'blur');
    filter.append('feFlood')
      .attr('flood-color', BOOK_COLORS[book])
      .attr('flood-opacity', '0.6');
    filter.append('feComposite')
      .attr('in2', 'blur')
      .attr('operator', 'in');
    const merge = filter.append('feMerge');
    merge.append('feMergeNode');
    merge.append('feMergeNode').attr('in', 'SourceGraphic');
  });

  // Zoom behavior
  zoom = d3.zoom()
    .scaleExtent([0.3, 4])
    .on('zoom', (event) => {
      zoomGroup.attr('transform', event.transform);
    });

  svg.call(zoom);

  // Main zoom group
  zoomGroup = svg.append('g').attr('class', 'zoom-group');

  // Layers (order matters: starfield → wires → nodes)
  zoomGroup.append('g').attr('class', 'starfield-layer');
  zoomGroup.append('g').attr('class', 'wire-layer');
  zoomGroup.append('g').attr('class', 'node-layer');

  renderStarfield();
}

function renderStarfield() {
  const layer = zoomGroup.select('.starfield-layer');
  const numStars = 600;
  const starData = Array.from({ length: numStars }, () => ({
    x: Math.random() * MAP_WIDTH,
    y: Math.random() * MAP_HEIGHT,
    r: Math.random() * 1.5 + 0.3,
    opacity: Math.random() * 0.5 + 0.1,
  }));

  layer.selectAll('circle')
    .data(starData)
    .join('circle')
    .attr('cx', d => d.x)
    .attr('cy', d => d.y)
    .attr('r', d => d.r)
    .attr('fill', 'white')
    .attr('opacity', d => d.opacity);
}

export function renderLocations(locations) {
  const layer = zoomGroup.select('.node-layer');

  locationNodes = layer.selectAll('.location-node')
    .data(locations, d => d.id)
    .join('g')
    .attr('class', d => `location-node book-${d.book}`)
    .attr('transform', d => `translate(${d.x}, ${d.y})`)
    .on('click', (event, d) => {
      if (onLocationClick) onLocationClick(d.id);
    })
    .on('mouseenter', (event, d) => {
      clearTimeout(tooltipTimeout);
      tooltipTimeout = setTimeout(() => {
        showTooltip(d, event);
      }, 200);
    })
    .on('mouseleave', () => {
      clearTimeout(tooltipTimeout);
      hideTooltip();
    });

  // Glow circle
  locationNodes.append('circle')
    .attr('class', 'node-glow')
    .attr('r', 20)
    .attr('fill', d => BOOK_COLORS[d.book])
    .attr('opacity', 0.3);

  // Icon
  locationNodes.each(function (d) {
    const icon = getIcon(d.icon);
    icon.setAttribute('class', 'node-icon');
    icon.setAttribute('style', `color: ${BOOK_COLORS[d.book]}`);
    this.appendChild(icon);
  });

  // Label
  locationNodes.append('text')
    .attr('class', 'node-label')
    .attr('y', 30)
    .text(d => d.name);
}

export function renderWires(locations, narrativePath) {
  const layer = zoomGroup.select('.wire-layer');
  const locationMap = new Map(locations.map(l => [l.id, l]));

  const wireData = [];
  for (let i = 0; i < narrativePath.length - 1; i++) {
    const from = locationMap.get(narrativePath[i]);
    const to = locationMap.get(narrativePath[i + 1]);
    if (from && to) {
      wireData.push({
        index: i,
        from,
        to,
        book: to.book,
      });
    }
  }

  const line = d3.line().curve(d3.curveBasis);

  wireElements = layer.selectAll('.wire')
    .data(wireData, d => d.index)
    .join('path')
    .attr('class', d => `wire book-${d.book} inactive`)
    .attr('d', d => {
      const midX = (d.from.x + d.to.x) / 2;
      const midY = (d.from.y + d.to.y) / 2;
      // Offset midpoint perpendicular to line for curved paths
      const dx = d.to.x - d.from.x;
      const dy = d.to.y - d.from.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const offset = Math.min(dist * 0.15, 60);
      const perpX = -dy / dist * offset;
      const perpY = dx / dist * offset;
      return line([
        [d.from.x, d.from.y],
        [midX + perpX, midY + perpY],
        [d.to.x, d.to.y],
      ]);
    })
    .attr('stroke', d => BOOK_COLORS[d.book])
    .each(function () {
      const length = this.getTotalLength();
      this.style.setProperty('--wire-length', length);
      this.setAttribute('stroke-dasharray', `${length}`);
    });
}

export function updateActiveStep(stepIndex, narrativePath, locations) {
  const locationMap = new Map(locations.map(l => [l.id, l]));
  const activeId = narrativePath[stepIndex];

  // Update nodes
  locationNodes
    .classed('active', d => d.id === activeId)
    .each(function (d) {
      if (d.id === activeId) {
        d3.select(this).select('.node-glow').attr('filter', `url(#glow-${d.book})`);
      } else {
        d3.select(this).select('.node-glow').attr('filter', null);
      }
    });

  // Update wires
  wireElements
    .classed('active', d => d.index < stepIndex)
    .classed('inactive', d => d.index >= stepIndex)
    .classed('animating', false);

  // Animate the wire leading to the active step (use rAF to force animation restart)
  if (stepIndex > 0) {
    const targetWire = wireElements.filter(d => d.index === stepIndex - 1);
    targetWire.each(function () {
      const el = this;
      const length = el.getTotalLength();
      el.setAttribute('stroke-dasharray', `${length}`);
      el.setAttribute('stroke-dashoffset', `${length}`);
      // Force reflow to restart CSS animation
      void el.offsetWidth;
      el.classList.add('animating');
    });
  }
}

export function panToLocation(location, duration = 800) {
  const svgEl = svg.node();
  const { width, height } = svgEl.getBoundingClientRect();

  // Preserve current zoom level (but ensure at least 1.0)
  const currentTransform = d3.zoomTransform(svgEl);
  const scale = Math.max(currentTransform.k, 1.0);
  const tx = width / 2 - location.x * scale;
  const ty = height / 2 - location.y * scale;

  svg.transition()
    .duration(duration)
    .ease(d3.easeCubicInOut)
    .call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
}

export function fitAll(duration = 600) {
  const svgEl = svg.node();
  const { width, height } = svgEl.getBoundingClientRect();

  const padding = 80;
  const scale = Math.min(
    (width - padding * 2) / MAP_WIDTH,
    (height - padding * 2) / MAP_HEIGHT,
  );
  const tx = (width - MAP_WIDTH * scale) / 2;
  const ty = (height - MAP_HEIGHT * scale) / 2;

  svg.transition()
    .duration(duration)
    .ease(d3.easeCubicInOut)
    .call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(scale));
}

export function zoomIn() {
  svg.transition().duration(300).call(zoom.scaleBy, 1.4);
}

export function zoomOut() {
  svg.transition().duration(300).call(zoom.scaleBy, 0.7);
}

export function setBookVisibility(bookNum, visible) {
  locationNodes
    .filter(d => d.book === bookNum)
    .classed('dimmed', !visible);

  wireElements
    .filter(d => d.book === bookNum)
    .classed('dimmed', !visible);
}

function showTooltip(d) {
  const tooltip = document.getElementById('tooltip');
  tooltip.textContent = d.name;
  tooltip.classList.remove('hidden');

  const svgRect = svg.node().getBoundingClientRect();
  const transform = d3.zoomTransform(svg.node());
  // D3 zoom transform maps directly to screen coords (no viewBox scaling)
  const screenX = d.x * transform.k + transform.x;
  const screenY = d.y * transform.k + transform.y;

  tooltip.style.left = `${screenX}px`;
  tooltip.style.top = `${screenY - 24}px`;
}

function hideTooltip() {
  const tooltip = document.getElementById('tooltip');
  tooltip.classList.add('hidden');
}
```

- [ ] **Step 2: Commit**

```bash
git add src/map.js
git commit -m "feat: implement map rendering with D3 zoom, starfield, locations, and wires"
```

---

### Task 6: Implement navigation logic

**Files:**
- Create: `src/navigation.js`

- [ ] **Step 1: Create navigation.js**

```js
// src/navigation.js
import { updateActiveStep, panToLocation, setBookVisibility as setMapBookVisibility } from './map.js';

let currentStep = 0;
let narrativePath = [];
let locations = [];
let locationMap = new Map();
let bookVisibility = { 1: true, 2: true, 3: true };
let onStepChange = null;

export function initNavigation(data, { onStep }) {
  narrativePath = data.narrativePath;
  locations = data.locations;
  locationMap = new Map(locations.map(l => [l.id, l]));
  onStepChange = onStep;

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
    else if (e.key === 'Escape') {
      if (onStepChange) onStepChange(null); // signal to close panel
    }
  });

  // Go to first step
  goToStep(0);
}

export function goNext() {
  if (currentStep < narrativePath.length - 1) {
    goToStep(currentStep + 1);
  }
}

export function goPrev() {
  if (currentStep > 0) {
    goToStep(currentStep - 1);
  }
}

export function goToStep(index) {
  currentStep = index;
  const locationId = narrativePath[currentStep];
  const location = locationMap.get(locationId);

  if (!location) return;

  // Auto-enable book if hidden (directly update map visibility)
  if (!bookVisibility[location.book]) {
    bookVisibility[location.book] = true;
    setMapBookVisibility(location.book, true);
  }

  updateActiveStep(currentStep, narrativePath, locations);
  panToLocation(location);

  if (onStepChange) {
    onStepChange({
      step: currentStep,
      total: narrativePath.length,
      location,
    });
  }
}

export function jumpToLocation(locationId) {
  const index = narrativePath.indexOf(locationId);
  if (index !== -1) {
    goToStep(index);
  }
}

export function getCurrentStep() {
  return currentStep;
}

export function getTotalSteps() {
  return narrativePath.length;
}

export function getBookVisibility() {
  return { ...bookVisibility };
}

export function setBookVisibility(bookNum, visible) {
  bookVisibility[bookNum] = visible;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/navigation.js
git commit -m "feat: implement narrative navigation with keyboard shortcuts"
```

---

### Task 7: Implement UI controls (info panel, book selector, zoom)

**Files:**
- Create: `src/ui.js`

- [ ] **Step 1: Create ui.js**

```js
// src/ui.js
import { goNext, goPrev, jumpToLocation, getBookVisibility, setBookVisibility as setNavBookVisibility } from './navigation.js';
import { setBookVisibility as setMapBookVisibility, zoomIn, zoomOut, fitAll } from './map.js';

const BOOK_NAMES = {
  1: 'Book 1: The Three-Body Problem',
  2: 'Book 2: The Dark Forest',
  3: 'Book 3: Death\'s End',
};

export function initUI() {
  // Navigation buttons
  document.getElementById('prev-btn').addEventListener('click', goPrev);
  document.getElementById('next-btn').addEventListener('click', goNext);

  // Info panel close
  document.getElementById('info-close').addEventListener('click', closeInfoPanel);

  // Book selector
  document.querySelectorAll('.book-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const book = parseInt(btn.dataset.book);
      btn.classList.toggle('active');
      const visible = btn.classList.contains('active');
      setNavBookVisibility(book, visible);
      setMapBookVisibility(book, visible);
    });
  });

  document.getElementById('all-books-btn').addEventListener('click', () => {
    document.querySelectorAll('.book-toggle').forEach(btn => {
      btn.classList.add('active');
      const book = parseInt(btn.dataset.book);
      setNavBookVisibility(book, true);
      setMapBookVisibility(book, true);
    });
  });

  // Zoom controls
  document.getElementById('zoom-in-btn').addEventListener('click', zoomIn);
  document.getElementById('zoom-out-btn').addEventListener('click', zoomOut);
  document.getElementById('fit-all-btn').addEventListener('click', fitAll);
}

export function updateInfoPanel(stepData) {
  if (!stepData) {
    closeInfoPanel();
    return;
  }

  const { step, total, location } = stepData;
  const panel = document.getElementById('info-panel');
  const badge = document.getElementById('info-book-badge');
  const name = document.getElementById('info-name');
  const chapter = document.getElementById('info-chapter');
  const character = document.getElementById('info-character');
  const description = document.getElementById('info-description');
  const progress = document.getElementById('info-progress');

  // Update book class for border glow
  panel.classList.remove('hidden', 'book-1', 'book-2', 'book-3');
  panel.classList.add(`book-${location.book}`);

  // Badge
  badge.textContent = BOOK_NAMES[location.book];
  badge.className = `book-badge book-${location.book}`;

  // Content
  name.textContent = location.name;
  chapter.textContent = `Chapter: ${location.chapter}`;
  character.textContent = location.character;
  description.textContent = location.description;
  progress.textContent = `Step ${step + 1} of ${total}`;

  // Update nav button states
  document.getElementById('prev-btn').disabled = step === 0;
  document.getElementById('next-btn').disabled = step === total - 1;

  // Ensure book toggle is active
  const bookBtn = document.querySelector(`.book-toggle[data-book="${location.book}"]`);
  if (bookBtn && !bookBtn.classList.contains('active')) {
    bookBtn.classList.add('active');
    setNavBookVisibility(location.book, true);
    setMapBookVisibility(location.book, true);
  }
}

function closeInfoPanel() {
  document.getElementById('info-panel').classList.add('hidden');
}
```

- [ ] **Step 2: Commit**

```bash
git add src/ui.js
git commit -m "feat: implement UI controls for info panel, book selector, and zoom"
```

---

### Task 8: Wire everything together in main.js

**Files:**
- Create: `src/main.js`

- [ ] **Step 1: Create main.js**

```js
// src/main.js
import { initMap, renderLocations, renderWires } from './map.js';
import { initNavigation, jumpToLocation } from './navigation.js';
import { initUI, updateInfoPanel } from './ui.js';

async function init() {
  // Load data
  const response = await fetch('/locations.json');
  const data = await response.json();

  // Init map
  const svgEl = document.getElementById('map-svg');
  initMap(svgEl, {
    onLocationSelect: (locationId) => {
      jumpToLocation(locationId);
    },
  });

  // Render
  renderLocations(data.locations);
  renderWires(data.locations, data.narrativePath);

  // Init navigation
  initNavigation(data, {
    onStep: (stepData) => {
      updateInfoPanel(stepData);
    },
  });

  // Init UI
  initUI();
}

init();
```

- [ ] **Step 2: Verify the app runs**

```bash
npm run dev
```
Expected: Open browser to Vite URL. Should see:
- Dark background with starfield
- 21 location nodes with glowing icons
- Colored wires connecting them
- Info panel showing first location
- Book selector toggles in top-left
- Navigation buttons at bottom
- Zoom controls at bottom-right

- [ ] **Step 3: Commit**

```bash
git add src/main.js
git commit -m "feat: wire up main entry point, app is functional"
```

---

## Chunk 3: Polish & Full Data

### Task 9: Test and fix interactions

**Files:**
- Modify: `src/map.js`, `src/navigation.js`, `src/ui.js`, `src/styles.css` (as needed)

This is a manual testing and bug-fixing task. Run through all interactions:

- [ ] **Step 1: Test narrative navigation**

Click Next/Previous buttons. Verify:
- Camera pans smoothly to each location (preserves current zoom level)
- Info panel updates with correct data
- Progress indicator shows correct "Step X of Y"
- Wire animates on arrival (stroke-dashoffset drawing effect)
- Wires behind current position are solid, wires ahead are dashed
- Active location has a visible glowing pulse animation
- Previous disabled at step 0, Next disabled at last step
- Left/Right arrow keys work

- [ ] **Step 2: Test manual exploration**

- Drag to pan the map
- Scroll to zoom in/out
- Click a location directly — verify it jumps the narrative to that step
- Hover over a location — tooltip appears after 200ms
- Move away — tooltip disappears immediately

- [ ] **Step 3: Test book selector**

- Toggle off Book 1 — its locations and wires fade out
- Toggle off Book 2 — same
- Click "All Books" — everything reappears
- Navigate into a hidden book's territory — book auto-enables

- [ ] **Step 4: Test info panel**

- Close button works
- Escape key closes it
- Clicking a location while panel is open updates content in place
- Border glow changes color per book

- [ ] **Step 5: Test zoom controls and zoom-level behavior**

- +/- buttons zoom in/out
- "Fit All" shows entire map
- Zoom level persists during navigation
- At full zoom-out, verify starfield is visible with dots of varying brightness
- Verify book color coding is correct: Book 1 wires/nodes blue (#4a9eff), Book 2 green (#4aff9e), Book 3 red-amber (#ff6b4a)

- [ ] **Step 6: Fix any bugs found, commit**

```bash
git add -A
git commit -m "fix: resolve interaction bugs from manual testing"
```

---

### Task 10: Author full location dataset

**Files:**
- Modify: `data/locations.json`

Expand from 21 starter locations to the full dataset. Target: ~20-25 per book, ~65-75 total.

**Spatial region reference for coordinate placement:**

| Region | x range | y range | Used for |
|--------|---------|---------|----------|
| Earth & Solar System | 200-1200 | 800-2200 | Earth-based locations, near-Earth ships, space stations |
| Trisolaris | 2200-3000 | 1000-1800 | Trisolaran system, VR game world |
| Deep Space | 1500-3500 | 100-800 | Deterrence systems, deep space journeys |
| Extragalactic | 3200-3900 | 200-1200 | Pocket universe, 4D fragment, DX3906 |
| The "Dark Forest" | 1500-3000 | 2200-2900 | Singer's world, broadcast locations |

**Icon reference:** `planet`, `satellite-dish`, `city`, `spaceship`, `space-station`, `star`, `cosmic`, `military`, `forest`, `tower`, `default`

**Description guidelines:** Each description should be 2-4 sentences explaining what happens at that point in the story. Write for someone who has read the books and wants to relive the story, not for spoiler-free summaries.

- [ ] **Step 1: Add remaining Book 1 locations (~8-10 more)**

Add locations for: Ye Wenjie's university (city, Earth region), the Frontiers of Science group (city, Earth), Wang Miao's nanomaterial lab (city, Earth), the ETO meeting (forest, Earth), the countdown phenomenon (city, Earth), Shi Qiang's investigation (city, Earth), the Three-Body game additional levels (cosmic, Trisolaris region), the Panoramic Hall (military, Earth). Space them within the Earth cluster (x:200-1200, y:800-2200) with ~40-80px separation to avoid overlap.

- [ ] **Step 2: Add remaining Book 2 locations (~8-10 more)**

Add locations for: Zhang Beihai's military academy (military, Earth), the Natural Selection mutiny (spaceship, Deep Space), Ringier-Fitzroy probe encounter (spaceship, Deep Space), Luo Ji's assassination attempts (city, Earth), the Trisolaran probe arrival (spaceship, Earth/near-space), hibernation centers (space-station, Earth), the Staircase Program launch (spaceship, Deep Space), the snowblind standoff (military, Earth). Place Earth locations in Earth region, ships/space in Deep Space region.

- [ ] **Step 3: Add remaining Book 3 locations (~8-10 more)**

Add locations for: Cheng Xin's aerospace company (city, Earth), Wade's lightspeed drive research (military, Earth), Yun Tianming's fairy tales aboard Trisolaran fleet (spaceship, Trisolaris region), the gravitational wave antenna (tower, Deep Space), Planet Blue (planet, Extragalactic), the mini-universe museum (cosmic, Extragalactic), DX3906 (planet, Extragalactic), the death line warnings (cosmic, Dark Forest region), Australia resettlement (city, Earth).

- [ ] **Step 4: Update narrativePath to include all new locations in reading order**

Insert each new location into the narrative path at the correct position based on when it appears in the text. Do not just append — interleave with existing entries.

- [ ] **Step 5: Validate data integrity and verify app loads**

```bash
node -e "
const d = JSON.parse(require('fs').readFileSync('data/locations.json','utf8'));
const ids = new Set(d.locations.map(l => l.id));
const pathIds = new Set(d.narrativePath);
const orphans = d.locations.filter(l => !pathIds.has(l.id));
const missing = d.narrativePath.filter(id => !ids.has(id));
console.log(d.locations.length + ' locations, ' + d.narrativePath.length + ' path steps');
if (orphans.length) console.log('WARNING: locations not in path:', orphans.map(l => l.id));
if (missing.length) console.log('WARNING: path refs missing locations:', missing);
if (!orphans.length && !missing.length) console.log('All locations and path entries are consistent');
"
```

```bash
npm run dev
```
Verify: app loads, all locations render, full click-through works.

- [ ] **Step 6: Commit**

```bash
git add data/locations.json
git commit -m "feat: expand to full location dataset (~70 locations across 3 books)"
```

---

### Task 11: Final polish and build verification

**Files:**
- Possibly modify: `src/styles.css`, `src/map.js`

- [ ] **Step 1: Test full narrative click-through**

Click through all ~70 steps. Verify no broken paths, missing data, or visual glitches.

- [ ] **Step 2: Test zoom-out overview**

Click "Fit All" — verify all locations are visible, regions are spatially distinct, labels are readable at various zoom levels.

- [ ] **Step 3: Production build**

```bash
npm run build
npm run preview
```
Expected: Vite builds to `dist/`, preview server shows fully working app. Specifically verify:
- `locations.json` loads correctly (no 404 — the `publicDir: 'data'` config serves it at `/locations.json`)
- All locations render
- Navigation works
- Info panel opens and populates

- [ ] **Step 4: Commit final state**

```bash
git add -A
git commit -m "feat: complete Three-Body Problem interactive space map v1"
```
