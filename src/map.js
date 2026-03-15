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

  // Layers (order matters: starfield -> wires -> nodes)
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
        showTooltip(d);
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
      // Don't set stroke-dasharray here — let CSS handle inactive dashed style (6 4)
      // We only set it to full length in updateActiveStep for the drawing animation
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

  // Update wires: active = solid (behind current), inactive = dashed (ahead)
  wireElements
    .classed('active', d => d.index < stepIndex)
    .classed('inactive', d => d.index >= stepIndex)
    .classed('animating', false)
    .each(function (d) {
      if (d.index < stepIndex) {
        // Active wires: clear dasharray so they render solid
        this.removeAttribute('stroke-dasharray');
        this.removeAttribute('stroke-dashoffset');
      } else {
        // Inactive wires: let CSS handle dashed style (6 4)
        this.removeAttribute('stroke-dasharray');
        this.removeAttribute('stroke-dashoffset');
      }
    });

  // Animate the wire leading to the active step
  if (stepIndex > 0) {
    const targetWire = wireElements.filter(d => d.index === stepIndex - 1);
    targetWire.each(function () {
      const el = this;
      const length = el.getTotalLength();
      el.setAttribute('stroke-dasharray', `${length}`);
      el.setAttribute('stroke-dashoffset', `${length}`);
      void el.offsetWidth;
      el.classList.add('animating');
    });
  }
}

export function panToLocation(location, duration = 800) {
  const svgEl = svg.node();
  const { width, height } = svgEl.getBoundingClientRect();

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

  const transform = d3.zoomTransform(svg.node());
  const screenX = d.x * transform.k + transform.x;
  const screenY = d.y * transform.k + transform.y;

  tooltip.style.left = `${screenX}px`;
  tooltip.style.top = `${screenY - 24}px`;
}

function hideTooltip() {
  const tooltip = document.getElementById('tooltip');
  tooltip.classList.add('hidden');
}
