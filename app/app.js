'use strict';

/* =====================================================================
   1. Демонстрационные данные (все данные локальные, сеть не используется)
   ===================================================================== */

const TRIP = {
  title: 'Лиссабон и океан',
  dateLabel: '12–18 сентября',
  durationDays: 7,
  budgetTotal: 180000,
  route: ['Лиссабон', 'Кашкайш', 'Синтра', 'Эрисейра', 'Океан', 'Лиссабон'],
  startMonth: 8, // сентябрь (0-based)
  startDay: 12
};

const CATEGORIES = {
  flight:    { label: 'Перелёт',    color: 'var(--c-flight)' },
  stay:      { label: 'Проживание', color: 'var(--c-stay)' },
  transport: { label: 'Транспорт',  color: 'var(--c-transport)' },
  food:      { label: 'Питание',    color: 'var(--c-food)' },
  activity:  { label: 'Активности', color: 'var(--c-activity)' }
};

const PACE = {
  calm: {
    label: 'Спокойно',
    hint: 'Больше свободного времени: 2–3 события в день, пляжи, кафе и неспешные прогулки.'
  },
  full: {
    label: 'Насыщенно',
    hint: 'Плотное расписание: 4–5 событий в день, экскурсии, дегустации и вечерняя программа.'
  }
};

const DAYS = [
  {
    id: 'day-1', n: 1, dateLabel: '12 сентября', short: '12 сент',
    city: 'Лиссабон', title: 'Прибытие в Лиссабон',
    events: [
      { id: 'e101', time: '14:30', title: 'Прибытие в Лиссабон', place: 'Аэропорт Лиссабона', category: 'flight', cost: 52000, bookingId: 'b-flight', pace: ['calm', 'full'] },
      { id: 'e102', time: '16:30', title: 'Заселение в отель', place: 'Байша', category: 'stay', cost: 48000, bookingId: 'b-hotel', pace: ['calm', 'full'] },
      { id: 'e103', time: '18:30', title: 'Прогулка по Байше', place: 'Байша', category: 'activity', cost: 0, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e104', time: '21:00', title: 'Ужин в Алфаме', place: 'Алфама', category: 'food', cost: 3500, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-2', n: 2, dateLabel: '13 сентября', short: '13 сент',
    city: 'Лиссабон', title: 'Лиссабон: старый город',
    events: [
      { id: 'e201', time: '09:30', title: 'Трамвай 28', place: 'Грасса', category: 'transport', cost: 800, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e202', time: '11:00', title: 'Замок Сан-Жоржи', place: 'Алфама', category: 'activity', cost: 1200, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e203', time: '13:30', title: 'Пастéis de ната', place: 'Байша', category: 'food', cost: 900, bookingId: null, pace: ['full'] },
      { id: 'e204', time: '15:30', title: 'Смотровая Миродору', place: 'Алфама', category: 'activity', cost: 0, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e205', time: '19:30', title: 'Фадо-вечер', place: 'Алфама', category: 'activity', cost: 4500, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-3', n: 3, dateLabel: '14 сентября', short: '14 сент',
    city: 'Кашкайш', title: 'Кашкайш и мыс Рока',
    events: [
      { id: 'e301', time: '10:00', title: 'Пляж Гиншу', place: 'Кашкайш', category: 'activity', cost: 0, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e302', time: '13:00', title: 'Обед у океана', place: 'Кашкайш', category: 'food', cost: 2400, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e303', time: '15:30', title: 'Бока-ду-Инферно', place: 'Кашкайш', category: 'activity', cost: 700, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e304', time: '18:00', title: 'Дегустация вин', place: 'Коларес', category: 'activity', cost: 3800, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-4', n: 4, dateLabel: '15 сентября', short: '15 сент',
    city: 'Синтра', title: 'Синтра: дворцы и парки',
    events: [
      { id: 'e401', time: '08:45', title: 'Поезд в Синтру', place: 'Вокзал Ориенте', category: 'transport', cost: 6000, bookingId: 'b-train', pace: ['calm', 'full'] },
      { id: 'e402', time: '10:00', title: 'Экскурсия по Синтре', place: 'Синтра', category: 'activity', cost: 9000, bookingId: 'b-tour', pace: ['calm', 'full'] },
      { id: 'e403', time: '13:00', title: 'Обед в Синтре', place: 'Синтра', category: 'food', cost: 2100, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e404', time: '15:30', title: 'Кинта-да-Регалейра', place: 'Синтра', category: 'activity', cost: 1500, bookingId: null, pace: ['full'] },
      { id: 'e405', time: '19:00', title: 'Ужин с видом на долину', place: 'Синтра', category: 'food', cost: 4200, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-5', n: 5, dateLabel: '16 сентября', short: '16 сент',
    city: 'Эрисейра', title: 'Эрисейра: сёрф и океан',
    events: [
      { id: 'e501', time: '08:00', title: 'Утренний сёрф', place: 'Эрисейра', category: 'activity', cost: 3500, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e502', time: '12:30', title: 'Обед с видом на океан', place: 'Эрисейра', category: 'food', cost: 2200, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e503', time: '15:00', title: 'Рыбацкий посёлок', place: 'Эрисейра', category: 'activity', cost: 0, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e504', time: '17:30', title: 'Сапбординг', place: 'Эрисейра', category: 'activity', cost: 3000, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-6', n: 6, dateLabel: '17 сентября', short: '17 сент',
    city: 'Океан', title: 'Свободный день',
    events: [
      { id: 'e601', time: '11:00', title: 'Пляж Коста-Капарика', place: 'Коста-Капарика', category: 'activity', cost: 0, bookingId: null, pace: ['full'] },
      { id: 'e602', time: '14:00', title: 'Обед в кабачке у океана', place: 'Каркавелуш', category: 'food', cost: 2500, bookingId: null, pace: ['full'] },
      { id: 'e603', time: '17:00', title: 'Прогулка по скалам', place: 'Гуиншу', category: 'activity', cost: 1000, bookingId: null, pace: ['full'] },
      { id: 'e604', time: '20:30', title: 'Ужин у атлантического побережья', place: 'Каркавелуш', category: 'food', cost: 2800, bookingId: null, pace: ['full'] }
    ]
  },
  {
    id: 'day-7', n: 7, dateLabel: '18 сентября', short: '18 сент',
    city: 'Лиссабон', title: 'Возвращение домой',
    events: [
      { id: 'e701', time: '08:00', title: 'Трансфер в аэропорт', place: 'Лиссабон', category: 'transport', cost: 2500, bookingId: null, pace: ['calm', 'full'] },
      { id: 'e702', time: '10:40', title: 'Вылет из LIS', place: 'Аэропорт Лиссабона', category: 'flight', cost: 0, bookingId: 'b-flight', pace: ['calm', 'full'] },
      { id: 'e703', time: '13:00', title: 'Обед в аэропорту', place: 'Лиссабон', category: 'food', cost: 1500, bookingId: null, pace: ['full'] },
      { id: 'e704', time: '17:30', title: 'Трансфер домой', place: 'Аэропорт', category: 'transport', cost: 2000, bookingId: null, pace: ['full'] }
    ]
  }
];

const BOOKINGS = [
  { id: 'b-flight', icon: 'i-plane',  title: 'Перелёт',            date: '12 сент, 14:30', cost: 52000, status: 'confirmed' },
  { id: 'b-hotel',  icon: 'i-bed',    title: 'Отель в Лиссабоне',  date: '12–18 сент',     cost: 48000, status: 'confirmed' },
  { id: 'b-train',  icon: 'i-train',  title: 'Поезд в Синтру',     date: '15 сент, 08:45', cost: 6000,  status: 'pending' },
  { id: 'b-tour',   icon: 'i-ticket', title: 'Экскурсия в Синтру', date: '15 сент, 10:00', cost: 9000,  status: 'pending' }
];

const CHECK_CATEGORIES = [
  { key: 'documents', label: 'Документы' },
  { key: 'money',     label: 'Деньги' },
  { key: 'things',    label: 'Вещи' },
  { key: 'health',    label: 'Здоровье' }
];

const CHECKLIST = [
  { id: 'c1', cat: 'documents', title: 'Проверить загранпаспорт', done: false },
  { id: 'c2', cat: 'documents', title: 'Оформить страховку',      done: false },
  { id: 'c3', cat: 'money',     title: 'Обменять валюту',         done: false },
  { id: 'c4', cat: 'money',     title: 'Уведомить банк о поездке', done: false },
  { id: 'c5', cat: 'things',    title: 'Собрать чемодан',         done: false },
  { id: 'c6', cat: 'things',    title: 'Скачать офлайн-карты',    done: false },
  { id: 'c7', cat: 'health',    title: 'Собрать аптечку',         done: false },
  { id: 'c8', cat: 'health',    title: 'Взять лекарства',         done: false }
];

/* =====================================================================
   2. Утилиты
   ===================================================================== */

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

const fmtMoney = n => n.toLocaleString('ru-RU') + ' ₽';

function plural(n, forms) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

/* =====================================================================
   3. Состояние и хранилище
   ===================================================================== */

const STORAGE_KEY = 'marshrut.planner.v2';

function defaultState() {
  return {
    pace: 'calm',
    selectedDayId: DAYS[0].id,
    bookings: BOOKINGS.reduce((acc, b) => { acc[b.id] = b.status; return acc; }, {}),
    checklist: CHECKLIST.reduce((acc, i) => { acc[i.id] = i.done; return acc; }, {})
  };
}

const state = defaultState();

let demoState = 'normal'; // normal | loading | error | empty | success
let retryTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || saved.version !== 2) return;
    if (saved.pace && PACE[saved.pace]) state.pace = saved.pace;
    if (saved.selectedDayId && DAYS.some(d => d.id === saved.selectedDayId)) {
      state.selectedDayId = saved.selectedDayId;
    }
    if (saved.bookings) Object.assign(state.bookings, saved.bookings);
    if (saved.checklist) Object.assign(state.checklist, saved.checklist);
  } catch (err) {
    /* приватный режим или запрет хранилища — работаем с дефолтами */
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 2,
      pace: state.pace,
      selectedDayId: state.selectedDayId,
      bookings: state.bookings,
      checklist: state.checklist
    }));
  } catch (err) { /* тихо игнорируем */ }
}

/* =====================================================================
   4. Вычисления
   ===================================================================== */

const selectedDay = () => DAYS.find(d => d.id === state.selectedDayId) || DAYS[0];
const eventsOf = day => day.events.filter(e => e.pace.includes(state.pace));
const dayCost = day => eventsOf(day).reduce((sum, e) => sum + e.cost, 0);
const plannedTotal = () => DAYS.reduce((sum, d) => sum + dayCost(d), 0);

function budgetByCategory() {
  const totals = {};
  Object.keys(CATEGORIES).forEach(k => { totals[k] = 0; });
  DAYS.forEach(day => eventsOf(day).forEach(e => {
    if (totals[e.category] !== undefined) totals[e.category] += e.cost;
  }));
  return Object.keys(CATEGORIES).map(key => ({
    key,
    label: CATEGORIES[key].label,
    color: CATEGORIES[key].color,
    cost: totals[key]
  }));
}

function tripStart() {
  const now = new Date();
  let start = new Date(now.getFullYear(), TRIP.startMonth, TRIP.startDay);
  if (start.getTime() <= now.getTime()) {
    start = new Date(now.getFullYear() + 1, TRIP.startMonth, TRIP.startDay);
  }
  return start;
}

function currentDayIndex() {
  const start = tripStart();
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + TRIP.durationDays - 1);
  if (now < start) return 0;
  if (now > end) return DAYS.length - 1;
  return Math.min(DAYS.length - 1, Math.round((now - start) / 86400000));
}

/* =====================================================================
   5. Рендер
   ===================================================================== */

function renderHeroRoute() {
  $('#hero-route').innerHTML = TRIP.route
    .map(name => `<li>${escapeHTML(name)}</li>`)
    .join('');
}

function renderChips() {
  $('#day-chips').innerHTML = DAYS.map(day => `
    <li>
      <button type="button" class="day-chip" data-day="${day.id}"
              aria-current="${day.id === state.selectedDayId}">
        <span class="day-chip__n">День ${day.n}</span>
        <span class="day-chip__d">${escapeHTML(day.short)}</span>
      </button>
    </li>`).join('');
}

function syncChips() {
  $$('.day-chip').forEach(btn => {
    btn.setAttribute('aria-current', String(btn.dataset.day === state.selectedDayId));
  });
}

function renderPace() {
  $$('.segmented__btn').forEach(btn => {
    const active = btn.dataset.pace === state.pace;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const day = selectedDay();
  const events = eventsOf(day);
  const forecast = plannedTotal();

  $('#pace-hint').textContent = PACE[state.pace].hint;
  $('#stat-events').textContent = String(events.length);
  $('#stat-events-label').textContent = plural(events.length, ['событие в дне', 'события в дне', 'событий в дне']);
  $('#stat-day-cost').textContent = events.length ? fmtMoney(dayCost(day)) : '—';
  $('#stat-forecast').textContent = fmtMoney(forecast);
}

function renderSchedule() {
  renderToday();
  const day = selectedDay();
  const events = eventsOf(day);

  $('#route-sub').textContent = `День ${day.n} · ${day.dateLabel} · ${day.city} — ${day.title}`;

  if (!events.length) {
    $('#schedule').innerHTML = `
      <li class="empty">
        <svg class="icon" aria-hidden="true"><use href="#i-sun"/></svg>
        <p class="empty__title">На этот день событий нет</p>
        <p class="empty__hint">В темпе «Спокойно» день оставлен свободным. Переключитесь на «Насыщенно», чтобы увидеть идеи.</p>
      </li>`;
    return;
  }

  $('#schedule').innerHTML = events.map(e => {
    const booking = e.bookingId ? BOOKINGS.find(b => b.id === e.bookingId) : null;
    const status = booking ? state.bookings[booking.id] : 'planned';
    const statusLabel = status === 'confirmed' ? 'Подтверждено'
      : status === 'pending' ? 'Ожидает подтверждения'
      : 'Запланировано';
    const statusTone = status === 'confirmed' ? 'is-ok'
      : status === 'pending' ? 'is-wait'
      : 'is-plan';
    const cost = e.cost > 0 ? fmtMoney(e.cost)
      : (e.bookingId ? 'включено' : 'бесплатно');
    const muted = e.cost > 0 ? '' : ' is-muted';
    const cat = CATEGORIES[e.category];

    return `
      <li class="event">
        <time class="event__time" datetime="${e.time}">${e.time}</time>
        <div class="event__body">
          <h3 class="event__title">${escapeHTML(e.title)}</h3>
          <p class="event__meta">${escapeHTML(e.place)} · ${escapeHTML(cat.label)}</p>
        </div>
        <div class="event__side">
          <span class="event__cost${muted}">${cost}</span>
          <span class="badge-status ${statusTone}">${statusLabel}</span>
        </div>
      </li>`;
  }).join('');
}

function renderToday() {
  const host = $('#today');
  if (!host) return;

  const day = selectedDay();
  const events = eventsOf(day);

  $('#today-title').textContent = day.title;
  $('#today-day').textContent = `День ${day.n} · ${day.short}`;

  const eventBox = $('#today-event');
  if (!events.length) {
    eventBox.innerHTML = `
      <div class="today__event today__event--empty">
        <p class="today__event-title">Свободный день</p>
        <p class="today__meta">В этом темпе событий нет — можно отдохнуть.</p>
      </div>`;
  } else {
    const e = events[0];
    const booking = e.bookingId ? BOOKINGS.find(b => b.id === e.bookingId) : null;
    const status = booking ? state.bookings[booking.id] : 'planned';
    const statusLabel = status === 'confirmed' ? 'Подтверждено'
      : status === 'pending' ? 'Ожидает подтверждения'
      : 'Запланировано';
    const statusTone = status === 'confirmed' ? 'is-ok'
      : status === 'pending' ? 'is-wait'
      : 'is-plan';
    const cost = e.cost > 0 ? fmtMoney(e.cost)
      : (e.bookingId ? 'включено' : 'бесплатно');
    const cat = CATEGORIES[e.category];

    eventBox.innerHTML = `
      <article class="today__event">
        <div class="today__event-top">
          <time class="today__time" datetime="${e.time}">${e.time}</time>
          <span class="badge-status ${statusTone}">${statusLabel}</span>
        </div>
        <h3 class="today__event-title">${escapeHTML(e.title)}</h3>
        <p class="today__meta"><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>${escapeHTML(e.place)} · ${escapeHTML(cat.label)}</p>
        <p class="today__cost">${cost}</p>
      </article>`;
  }

  const taskBox = $('#today-task');
  const next = CHECKLIST.find(i => !state.checklist[i.id]);
  if (!next) {
    taskBox.innerHTML = `
      <div class="today__done">
        <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>
        <span>Все задачи выполнены</span>
      </div>`;
  } else {
    taskBox.innerHTML = `
      <p class="today__task-label">Следующая задача</p>
      <label class="check check--today">
        <input type="checkbox" data-check="${next.id}" ${state.checklist[next.id] ? 'checked' : ''}>
        <span class="check__box" aria-hidden="true"><svg class="icon"><use href="#i-check"/></svg></span>
        <span class="check__text">${escapeHTML(next.title)}</span>
      </label>`;
  }
}

function renderBudget() {
  const total = TRIP.budgetTotal;
  const planned = plannedTotal();
  const rest = Math.max(0, total - planned);
  const pct = Math.min(100, Math.round((planned / total) * 100));
  const C = 2 * Math.PI * 52;

  $('#budget-total').textContent = `Общий бюджет · ${fmtMoney(total)}`;
  $('#budget-rest').textContent = fmtMoney(rest);
  $('#donut-percent').textContent = pct + '%';
  $('#donut-caption').textContent = fmtMoney(planned);
  $('#donut-desc').textContent = `Освоено ${pct} процентов бюджета: ${fmtMoney(planned)} из ${fmtMoney(total)}`;
  $('#donut-value').style.strokeDashoffset = String(C * (1 - pct / 100));

  $('#budget-legend').innerHTML = budgetByCategory().map(cat => {
    const share = planned > 0 ? Math.round((cat.cost / planned) * 100) : 0;
    return `
      <li class="legend-row">
        <span class="legend-row__dot" style="--dot:${cat.color}"></span>
        <span class="legend-row__label">${escapeHTML(cat.label)}</span>
        <span class="legend-row__sum">${fmtMoney(cat.cost)}</span>
        <span class="legend-row__share">${share}%</span>
      </li>`;
  }).join('');
}

function renderBookings() {
  const confirmed = BOOKINGS.filter(b => state.bookings[b.id] === 'confirmed').length;
  $('#bookings-sub').textContent = `${confirmed} из ${BOOKINGS.length} подтверждено`;

  $('#bookings-list').innerHTML = BOOKINGS.map(b => {
    const status = state.bookings[b.id];
    const ok = status === 'confirmed';
    return `
      <li>
        <article class="booking">
          <div class="booking__head">
            <span class="booking__icon"><svg class="icon" aria-hidden="true"><use href="#${b.icon}"/></svg></span>
            <h3 class="booking__title">${escapeHTML(b.title)}</h3>
          </div>
          <p class="booking__date"><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg>${escapeHTML(b.date)}</p>
          <p class="booking__cost">${fmtMoney(b.cost)}</p>
          <p><span class="badge-status ${ok ? 'is-ok' : 'is-wait'}">${ok ? 'Подтверждено' : 'Ожидает подтверждения'}</span></p>
          <button type="button" class="btn btn--block ${ok ? 'btn--done' : 'btn--primary'}"
                  data-confirm="${b.id}" ${ok ? 'disabled aria-disabled="true"' : ''}>
            ${ok
              ? '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>Подтверждено'
              : 'Подтвердить'}
          </button>
        </article>
      </li>`;
  }).join('');
}

function updateChecklistProgress() {
  const total = CHECKLIST.length;
  const done = CHECKLIST.filter(i => state.checklist[i.id]).length;
  const pct = Math.round((done / total) * 100);

  $('#checklist-sub').textContent = `Выполнено ${done} из ${total}`;
  $('#checklist-pct').textContent = pct + '%';
  $('#checklist-pct').setAttribute('data-full', String(pct === 100));
  $('#checklist-bar').style.width = pct + '%';
  const bar = $('#checklist-progress');
  bar.setAttribute('aria-valuenow', String(done));
  bar.setAttribute('aria-valuemax', String(total));

  CHECK_CATEGORIES.forEach(cat => {
    const items = CHECKLIST.filter(i => i.cat === cat.key);
    const catDone = items.filter(i => state.checklist[i.id]).length;
    const counter = $(`#grp-${cat.key} .check-group__count`);
    if (counter) counter.textContent = `${catDone}/${items.length}`;
  });
}

function renderChecklist() {
  updateChecklistProgress();

  $('#checklist-groups').innerHTML = CHECK_CATEGORIES.map(cat => {
    const items = CHECKLIST.filter(i => i.cat === cat.key);
    const catDone = items.filter(i => state.checklist[i.id]).length;
    return `
      <section class="check-group" aria-labelledby="grp-${cat.key}">
        <h3 class="check-group__title" id="grp-${cat.key}">
          ${escapeHTML(cat.label)}
          <span class="check-group__count">${catDone}/${items.length}</span>
        </h3>
        <ul>
          ${items.map(i => `
            <li>
              <label class="check">
                <input type="checkbox" data-check="${i.id}" ${state.checklist[i.id] ? 'checked' : ''}>
                <span class="check__box" aria-hidden="true"><svg class="icon"><use href="#i-check"/></svg></span>
                <span class="check__text">${escapeHTML(i.title)}</span>
              </label>
            </li>`).join('')}
        </ul>
      </section>`;
  }).join('');
}

/* =====================================================================
   6. Обратный отсчёт и уведомления
   ===================================================================== */

const CD_FORMS = {
  days: ['день', 'дня', 'дней'],
  hours: ['час', 'часа', 'часов'],
  minutes: ['минута', 'минуты', 'минут'],
  seconds: ['секунда', 'секунды', 'секунд']
};

function renderCountdown() {
  const diff = tripStart().getTime() - Date.now();
  const sec = Math.max(0, Math.floor(diff / 1000));
  const values = {
    days: Math.floor(sec / 86400),
    hours: Math.floor(sec / 3600) % 24,
    minutes: Math.floor(sec / 60) % 60,
    seconds: sec % 60
  };
  Object.keys(values).forEach(key => {
    const n = values[key];
    $(`[data-cd="${key}"]`).textContent = String(n).padStart(2, '0');
    $(`[data-cd-label="${key}"]`).textContent = plural(n, CD_FORMS[key]);
  });
}

function showToast(title, text) {
  const region = $('#toast-region');
  region.innerHTML = `
    <div class="toast">
      <span class="toast__icon"><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg></span>
      <div class="toast__body">
        <p class="toast__title">${escapeHTML(title)}</p>
        ${text ? `<p class="toast__text">${escapeHTML(text)}</p>` : ''}
      </div>
      <button type="button" class="toast__close" aria-label="Закрыть уведомление">
        <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
      </button>
    </div>`;

  const toast = $('.toast', region);
  const close = () => {
    if (!toast.isConnected) return;
    toast.classList.add('is-leaving');
    setTimeout(() => { if (toast.isConnected) toast.remove(); }, 220);
  };
  $('.toast__close', toast).addEventListener('click', close);
  setTimeout(close, 3800);
}

/* =====================================================================
   7. Обработчики
   ===================================================================== */

function setDemoState(next){
  if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }

  demoState = next;
  const wrap = $('#main .wrap');
  const overlay = $('#state-overlay');

  $$('#state-overlay .state-view').forEach(v => v.hidden = true);

  if (next === 'normal'){
    overlay.hidden = true;
    overlay.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-visible');
    wrap.hidden = false;
    renderAll();
    return;
  }

  wrap.hidden = true;
  overlay.hidden = false;
  overlay.setAttribute('aria-hidden', 'false');
  overlay.classList.add('is-visible');

  const view = $(`#view-${next}`);
  if (view) view.hidden = false;

  if (next === 'success'){
    retryTimer = setTimeout(() => setDemoState('normal'), 1500);
  }
}

function selectDay(id) {
  if (!DAYS.some(d => d.id === id)) return;
  state.selectedDayId = id;
  saveState();
  syncChips();
  renderPace();
  renderSchedule();
}

document.addEventListener('click', ev => {
  const navLink = ev.target.closest('.mobile-nav a');
  if (navLink) {
    $$('.mobile-nav a').forEach(a => a.removeAttribute('aria-current'));
    navLink.setAttribute('aria-current', 'true');
  }

  const paceBtn = ev.target.closest('[data-pace]');
  if (paceBtn) {
    state.pace = paceBtn.dataset.pace;
    saveState();
    renderPace();
    renderSchedule();
    renderBudget();
    return;
  }

  const chip = ev.target.closest('[data-day]');
  if (chip) { selectDay(chip.dataset.day); return; }

  const confirmBtn = ev.target.closest('[data-confirm]');
  if (confirmBtn) {
    const booking = BOOKINGS.find(b => b.id === confirmBtn.dataset.confirm);
    if (!booking) return;
    state.bookings[booking.id] = 'confirmed';
    saveState();
    renderBookings();
    renderSchedule();
    showToast('Бронирование подтверждено', `${booking.title} · ${booking.date}`);
    return;
  }

  if (ev.target.closest('#reset-data')) {
    const ok = window.confirm('Сбросить демо-данные? Отметки чек-листа и статусы бронирований вернутся в исходное состояние.');
    if (!ok) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* нет хранилища */ }
    Object.assign(state, defaultState());
    renderAll();
    showToast('Демо-данные сброшены', 'Все отметки и статусы вернулись в исходное состояние');
  }

  // ---------- Панель демо-состояний ----------
  if (ev.target.closest('#demo-toggle')) {
    const toggle = $('#demo-toggle');
    const body = $('#demo-body');
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
    document.body.classList.toggle('demo-open', !expanded);
    return;
  }

  const demoBtn = ev.target.closest('[data-demo]');
  if (demoBtn) {
    const target = demoBtn.dataset.demo;
    $$('[data-demo]').forEach(b => b.removeAttribute('data-active'));
    if (target !== 'normal') demoBtn.setAttribute('data-active', '');
    setDemoState(target);
    const toggle = $('#demo-toggle');
    const body = $('#demo-body');
    toggle.setAttribute('aria-expanded', 'false');
    body.hidden = true;
    document.body.classList.remove('demo-open');
    return;
  }

  if (ev.target.closest('#demo-retry')) {
    setDemoState('loading');
    retryTimer = setTimeout(() => {
      setDemoState('success');
      retryTimer = setTimeout(() => setDemoState('normal'), 1000);
    }, 1500);
    return;
  }
});

document.addEventListener('change', ev => {
  const input = ev.target.closest('[data-check]');
  if (!input) return;
  state.checklist[input.dataset.check] = input.checked;
  saveState();
  $$(`[data-check="${input.dataset.check}"]`).forEach(box => {
    if (box !== input) box.checked = input.checked;
  });
  updateChecklistProgress();
  const fromToday = !!input.closest('.today');
  renderToday();
  if (fromToday) {
    const again = $('#today-task [data-check]');
    if (again) again.focus();
  }
});

/* =====================================================================
   8. Запуск
   ===================================================================== */

function renderAll() {
  renderHeroRoute();
  renderChips();
  syncChips();
  renderPace();
  renderSchedule();
  renderBudget();
  renderBookings();
  renderChecklist();
}

function init() {
  loadState();
  renderAll();
  renderCountdown();
  setInterval(renderCountdown, 1000);
}

init();
