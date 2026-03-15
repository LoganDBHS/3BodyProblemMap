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
    const rect = createSVGElement('rect');
    rect.setAttribute('x', '-3');
    rect.setAttribute('y', '-8');
    rect.setAttribute('width', '6');
    rect.setAttribute('height', '16');
    rect.setAttribute('rx', '2');
    rect.setAttribute('fill', 'currentColor');
    g.appendChild(rect);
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
