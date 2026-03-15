// src/main.js
import { initMap, renderLocations, renderWires } from './map.js';
import { initNavigation, jumpToLocation } from './navigation.js';
import { initUI, updateInfoPanel } from './ui.js';

async function init() {
  const response = await fetch('/locations.json');
  const data = await response.json();

  const svgEl = document.getElementById('map-svg');
  initMap(svgEl, {
    onLocationSelect: (locationId) => {
      jumpToLocation(locationId);
    },
  });

  renderLocations(data.locations);
  renderWires(data.locations, data.narrativePath);

  initNavigation(data, {
    onStep: (stepData) => {
      updateInfoPanel(stepData);
    },
  });

  initUI();
}

init();
