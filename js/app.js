/* Pinto Luce — one-page site
 * DEMO: kapcsold false-ra átadás előtt (eltünteti az Előnézet-jelvényt). */
const DEMO = true;

const LANGS = ['hu', 'en'];
const STRINGS = {
  hu: {
    'skip': 'Ugrás az étlaphoz',
    'nav.menu': 'Étlap',
    'nav.gallery': 'Galéria',
    'nav.hours': 'Nyitvatartás',
    'nav.contact': 'Kapcsolat',
    'hero.tagline': 'Olasz konyha, mediterrán fény — Buda szívében, a Lövőház utcában.',
    'hero.sub': 'Kézzel készült tészták, nápolyi ihletésű pizzák és olasz borok, pár lépésre a Millenáristól.',
    'cta.directions': 'Útvonalterv',
    'cta.call': 'Hívás: (06 1) 786 6646',
    'cta.wolt': 'Rendelés Wolton',
    'hero.rating': '4,7 a Google-ön, 90+ vélemény alapján',
    'about.title': 'Egy kis ékszerdoboz Budán',
    'about.body': 'A Pinto Luce 2025 végén nyitott a Lövőház utcában, hogy a jól ismert olasz fogásokat új fénybe állítsa. Lassan főtt raguk, kézzel formázott gnocchi, San Marzano paradicsom és aromás olasz borok — nyáron a teraszon, télen a meleg fényű belső térben. Női vezetésű konyhánk mindent házilag készít.',
    'about.cite': '— Google-vélemény',
    'menu.title': 'Étlap',
    'menu.sub': 'Minden házilag, minden nap frissen.',
    'gallery.title': 'Hangulat',
    'gallery.sub': 'Tészta, fény, terasz. Így néz ki nálunk egy este.',
    'gallery.note': 'A fotók hamarosan érkeznek. Addig is gyertek el, és nézzétek meg élőben.',
    'hours.title': 'Nyitvatartás',
    'hours.caption': 'Heti nyitvatartás',
    'hours.hint': 'Konyhánk zárásig vár. Nagyobb társaságnak érdemes telefonon asztalt foglalni.',
    'map.title': 'Térkép',
    'map.load': 'Térkép megnyitása',
    'map.note': 'A Millenáris parktól 2 percre, a Széll Kálmán tértől 5 percre gyalog.',
    'contact.title': 'Kapcsolat',
    'contact.addr': 'Cím',
    'contact.phone': 'Telefon',
    'contact.social': 'Kövess minket',
    'contact.delivery': 'Házhozszállítás',
    'footer.fine': 'Készült szeretettel Budán.',
    'status.open': 'Most nyitva · zárás {t}-kor',
    'status.closed': 'Zárva · nyitás {d} {t}-kor',
    'status.today': 'ma',
    'badge.popular': 'Kedvenc',
    'badge.veg': 'Vega',
    'badge.gf': 'Gluténmentes',
    'badge.spicy': 'Csípős',
    'days': ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek', 'Szombat', 'Vasárnap'],
    'daysShort': ['hétfőn', 'kedden', 'szerdán', 'csütörtökön', 'pénteken', 'szombaton', 'vasárnap'],
    'map.aria': 'Interaktív térkép betöltése'
  },
  en: {
    'skip': 'Skip to menu',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.hours': 'Opening hours',
    'nav.contact': 'Contact',
    'hero.tagline': 'Italian kitchen, Mediterranean light — in the heart of Buda, on Lövőház street.',
    'hero.sub': 'Handmade pastas, Naples-inspired pizzas and Italian wines, steps from Millenáris park.',
    'cta.directions': 'Get directions',
    'cta.call': 'Call: +36 1 786 6646',
    'cta.wolt': 'Order on Wolt',
    'hero.rating': '4.7 on Google from 90+ reviews',
    'about.title': 'A little jewel box in Buda',
    'about.body': 'Pinto Luce opened in late 2025 on Lövőház street to show familiar Italian dishes in a new light. Slow-cooked ragus, hand-shaped gnocchi, San Marzano tomatoes and aromatic Italian wines — on the terrace in summer, in the warm-lit dining room in winter. Our women-led kitchen makes everything in house.',
    'about.cite': '— Google review',
    'menu.title': 'Menu',
    'menu.sub': 'Everything homemade, fresh every day.',
    'gallery.title': 'The mood',
    'gallery.sub': 'Pasta, light, terrace. What an evening looks like here.',
    'gallery.note': 'Photos are coming soon. Until then, come see it in person.',
    'hours.title': 'Opening hours',
    'hours.caption': 'Weekly opening hours',
    'hours.hint': 'The kitchen serves until closing. For larger groups, call ahead to book a table.',
    'map.title': 'Map',
    'map.load': 'Open the map',
    'map.note': '2 minutes from Millenáris park, 5 minutes on foot from Széll Kálmán square.',
    'contact.title': 'Contact',
    'contact.addr': 'Address',
    'contact.phone': 'Phone',
    'contact.social': 'Follow us',
    'contact.delivery': 'Delivery',
    'footer.fine': 'Made with love in Buda.',
    'status.open': 'Open now · closes at {t}',
    'status.closed': 'Closed · opens {d} at {t}',
    'status.today': 'today',
    'badge.popular': 'Favourite',
    'badge.veg': 'Veggie',
    'badge.gf': 'Gluten-free',
    'badge.spicy': 'Spicy',
    'days': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    'daysShort': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    'map.aria': 'Load interactive map'
  }
};

const state = { lang: 'hu', menu: null, hours: null, activeCat: null };

const t = (key) => STRINGS[state.lang][key] ?? STRINGS.hu[key] ?? key;
const $ = (sel) => document.querySelector(sel);

/* ---------- Analytics (cookieless) ----------
 * Az eseményeket az umami/Plausible-kompatibilis window.umami.track kapja,
 * ha be van kötve; nélküle csak konzolra megy (DEMO). Nincs cookie, nincs
 * személyes adat. */
function track(eventName) {
  if (window.umami && typeof window.umami.track === 'function') {
    window.umami.track(eventName);
  }
  if (DEMO) console.debug('[analytics]', eventName);
}

function bindTracking() {
  document.querySelectorAll('[data-track]').forEach((el) => {
    el.addEventListener('click', () => track(el.dataset.track));
  });
}

/* ---------- i18n ---------- */
function applyLang() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  const toggle = $('#langToggle');
  toggle.textContent = state.lang === 'hu' ? 'EN' : 'HU';
  toggle.setAttribute('aria-label', state.lang === 'hu' ? 'Switch to English' : 'Váltás magyarra');
  $('#mapLoadBtn')?.setAttribute('aria-label', t('map.aria'));
  renderMenu();
  renderHours();
  renderStatus();
}

/* ---------- Étlap ---------- */
function renderMenu() {
  if (!state.menu) return;
  const tabs = $('#menuTabs');
  const panel = $('#menuPanel');
  const cats = state.menu.categories;
  if (!state.activeCat || !cats.some((c) => c.id === state.activeCat)) {
    state.activeCat = cats[0].id;
  }

  tabs.innerHTML = '';
  cats.forEach((cat) => {
    const btn = document.createElement('button');
    btn.className = 'menu-tab';
    btn.role = 'tab';
    btn.id = `tab-${cat.id}`;
    btn.setAttribute('aria-selected', String(cat.id === state.activeCat));
    btn.setAttribute('aria-controls', 'menuPanel');
    btn.textContent = cat.name[state.lang] ?? cat.name.hu;
    btn.addEventListener('click', () => {
      state.activeCat = cat.id;
      track(`menu_cat_${cat.id}`);
      renderMenu();
    });
    tabs.appendChild(btn);
  });

  const active = cats.find((c) => c.id === state.activeCat);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', `tab-${active.id}`);
  panel.innerHTML = '';
  active.items.forEach((item) => {
    const art = document.createElement('article');
    art.className = 'menu-item';

    const h = document.createElement('h3');
    h.textContent = item.name[state.lang] ?? item.name.hu;
    (item.tags || []).forEach((tag) => {
      const b = document.createElement('span');
      b.className = `badge badge-${tag}`;
      b.textContent = t(`badge.${tag}`);
      h.appendChild(b);
    });

    const leader = document.createElement('span');
    leader.className = 'leader';
    leader.setAttribute('aria-hidden', 'true');

    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = `${item.price.toLocaleString('hu-HU')} ${state.menu.currency}`;

    const row = document.createElement('div');
    row.className = 'menu-row';
    row.append(h, leader, price);
    art.append(row);
    const descText = item.desc?.[state.lang] ?? item.desc?.hu;
    if (descText) {
      const d = document.createElement('p');
      d.className = 'desc';
      d.textContent = descText;
      art.appendChild(d);
    }
    panel.appendChild(art);
  });

  $('#menuNote').textContent = state.menu.note[state.lang] ?? state.menu.note.hu;
}

/* ---------- Nyitvatartás ---------- */
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

function budapestNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Budapest',
    weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const dayIdx = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday'));
  return { dayIdx, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

function renderHours() {
  if (!state.hours) return;
  const { dayIdx } = budapestNow();
  const table = $('#hoursTable');
  table.querySelectorAll('tr').forEach((tr) => tr.remove());
  DAY_KEYS.forEach((key, i) => {
    const tr = document.createElement('tr');
    if (i === dayIdx) tr.className = 'today';
    const spans = state.hours.week[key] || [];
    const label = spans.length
      ? spans.map((s) => `${s[0]}–${s[1]}`).join(', ')
      : '—';
    const tdDay = document.createElement('td');
    tdDay.textContent = t('days')[i] + (i === dayIdx ? ` · ${t('status.today')}` : '');
    const tdTime = document.createElement('td');
    tdTime.textContent = label;
    tr.append(tdDay, tdTime);
    table.appendChild(tr);
  });
}

function renderStatus() {
  if (!state.hours) return;
  const { dayIdx, minutes } = budapestNow();
  const el = $('#openStatus');
  const dot = $('#statusDot');

  const todaySpans = state.hours.week[DAY_KEYS[dayIdx]] || [];
  const openSpan = todaySpans.find((s) => minutes >= toMin(s[0]) && minutes < toMin(s[1]));

  if (openSpan) {
    el.textContent = t('status.open').replace('{t}', openSpan[1]);
    dot.classList.remove('closed');
    return;
  }
  // következő nyitás keresése (ma későbbi sáv, vagy következő napok)
  for (let offset = 0; offset < 8; offset++) {
    const idx = (dayIdx + offset) % 7;
    const spans = (state.hours.week[DAY_KEYS[idx]] || []).filter(
      (s) => offset > 0 || toMin(s[0]) > minutes
    );
    if (spans.length) {
      const dayWord = offset === 0 ? t('status.today') : t('daysShort')[idx];
      el.textContent = t('status.closed').replace('{d}', dayWord).replace('{t}', spans[0][0]);
      dot.classList.add('closed');
      return;
    }
  }
  el.textContent = t('status.closed').replace('{d}', '').replace('{t}', '—');
  dot.classList.add('closed');
}

/* ---------- Térkép (click-to-load) ---------- */
function initMap() {
  $('#mapLoadBtn').addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://maps.google.com/maps?q=Pinto%20Luce%2C%20L%C3%B6v%C5%91h%C3%A1z%20u.%2026%2C%201024%20Budapest&z=16&output=embed';
    iframe.title = state.lang === 'hu' ? 'Pinto Luce a Google Térképen' : 'Pinto Luce on Google Maps';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    $('#mapShell').replaceChildren(iframe);
  }, { once: true });
}

/* ---------- Init ---------- */
async function loadData() {
  const [menuRes, hoursRes] = await Promise.all([
    fetch('data/menu.json'),
    fetch('data/hours.json')
  ]);
  if (!menuRes.ok || !hoursRes.ok) {
    throw new Error(`Data fetch failed: menu ${menuRes.status}, hours ${hoursRes.status}`);
  }
  state.menu = await menuRes.json();
  state.hours = await hoursRes.json();
}

document.addEventListener('DOMContentLoaded', async () => {
  $('#year').textContent = new Date().getFullYear();
  if (DEMO) {
    const badge = $('#demoBadge');
    badge.hidden = false;
  }
  $('#langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'hu' ? 'en' : 'hu';
    track(`lang_${state.lang}`);
    applyLang();
  });
  initMap();
  bindTracking();

  try {
    await loadData();
  } catch (err) {
    console.error(err);
    const panel = $('#menuPanel');
    panel.textContent = state.lang === 'hu'
      ? 'Az étlap most nem tölthető be — hívj minket bátran: (06 1) 786 6646.'
      : 'The menu could not be loaded — feel free to call us: +36 1 786 6646.';
  }
  applyLang();
});
