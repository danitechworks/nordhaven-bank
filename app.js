const preferenceKey = 'nordhaven-language';
let language = 'en';
try {
  const savedLanguage = localStorage.getItem(preferenceKey);
  if (savedLanguage === 'en' || savedLanguage === 'sv') language = savedLanguage;
} catch {
  // The switcher remains available when storage is disabled.
}

const bindings = [];
const gallery = [];
const dialog = document.querySelector('#lightbox');
const dialogImage = document.querySelector('#lightbox-image');
const dialogCaption = document.querySelector('#lightbox-caption');
let imageIndex = 0;
let opener;

function translate(value) {
  return Array.isArray(value) ? value[language === 'sv' ? 1 : 0] : value;
}

function bind(element, value, attribute) {
  bindings.push(() => {
    if (attribute) element.setAttribute(attribute, translate(value));
    else element.textContent = translate(value);
  });
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) bind(node, value);
  return node;
}

function showImage(index) {
  imageIndex = (index + gallery.length) % gallery.length;
  const name = gallery[imageIndex];
  dialogImage.src = 'media/' + name + '.webp';
  dialogCaption.textContent = translate(pictures[name]) + ' (' + (imageIndex + 1) + '/' + gallery.length + ')';
}

function addGallery(container, names, eager = false) {
  for (const name of names) {
    const figure = element('figure');
    const button = element('button', null, 'figure-button');
    const image = element('img');
    const index = gallery.push(name) - 1;
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    bindings.push(() => button.setAttribute('aria-label', translate(copy.enlarge) + ' — ' + translate(pictures[name])));
    image.alt = '';
    image.src = 'media/' + name + '.webp';
    image.decoding = 'async';
    image.loading = eager ? 'eager' : 'lazy';
    if (eager) {
      image.width = 1590;
      image.height = 893;
      image.fetchPriority = 'high';
    }
    button.append(image);
    button.addEventListener('click', () => {
      opener = button;
      showImage(index);
      dialog.showModal();
    });
    figure.append(button, element('figcaption', pictures[name]));
    container.append(figure);
  }
}

function addFacts(container, rows, cards = false) {
  for (const [label, value, classification] of rows) {
    const item = element('div', null, cards ? 'metric' : '');
    const detail = element('dd');
    detail.append(element('strong', value));
    if (classification) {
      item.classList.add(classification);
      detail.append(element('small', copy[classification]));
    }
    item.append(element('dt', label), detail);
    container.append(item);
  }
}

document.querySelectorAll('[data-text]').forEach(node => bind(node, copy[node.dataset.text]));
document.querySelectorAll('[data-label]').forEach(node => bind(node, copy[node.dataset.label], 'aria-label'));

addGallery(document.querySelector('[data-gallery="hero"]'), ['dashboard'], true);
for (const [title, description, images] of features) {
  const card = element('article', null, 'card');
  const thumbnails = element('div', null, 'card-gallery');
  addGallery(thumbnails, images);
  card.append(element('h3', title), element('p', description), thumbnails);
  document.querySelector('#feature-groups').append(card);
}

for (const [file, poster, title, caption] of recordings) {
  const card = element('article', null, 'card');
  const video = element('video');
  video.controls = true;
  video.preload = 'none';
  video.playsInline = true;
  video.poster = 'media/' + poster + '.webp';
  video.src = 'media/' + file + '.mp4';
  bind(video, title, 'aria-label');
  const fallback = element('a', copy.fallback);
  fallback.href = video.src;
  video.append(fallback);
  card.append(element('h3', title), element('p', caption), video);
  document.querySelector('#videos').append(card);
}

const diagram = document.querySelector('#diagram');
layers.forEach(([name, description], index) => {
  if (index >= 2) {
    const relation = index === 4 ? copy.reads : copy.uses;
    const columns = index === 2 ? ['flow', 'flow'] : ['flow shared'];
    for (const position of columns) diagram.append(element('p', relation, position));
  }
  const position = index >= 2 ? 'node shared' : 'node';
  const node = element('div', null, position);
  node.append(element('h3', name), element('p', description));
  diagram.append(node);
});
for (const [title, description] of concepts) {
  const item = element('div');
  item.append(element('h3', title), element('p', description));
  document.querySelector('#concepts').append(item);
}

addGallery(document.querySelector('[data-gallery="scanner"]'), [
  'suspicious-activity-results', 'scanner-console', 'console-app', 'scanner-report'
]);
addFacts(document.querySelector('#cloud'), cloudFacts);

for (const [label, score] of auditScores) {
  const card = element('div', null, 'score');
  const number = element('strong', String(score));
  number.setAttribute('aria-label', score + '/100');
  card.append(number, element('span', label));
  document.querySelector('#scores').append(card);
}

addFacts(document.querySelector('#metrics'), auditMetrics, true);
addGallery(document.querySelector('[data-gallery="lighthouse"]'), ['lighthouse-desktop', 'lighthouse-desktop-metrics']);
addFacts(document.querySelector('#monitoring'), azureMetrics, true);
addGallery(document.querySelector('[data-gallery="azure"]'), ['azure-monitoring-overview']);

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]').content = translate(copy.hero);
  bindings.forEach(update => update());
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  if (dialog.open) showImage(imageIndex);
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    language = button.dataset.lang;
    applyLanguage();
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Language still changes for the current page.
    }
  });
});

document.querySelector('#previous').addEventListener('click', () => showImage(imageIndex - 1));
document.querySelector('#next').addEventListener('click', () => showImage(imageIndex + 1));
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => opener?.focus());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(imageIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});

applyLanguage();

