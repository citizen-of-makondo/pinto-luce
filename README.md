# Pinto Luce — одностраничный сайт

- **Меню**: правь `data/menu.json` — категории, названия/описания (hu/en), цены в HUF. Сайт подхватит без пересборки.
- **Часы работы**: правь `data/hours.json` (формат `"mon": [["16:00","22:00"]]`; пустой массив = выходной).
- **Фото**: сейчас в галерее SVG-иллюстрации; замени содержимое `<li class="tile">` в `index.html` на `<img loading="lazy" width="" height="">`.
- **Тексты**: все строки (hu/en) — в объекте `STRINGS` в начале `js/app.js`.
- **Демо-режим**: `const DEMO = true` в `js/app.js` → поставь `false` перед передачей клиенту (уберёт бейдж «Előnézet»).
- **Аналитика**: раскомментируй сниппет Cloudflare Web Analytics в `<head>` `index.html` и вставь токен (cookieless, баннер не нужен). События CTA уже развешаны через `data-track`.
- **Деплой**: перетащи папку целиком на [Cloudflare Pages](https://pages.cloudflare.com) или [Netlify Drop](https://app.netlify.com/drop) — билд-шага нет.
- **Домен**: в `index.html` замени `https://pintoluce.hu/` в `<link rel="canonical">` на реальный домен после покупки.
