import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { pages } from './content.mjs';

async function versionedAsset(name, extension) {
  const data = await readFile('public/' + name + '.' + extension);
  const version = createHash('sha256').update(data).digest('hex').slice(0, 12);
  return { filename: name + '.' + version + '.' + extension, data };
}

const [styles, gallery] = await Promise.all([
  versionedAsset('styles', 'css'),
  versionedAsset('gallery', 'js'),
]);

const headingMetrics = JSON.parse(await readFile('heading-metrics.json', 'utf8'));

const origin = 'https://cove.lordlabs.tech';
const repository = 'https://github.com/Lord-Labs/cove-website';
const source = 'https://github.com/Lord-shaban/cove-app';
const version = 'cove-android-v1.0.0';
const release = repository + '/releases/tag/' + version;
const apk = repository + '/releases/download/' + version + '/Cove.apk';

const icons = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  arrow: '<path d="M3.5 12h16m-6-6 6 6-6 6"/>',
  feed: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8m-8 4h8m-8 3.5h4"/>',
  group: '<path d="M16 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m17 0v-2a4 4 0 0 0-3-3.9M15 4.2a4 4 0 0 1 0 7.6"/><circle cx="10" cy="8" r="4"/>',
  chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h.01m3.5 0h.01m3.5 0h.01"/>',
  compass: '<circle cx="12" cy="12" r="8"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  profile: '<rect x="4" y="5" width="16" height="14" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M6.5 15a2.5 2.5 0 0 1 5 0M14 10h3m-3 4h3"/>',
  book: '<path d="M12 6.5c-2.2-2-5.1-2.4-8-1.5v14c2.9-.9 5.8-.5 8 1.5m0-14c2.2-2 5.1-2.4 8-1.5v14c-2.9-.9-5.8-.5-8 1.5m0-14v14"/>',
};
const icon = (name) => `<svg aria-hidden="true" class="icon icon-${name}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const eyebrow = (text) => `<p class="eyebrow"><span aria-hidden="true"></span>${text}</p>`;
function displayTitle(level, lang, key, [first, second]) {
  const asset = lang + '-' + key;
  const [width, height] = headingMetrics[asset];
  return `<h${level} id="${key}-title" class="display-title display-${key}">
    <img src="/media/heading/${asset}.webp" width="${width}" height="${height}" aria-hidden="true" alt="${first} ${second}" decoding="async"${key === 'hero' ? '' : ' loading="lazy"'}>
    <span class="display-text">${first}<br><em>${second}</em></span>
  </h${level}>`;
}
const screenImage = (id) => `/media/campus-${id}.webp`;
const device = (id, alt = '', lazy = false) => `<div class="device device-${id}"><img src="${screenImage(id)}" width="620" height="1342" alt="${alt}"${lazy ? ' loading="lazy" decoding="async"' : ''}></div>`;
const brand = (t) => `<a class="brand" href="${t.path}" aria-label="${t.home}"><img width="36" height="36" src="/media/cove-icon.png" alt=""><span dir="ltr">cove<span>.</span></span></a>`;

function render(lang, t) {
  const sections = ['community', 'inside', 'story'];
  const otherLang = lang === 'ar' ? 'en' : 'ar';
  const heading = (level, key) => displayTitle(level, lang, key, t[key]);
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#081317">
  <title>${t.title}</title>
  <meta name="description" content="${t.description}">
  <link rel="canonical" href="${origin}${t.path}">
  <link rel="alternate" hreflang="en" href="${origin}${pages.en.path}">
  <link rel="alternate" hreflang="ar" href="${origin}${pages.ar.path}">
  <link rel="alternate" hreflang="x-default" href="${origin}${pages.ar.path}">
  <meta property="og:title" content="${t.title}">
  <meta property="og:description" content="${t.description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:url" content="${origin}${t.path}">
  <meta property="og:image" content="${origin}/media/orbit.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/media/cove-icon.png" type="image/png">
  <link rel="stylesheet" href="/${styles.filename}">
  <script defer src="/${gallery.filename}"></script>
  <noscript><style>.screen-panel[hidden]{display:block!important}.gallery-toolbar{display:none!important}</style></noscript>
</head>
<body>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="site-header wrap">
    ${brand(t)}
    <nav aria-label="${t.navigation}">${t.nav.map((label, i) => `<a href="#${sections[i]}">${label}</a>`).join('')}</nav>
    <div class="header-actions">
      <a class="language" href="${pages[otherLang].path}" lang="${otherLang}" hreflang="${otherLang}">${t.language}</a>
      <a class="button header-button" href="#download">${t.get} ${icon('arrow')}</a>
    </div>
  </header>

  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <picture class="hero-landscape">
        <source media="(max-width: 620px)" srcset="/media/orbit-mobile.webp">
        <img src="/media/orbit.webp" alt="" width="1860" height="846" fetchpriority="high">
      </picture>
      <div class="hero-copy wrap">
        ${eyebrow(t.heroLabel)}
        ${heading(1, 'hero')}
        <p class="hero-description">${t.heroBody}</p>
        <div class="actions">
          <a class="button button-lime" href="#download">${icon('download')} ${t.android}</a>
          <a class="button button-outline" href="#inside">${t.explore} ${icon('arrow')}</a>
        </div>
      </div>
      <div class="hero-devices" dir="ltr" aria-hidden="true">${device('batch')}${device('feed')}${device('moments')}</div>
      <p class="hero-note">${t.heroNote}</p>
    </section>

    <section id="community" class="community section-pad" aria-labelledby="community-title">
      <div class="wrap">
        <div class="community-intro">
          ${eyebrow(t.communityLabel)}${heading(2, 'community')}
          <p>${t.communityBody}</p>
        </div>
        <div class="features">
          ${t.features.map(([symbol, heading, body]) => `<article class="feature">
            <div class="feature-icon">${icon(symbol)}</div><h3>${heading}</h3><p>${body}</p>
          </article>`).join('')}
        </div>
        <aside class="study-note">
          <h3>${t.studyTitle}</h3>
          <p>${t.studyBody}</p>
        </aside>
      </div>
    </section>

    <section id="inside" class="inside wrap" aria-labelledby="inside-title">
      <header class="inside-intro">
        ${eyebrow(t.insideLabel)}
        ${heading(2, 'inside')}
        <p>${t.insideBody}</p>
      </header>
      <div class="gallery" data-gallery>
        <div class="gallery-toolbar">
          <div class="gallery-controls" data-controls role="tablist" aria-label="${t.tabs}">
            ${t.screens.map(([id, label], index) => `<button type="button" id="tab-${id}" role="tab" aria-controls="screen-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${label}</button>`).join('')}
          </div>
          <div class="gallery-stepper">
            <button type="button" data-previous aria-label="${t.previous}">${icon('arrow')}</button>
            <button type="button" data-next aria-label="${t.next}">${icon('arrow')}</button>
            <span class="gallery-status" role="status"></span>
          </div>
        </div>
        <div class="gallery-panels">
          ${t.screens.map(([id, , screenTitle, body, alt], index) => `<figure class="screen-panel" id="screen-${id}" role="tabpanel" aria-labelledby="tab-${id}"${index === 0 ? '' : ' hidden'}>
            <div class="screen-stage" dir="ltr">
              <div class="stage-orbits" aria-hidden="true"></div>
              ${device(id, alt, true)}
            </div>
            <figcaption>
              <strong>${screenTitle}</strong><p>${body}</p>
              <a class="text-link" href="${screenImage(id)}" target="_blank" rel="noopener">${t.fullshot} ${icon('arrow')}</a>
            </figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>

    <section id="story" class="story section-pad" aria-labelledby="story-title">
      <div class="wrap story-grid">
        <div>${eyebrow(t.storyLabel)}${heading(2, 'story')}</div>
        <div><p>${t.storyBody}</p><a class="text-link" href="${source}">${t.source} ${icon('arrow')}</a></div>
      </div>
    </section>

    <section id="download" class="download-shell" aria-labelledby="download-title">
      <img class="download-landscape" src="/media/afterglow.webp" alt="" width="1600" height="800" loading="lazy" decoding="async">
      <div class="download-copy wrap">
        <img class="download-icon" src="/media/cove-icon.png" alt="" width="72" height="72" loading="lazy">
        ${eyebrow(t.downloadLabel)}
        ${heading(2, 'download')}
        <p>${t.downloadBody}</p>
        <a class="button button-lime" href="${apk}">${icon('download')} ${t.android}</a>
        <p class="download-note">${t.downloadNote} <span aria-hidden="true">·</span> <a href="${release}">${t.release}</a></p>
      </div>
    </section>
  </main>
  <footer class="footer wrap">
    <div>${brand(t)}<span>${t.footer}</span></div>
    <div><a href="https://lordlabs.tech" dir="ltr">LORD Labs ${icon('arrow')}</a><a href="${repository}">${t.github}</a></div>
  </footer>
</body>
</html>`;
}

await mkdir('dist/en', { recursive: true });
await cp('public', 'dist', { recursive: true });
await Promise.all([
  ...[styles, gallery].map(({ filename, data }) => writeFile('dist/' + filename, data)),
  ...Object.entries(pages).map(([lang, copy]) =>
    writeFile('dist' + copy.path + 'index.html', render(lang, copy))
  ),
]);
console.log('Built English and Arabic landing pages in dist/');
