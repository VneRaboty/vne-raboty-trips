const routes = {
  altai: {
    name: 'Алтай', photo: 'altai-trip/4680', facts: '6 дней · Новый выезд по запросу',
    url: 'https://vk.ru/@vne_raboty_travel-shest-dnei-na-altae',
    note: 'Даты ближайшего выезда уточняйте у организаторов. Пешие участки зависят от погоды и темпа группы.',
    days: [
      ['Первые тропы над Катунью', 'Поднимаемся на Чёртов палец, едем на Патмос и к Ороктойскому мосту.'],
      ['Серпантин Чуйского тракта', 'Пересекаем Семинский перевал и Чике-Таман. Останавливаемся там, где встречаются Чуя и Катунь, и едем в Акташ.'],
      ['Гейзерное озеро и Марс', 'Утром смотрим на бирюзовые круги в озере. За ними начинаются лунные пейзажи, красные склоны Марса и степь у Кош-Агача.'],
      ['Перевал Кату-Ярык', 'Смотрим на серпантин сверху, спускаемся в долину и переправляемся на лодке по пути к водопаду Куркуре.'],
      ['Тропа к леднику', 'Идём через камни и ручьи долины Актру к виду на ледник Северо-Чуйского хребта.'],
      ['Камышлинский водопад', 'Возвращаемся через Чике-Таман. У моста «Царская охота» выходим на лесную тропу к водопаду.']
    ]
  }
};
const modal = document.querySelector('#program');
const content = document.querySelector('#program-content');
function syncRoute() {
  const key = location.hash.slice(1);
  if (!Object.hasOwn(routes, key)) {
    if (modal.open) modal.close();
    const album = document.getElementById(key);
    if (album?.matches('details.altai-album')) album.open = true;
    return;
  }
  const trip = routes[key];
  const contact = '<a class="button bright" href="https://vk.me/vne_raboty_travel">Узнать даты Алтая в VK</a>';
  content.innerHTML = `<img class="detail-img" src="assets/${trip.photo}.webp" alt=""><div class="detail-body"><h2 id="trip-name">${trip.name}</h2><p class="facts">${trip.facts}</p><div class="actions">${contact}</div><ol class="days">${trip.days.map(([title, text], i) => `<li><b>День ${i+1}. ${title}</b><p>${text}</p></li>`).join('')}</ol><p>${trip.note}</p><div class="actions">${contact}<a class="line" href="${trip.url}">Полная программа в VK</a></div></div>`;
  modal.setAttribute('aria-labelledby', 'trip-name');
  if (key === 'altai') {
    const album = document.createElement('a');
    album.className = 'line';
    album.href = '#altai-story';
    album.textContent = 'Фото и видео с прошлой поездки';
    content.querySelector('.actions:last-child').append(album);
  }
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function closeTrip() {
  modal.close();
  history.replaceState(null, '', '#routes');
}
modal.querySelector('.close').addEventListener('click', closeTrip);
modal.addEventListener('cancel', event => { event.preventDefault(); closeTrip(); });
modal.addEventListener('click', event => {
  const r = modal.getBoundingClientRect();
  if (event.target === modal && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) closeTrip();
});
window.addEventListener('hashchange', syncRoute);
document.querySelector('#photos').addEventListener('click', event => {
  const link = event.target.closest('a.cover');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    const album = document.getElementById(link.hash.slice(1));
    if (album?.matches('details.altai-album')) album.open = true;
  }
});
syncRoute();

const viewer = document.querySelector('#viewer');
const picture = viewer.querySelector('img');
const caption = viewer.querySelector('#photo-caption');
const counter = viewer.querySelector('#photo-status');
let frames = [];
let current = 0;
let opener;

function showPhoto(index) {
  current = (index + frames.length) % frames.length;
  const frame = frames[current];
  picture.src = frame.href;
  picture.alt = frame.querySelector('img').alt;
  caption.textContent = picture.alt;
  counter.textContent = `Фото ${current + 1} из ${frames.length}`;
}
document.addEventListener('click', event => {
  const link = event.target.closest('.altai-photos a');
  if (!link || !viewer.showModal || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  opener = link;
  frames = [...link.closest('article').querySelectorAll('.altai-photos a')];
  showPhoto(frames.indexOf(link));
  viewer.showModal();
});
viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
viewer.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => showPhoto(current + Number(button.dataset.step))));
viewer.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
});
viewer.addEventListener('close', () => opener?.focus({preventScroll:true}));

const motion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('video[data-src]').forEach(flight => {
  const toggle = document.querySelector(`button[aria-controls="${flight.id}"]`);
  const allowAutoplay = () => !motion.matches && !navigator.connection?.saveData;
  let wantsVideo = allowAutoplay();
  let visible = false;
  function playback() {
    if (!visible || !wantsVideo || document.hidden) { flight.pause(); return; }
    if (!flight.hasAttribute('src')) flight.src = flight.dataset.src;
    flight.play().catch(labelPlayback);
  }
  function labelPlayback() {
    toggle.textContent = flight.paused ? 'Включить видео' : 'Пауза';
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => { wantsVideo = flight.paused; playback(); });
  flight.addEventListener('play', labelPlayback);
  flight.addEventListener('pause', labelPlayback);
  flight.addEventListener('error', () => { toggle.hidden = true; });
  motion.addEventListener('change', () => { wantsVideo = allowAutoplay(); playback(); });
  document.addEventListener('visibilitychange', playback);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }).observe(flight);
});
