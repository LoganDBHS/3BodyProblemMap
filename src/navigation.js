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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
    else if (e.key === 'Escape') {
      if (onStepChange) onStepChange(null);
    }
  });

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
