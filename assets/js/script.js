const { CATS, ELEMENTS } = window.PeriodicTableData;
const { markup: atomModelMarkup, mount: mountAtomModel } = window.AtomModel;

const dom = {
  table: document.getElementById('table'),
  legend: document.getElementById('legend'),
  overlay: document.getElementById('overlay'),
  search: document.getElementById('search'),
  reset: document.getElementById('reset')
};

const state = {
  category: null,
  query: '',
  currentElement: null,
  lastFocus: null,
  closing: false,
  atomCleanup: null
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementTiles = [...dom.table.querySelectorAll('.element')];

function initializeTable() {
  bindElementTiles();
  renderCategoryFilters();
  bindSearchControls();
  bindDetailEvents();
}

function bindElementTiles() {
  elementTiles.forEach(tile => {
    const atomicNumber = Number(tile.dataset.z);
    tile.addEventListener('click', () => openElement(atomicNumber, tile));
    tile.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openElement(atomicNumber, tile);
    });
  });
}

function renderCategoryFilters() {
  Object.entries(CATS).forEach(([key, category]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.cat = key;
    button.style.setProperty('--c', category.color);
    button.innerHTML = `<i></i>${category.label}`;
    button.addEventListener('click', () => {
      state.category = state.category === key ? null : key;
      applyFilters();
    });
    dom.legend.appendChild(button);
  });
}

function bindSearchControls() {
  dom.search.addEventListener('input', event => {
    state.query = event.target.value;
    applyFilters();
  });
  dom.reset.addEventListener('click', resetFilters);
}

function applyFilters() {
  const query = state.query.trim().toLowerCase();
  elementTiles.forEach(tile => {
    const element = ELEMENTS[Number(tile.dataset.z) - 1];
    const matchesCategory = !state.category || element.cat === state.category;
    const symbol = element.sym.toLowerCase();
    const matchesQuery = !query || element.name.toLowerCase().includes(query) ||
      symbol === query || symbol.startsWith(query) || String(element.z) === query;
    tile.classList.toggle('dim', !(matchesCategory && matchesQuery));
  });
  
  dom.legend.querySelectorAll('button').forEach(button => {
    button.classList.toggle('active', button.dataset.cat === state.category);
  });
}

function resetFilters() {
  state.category = null;
  state.query = '';
  dom.search.value = '';
  applyFilters();
}

function fact(label, value, wide = false) {
  return `<div class="fact${wide ? ' wide' : ''}"><dt>${label}</dt><dd>${value}</dd></div>`;
}

function renderElementCard(element) {
  const neutrons = Math.round(Number(element.mass)) - element.z;
  return `
    <div class="card" style="--c:${CATS[element.cat].color}">
      <button class="close" aria-label="Close">✕</button>
      <div>
        <div class="big">
          <div class="num">${element.z}</div>
          <div class="sym">${element.sym}</div>
          <div class="name">${element.name}</div>
          <div class="mass">${element.mass} u</div>
          <span class="badge">${CATS[element.cat].label}</span>
        </div>
        <div class="atom">
          ${atomModelMarkup(element)}
          <div class="atom-legend" aria-label="Model key">
            <span><i class="key-proton"></i>Protons</span>
            <span><i class="key-neutron"></i>Neutrons</span>
            <span><i class="key-electron"></i>Electrons</span>
          </div>
        </div>
      </div>
      <div>
        <dl class="facts">
          ${fact('Atomic Number', element.z)}
          ${fact('Atomic Mass', `${element.mass} u`)}
          ${fact('Group', element.group)}
          ${fact('Period', element.period)}
          ${fact('Block', `${element.block}-block`)}
          ${fact('State at 20 °C', element.phase)}
          ${fact('Protons / Electrons', element.z)}
          ${fact('Neutrons (approx.)', neutrons)}
          ${fact('Electron Configuration', element.config, true)}
          ${fact('Electrons per Shell', element.shells.join(', '), true)}
          ${fact('Category', CATS[element.cat].label, true)}
          <br class="fact-separator"/>
          ${fact('Description', element.description, true)}
          ${fact('Discovered by', element.discoveredBy, true)}
          ${fact('Year Discovered', element.discoveryYear, true)}
        </dl>
        <div class="nav-row">
          <button class="nav prev" aria-label="Previous element">‹</button>
          <button class="nav next" aria-label="Next element">›</button>
        </div>
      </div>
    </div>`;
}

function openElement(atomicNumber, trigger) {
  stopAtomModel();
  const element = ELEMENTS[atomicNumber - 1];
  const firstOpen = !dom.overlay.classList.contains('open');
  state.currentElement = atomicNumber;
  if (trigger) state.lastFocus = trigger;

  dom.overlay.innerHTML = renderElementCard(element);
  dom.overlay.classList.add('open');

  const card = dom.overlay.querySelector('.card');
  state.atomCleanup = mountAtomModel(card, element, prefersReducedMotion);
  bindElementCard(card);
  card.querySelector('.close').focus({ preventScroll: true });

  if (firstOpen && !prefersReducedMotion && state.lastFocus) {
    dom.overlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
    flyCard(card, state.lastFocus, false).onfinish = event => event.target.cancel();
  }
}

function bindElementCard(card) {
  card.querySelector('.close').addEventListener('click', closeElement);
  card.querySelector('.prev').addEventListener('click', () => stepElement(-1));
  card.querySelector('.next').addEventListener('click', () => stepElement(1));
}

function stepElement(direction) {
  if (state.closing) return;
  const next = (state.currentElement - 1 + direction + ELEMENTS.length) % ELEMENTS.length + 1;
  openElement(next);
}

function stopAtomModel() {
  if (!state.atomCleanup) return;
  state.atomCleanup();
  state.atomCleanup = null;
}

function closeElement() {
  if (state.closing || !dom.overlay.classList.contains('open')) return;
  const card = dom.overlay.querySelector('.card');
  const finishClosing = () => {
    stopAtomModel();
    dom.overlay.getAnimations().forEach(animation => animation.cancel());
    dom.overlay.classList.remove('open');
    dom.overlay.innerHTML = '';
    state.currentElement = null;
    state.closing = false;
    if (state.lastFocus) state.lastFocus.focus({ preventScroll: true });
  };

  if (prefersReducedMotion || !card || !state.lastFocus) return finishClosing();
  state.closing = true;
  const tile = dom.table.querySelector(`[data-z="${state.currentElement}"]`) || state.lastFocus;
  dom.overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' });
  flyCard(card, tile, true).onfinish = finishClosing;
}

function flyCard(card, tile, closing) {
  const tileRect = tile.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const dx = tileRect.left + tileRect.width / 2 - (cardRect.left + cardRect.width / 2);
  const dy = tileRect.top + tileRect.height / 2 - (cardRect.top + cardRect.height / 2);
  const scale = Math.max(tileRect.width / cardRect.width, tileRect.height / cardRect.height);
  const atTile = {
    transform: `perspective(1400px) translate(${dx}px, ${dy}px) scale(${scale}) rotateY(0deg)`,
    opacity: .2
  };

  const atHome = { transform: 'perspective(1400px) translate(0px, 0px) scale(1) rotateY(360deg)', opacity: 1 };
  return card.animate(closing ? [atHome, atTile] : [atTile, atHome], {
    duration: 700,
    easing: 'cubic-bezier(.3,.7,.2,1)',
    fill: 'forwards'
  });
}

function bindDetailEvents() {
  dom.overlay.addEventListener('click', event => {
    if (event.target === dom.overlay) closeElement();
  });

  document.addEventListener('keydown', event => {
    if (!dom.overlay.classList.contains('open') || state.closing) return;
    if (event.key === 'Escape') closeElement();
    else if (event.key === 'ArrowRight') stepElement(1);
    else if (event.key === 'ArrowLeft') stepElement(-1);
  });
}

initializeTable();
