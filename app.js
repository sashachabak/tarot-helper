const $ = (id) => document.getElementById(id);
const byId = new Map(CARDS.map((card) => [card.id, card]));
const COURT = { 11: 'Паж', 12: 'Рыцарь', 13: 'Королева', 14: 'Король' };

function tile(card) {
  const number = Number(card.id.slice(1));
  const major = card.id[0] === 'm';
  const court = !major && COURT[number];
  const label = major ? card.name.replace(' ', '<br>') : court || (number === 1 ? 'Туз' : number);
  // «Справедливость» — самое длинное слово, ему нужен шрифт поменьше
  const size = court ? ' name' : card.id === 'm11' ? ' long' : '';
  return `<button type="button" class="tile${size}" data-id="${card.id}" aria-label="${card.name}">
    <img src="img/thumb/${card.id}.webp" alt="" draggable="false"><span>${label}</span></button>`;
}

function suit(key, className) {
  const cards = CARDS.filter((card) => card.id[0] === key);
  return `<section class="${className} ${key}"><h2>${SUITS[key]}</h2>${cards.map(tile).join('')}</section>`;
}

$('home').innerHTML = suit('m', 'majors')
  + `<div class="minors">${['w', 'c', 's', 'p'].map((key) => suit(key, 'row')).join('')}</div>`;

function show(id) {
  const card = byId.get(id);
  if (card) {
    $('pic').src = `img/full/${id}.webp`;
    for (const field of ['name', 'love', 'money', 'work', 'term']) $(field).textContent = card[field];
    $('card').className = id[0];
  }
  $('home').hidden = Boolean(card);
  $('card').hidden = !card;
}

// Экран меняется сразу по нажатию, а адрес нужен только для жеста «назад» и перезагрузки.
function go(id) {
  show(id);
  location.hash = id;
}

$('home').addEventListener('click', (event) => {
  const button = event.target.closest('.tile');
  if (button) go(button.dataset.id);
});
$('back').addEventListener('click', () => go(''));

const route = () => show(location.hash.slice(1));
addEventListener('hashchange', route);
route();

// Большие картинки загружаются заранее, чтобы карта открывалась без ожидания.
const preloaded = [];
addEventListener('load', () => {
  for (const { id } of CARDS) {
    const image = new Image();
    image.src = `img/full/${id}.webp`;
    preloaded.push(image);
  }
});

// Экран не гаснет во время эфира. Система снимает блокировку при сворачивании, поэтому просим её снова.
async function keepAwake() {
  if (document.visibilityState !== 'visible') return;
  try { await navigator.wakeLock?.request('screen'); } catch { /* режим энергосбережения */ }
}
document.addEventListener('visibilitychange', keepAwake);
document.addEventListener('click', keepAwake, { once: true });
keepAwake();

navigator.serviceWorker?.register('sw.js').catch(() => { /* без офлайна приложение тоже работает */ });
