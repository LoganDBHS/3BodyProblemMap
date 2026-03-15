// src/ui.js
import { goNext, goPrev, jumpToLocation, getBookVisibility, setBookVisibility as setNavBookVisibility } from './navigation.js';
import { setBookVisibility as setMapBookVisibility, zoomIn, zoomOut, fitAll } from './map.js';

const BOOK_NAMES = {
  1: 'Book 1: The Three-Body Problem',
  2: 'Book 2: The Dark Forest',
  3: 'Book 3: Death\'s End',
};

export function initUI() {
  document.getElementById('prev-btn').addEventListener('click', goPrev);
  document.getElementById('next-btn').addEventListener('click', goNext);

  document.getElementById('info-close').addEventListener('click', closeInfoPanel);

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

  panel.classList.remove('hidden', 'book-1', 'book-2', 'book-3');
  panel.classList.add(`book-${location.book}`);

  badge.textContent = BOOK_NAMES[location.book];
  badge.className = `book-badge book-${location.book}`;

  name.textContent = location.name;
  chapter.textContent = `Chapter: ${location.chapter}`;
  character.textContent = location.character;
  description.textContent = location.description;
  progress.textContent = `Step ${step + 1} of ${total}`;

  document.getElementById('prev-btn').disabled = step === 0;
  document.getElementById('next-btn').disabled = step === total - 1;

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
