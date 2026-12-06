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
    album.textContent = 'История и фото прошлой поездки';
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
  const link = event.target.closest('.altai-photos a, .author-shot');
  if (!link || !viewer.showModal || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  opener = link;
  frames = link.matches('.author-shot')
    ? [...link.closest('#about').querySelectorAll('.author-shot')]
    : [...link.closest('article').querySelectorAll('.altai-photos a')];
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
// Add a local MP4 path to an article's data-film when that trip's footage arrives.
const stories = {
  kamchatka: {
    stops: ['Дорога','Восхождение','Кратеры','Эссо','Сплав'],
    photos: ['0095','0462','1427','1868','1678'],
    group: ['9969','0411','1141','0746','1163','0630']
  },
  altai: {
    stops: ['Катунь','Чуйский тракт','Марс','Кату-Ярык','Актру','Водопад'],
    photos: ['3061','3523','4444','3603','4653','3909_2'],
    group: ['0662','0668','3136','3301','3909_2','4653','4936']
  },
  arkhyz: {
    stops: ['Квадроциклы','Рассвет','Верхом'],
    photos: ['8819','9334','9496'],
    group: ['8819','6067','8666','8683','9102','9108']
  },
  dagestan: {
    stops: ['Маяк','Язык тролля','Сулак','Теснины'],
    photos: ['4429','5285','4351','4688'],
    group: ['4385','4389','4780','5334','5524','8785']
  }
};
function swipe(element, step) {
  let start;
  element.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  element.addEventListener('touchcancel', () => { start = null; });
  element.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)*1.5) step(dx < 0 ? 1 : -1);
  }, {passive:true});
}
swipe(picture, delta => showPhoto(current + delta));
for (const [key, story] of Object.entries(stories)) {
  const article = document.getElementById(key + '-story');
  const reader = article.querySelector('.chapter-reader');
  const diary = article.querySelector('.diary');
  const links = [...article.querySelectorAll('.altai-photos a')];
  const photo = id => links.find(link => link.href.endsWith('/' + id + '.webp'));
  const chapters = key === 'altai' ? routes.altai.days : [...diary.querySelectorAll('h4')].map(h => [
    h.textContent.replace(/^\d+ день\. /,''),
    key === 'arkhyz' ? [...h.parentElement.querySelectorAll('p:not(.meta)')].map(p => p.textContent).join('\n\n') : h.nextElementSibling.textContent
  ]);
  reader.innerHTML = '<div class="chapter-tabs" role="group" aria-label="Выбрать эпизод"></div><div class="chapter-page"><figure><img loading="lazy" alt=""><figcaption>Из альбома поездки</figcaption></figure><div class="chapter-copy"><small aria-live="polite"></small><h4></h4><p></p></div></div><div class="chapter-controls"><button type="button" aria-label="Предыдущий эпизод">← Назад</button><button type="button" aria-label="Следующий эпизод">Дальше →</button></div>';
  const tabs = reader.querySelector('.chapter-tabs');
  const [prev,next] = reader.querySelectorAll('.chapter-controls button');
  let active = 0;
  function select(index) {
    active = (index + chapters.length) % chapters.length;
    [...tabs.children].forEach((btn,i) => btn.setAttribute('aria-pressed', String(i === active)));
    const image = reader.querySelector('img');
    const source = photo(story.photos[active]);
    image.src = source.href;
    image.alt = source.querySelector('img').alt;
    reader.querySelector('small').textContent = (key === 'dagestan' ? 'Остановка ' : 'День ') + (active + 1) + ' из ' + chapters.length;
    reader.querySelector('h4').textContent = chapters[active][0];
    reader.querySelector('.chapter-copy p').textContent = chapters[active][1];
  }
  story.stops.forEach((label,i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.addEventListener('click', () => select(i));
    tabs.append(btn);
  });
  prev.onclick = () => select(active - 1);
  next.onclick = () => select(active + 1);
  swipe(reader.querySelector('.chapter-page'), delta => select(active + delta));
  const read = article.querySelector('.film-read');
  read.setAttribute('aria-controls',reader.id);
  function reveal() {
    if (reader.hidden) select(0);
    reader.hidden = false;
    read.setAttribute('aria-expanded','true');
  }
  read.href = '#' + reader.id;
  read.setAttribute('aria-expanded','false');
  read.addEventListener('click', reveal);
  const deepLink = () => {
    if (location.hash === '#' + reader.id && reader.hidden) {
      reveal();
      reader.scrollIntoView();
    }
  };
  window.addEventListener('hashchange', deepLink);
  deepLink();
  const group = article.querySelector('[data-group]');
  group.hidden = false;
  group.onclick = () => {
    opener = group;
    frames = story.group.map(photo);
    showPhoto(0);
    viewer.showModal();
  };
  if (article.dataset.film) {
    const cover = article.querySelector('.film-cover');
    const video = document.createElement('video');
    Object.assign(video, {id:key+'-film', className:'film-poster', muted:true, loop:true, playsInline:true, preload:'none', poster:cover.querySelector('img').src});
    video.dataset.src = article.dataset.film;
    video.setAttribute('aria-hidden','true');
    video.addEventListener('error', () => { video.hidden = true; });
    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'film-toggle';
    pause.setAttribute('aria-controls',video.id);
    pause.textContent = 'Включить видео';
    cover.querySelector('img').after(video);
    cover.append(pause);
  }
}
const films = new Map();
let preferredFilm = null;
function syncFilms() {
  const visible = [...films].filter(([, state]) => state.ratio > 0 && state.wantsVideo);
  const lead = visible.find(([film]) => film === preferredFilm) ||
    visible.sort((a,b) => b[1].ratio - a[1].ratio)[0];
  films.forEach((state, film) => {
    if (document.hidden || film !== lead?.[0]) { film.pause(); return; }
    if (!film.hasAttribute('src')) film.src = film.dataset.src;
    if (film.paused) film.play().catch(state.labelPlayback);
  });
}
const filmObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    films.get(entry.target).ratio = entry.intersectionRatio;
    if (!entry.isIntersecting && preferredFilm === entry.target) preferredFilm = null;
  }
  syncFilms();
}, {threshold:[0,.25,.5,.75,1]});
document.addEventListener('visibilitychange', syncFilms);
document.querySelectorAll('video[data-src]').forEach(flight => {
  const toggle = document.querySelector(`button[aria-controls="${flight.id}"]`);
  const allowAutoplay = () => !motion.matches && !navigator.connection?.saveData;
  const state = {ratio:0, wantsVideo:allowAutoplay(), labelPlayback};
  films.set(flight,state);
  function labelPlayback() {
    if (toggle) toggle.textContent = flight.paused ? 'Включить видео' : 'Пауза';
  }
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => { state.wantsVideo = flight.paused; preferredFilm = flight; syncFilms(); });
    flight.addEventListener('play', labelPlayback);
    flight.addEventListener('pause', labelPlayback);
  }
  flight.addEventListener('error', () => { state.wantsVideo = false; if (toggle) toggle.hidden = true; syncFilms(); });
  motion.addEventListener('change', () => { state.wantsVideo = allowAutoplay(); syncFilms(); });
  filmObserver.observe(flight);
});
