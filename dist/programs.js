const routes = {
  dombay: {
    name: 'Домбай', photo: 'dombay', facts: '5–8 января 2027 · 4 дня · 55 000 ₽',
    url: 'https://vk.ru/@vne_raboty_travel-novogodnie-kanikuly-v-dombae-lyzhi',
    note: 'Встречаемся в аэропорту Минеральных Вод к 08:00. На обратный путь выбирайте рейсы после 18:00.',
    days: [
      ['Из Минеральных Вод в Домбай', 'Завтракаем по дороге, заселяемся в АССА и отправляемся в лес на квадроциклах. После инструктажа ты сам за рулём. Вечером подбираем лыжи или доску.'],
      ['Первый день на склоне', 'После завтрака идём к подъёмникам. Снаряжение уже подобрано. Катаемся с перерывом на обед, а вечером собираемся в бане.'],
      ['Ещё один день на снегу', 'Возвращаемся на трассы. После катания можно поплавать в отеле, а вечером вся компания собирается у огня в KATADZE.'],
      ['Тебердинский заповедник', 'Гуляем по лесным тропам и оставляем время на сувениры. Около 13:30 выезжаем обратно в Минеральные Воды.']
    ]
  },
  altai: {
    name: 'Алтай', photo: 'aktru', facts: '6 дней · Новый выезд по запросу',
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
    return;
  }
  const trip = routes[key];
  content.innerHTML = `<img class="detail-img" src="assets/${trip.photo}.webp" alt=""><div class="detail-body"><h2 id="trip-name">${trip.name}</h2><p class="facts">${trip.facts}</p><ol class="days">${trip.days.map(([title, text], i) => `<li><b>День ${i+1}. ${title}</b><p>${text}</p></li>`).join('')}</ol><p>${trip.note}</p><div class="actions"><a class="button dark" href="https://vk.me/vne_raboty_travel">Спросить о поездке</a><a class="line" href="${trip.url}">Полная программа в VK</a></div></div>`;
  modal.setAttribute('aria-labelledby', 'trip-name');
  if (key === 'altai') {
    const album = document.createElement('a');
    album.className = 'line';
    album.href = '#altai-story';
    album.textContent = 'Фото и видео с прошлой поездки';
    content.querySelector('.actions').prepend(album);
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
syncRoute();

const flight = document.querySelector('#altai-flight');
const toggle = document.querySelector('#flight-toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let wantsVideo = !motion.matches && !navigator.connection?.saveData;
let visible = false;
function playback() {
  if (!visible || !wantsVideo || document.hidden) { flight.pause(); return; }
  if (!flight.hasAttribute('src')) flight.src = flight.dataset.src;
  flight.play().catch(() => {});
}
function labelPlayback() {
  toggle.textContent = flight.paused ? 'Включить видео' : 'Пауза';
}
toggle.hidden = false;
toggle.addEventListener('click', () => { wantsVideo = flight.paused; playback(); });
flight.addEventListener('play', labelPlayback);
flight.addEventListener('pause', labelPlayback);
flight.addEventListener('error', () => { toggle.hidden = true; });
motion.addEventListener('change', () => { wantsVideo = !motion.matches; playback(); });
document.addEventListener('visibilitychange', playback);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }).observe(flight);
