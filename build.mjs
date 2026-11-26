import { cp, mkdir, writeFile } from 'node:fs/promises';
import { pages } from './content.mjs';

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
  book: '<path d="M12 6.5c-2.2-2-5.1-2.4-8-1.5v14c2.9-.9 5.8-.5 8 1.5m0-14c2.2-2 5.1-2.4 8-1.5v14c-2.9-.9-5.8-.5-8 1.5m0-14v14"/>',
};
const icon = (name) => `<svg aria-hidden="true" class="icon icon-${name}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const eyebrow = (text) => `<p class="eyebrow"><span aria-hidden="true"></span>${text}</p>`;
const title = ([first, second]) => `${first}<br><em>${second}</em>`;
const device = (id, alt = '', lazy = false) => `<div class="device device-${id}"><img src="/media/${id}.webp" width="620" height="1342" alt="${alt}"${lazy ? ' loading="lazy" decoding="async"' : ''}></div>`;
const brand = (t) => `<a class="brand" href="${t.path}" aria-label="${t.home}"><img width="36" height="36" src="/media/cove-icon.png" alt=""><span dir="ltr">cove<span>.</span></span></a>`;

function render(lang, t) {
  const sections = ['community', 'inside', 'story'];
  const otherLang = lang === 'ar' ? 'en' : 'ar';
  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#14281e">
  <title>${t.title}</title>
  <meta name="description" content="${t.description}">
  <link rel="canonical" href="${origin}${t.path}">
  <link rel="alternate" hreflang="en" href="${origin}/">
  <link rel="alternate" hreflang="ar" href="${origin}/ar/">
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <meta property="og:title" content="${t.title}">
  <meta property="og:description" content="${t.description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:url" content="${origin}${t.path}">
  <meta property="og:image" content="${origin}/media/campus.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/media/cove-icon.png" type="image/png">
  <link rel="stylesheet" href="/styles.css">
  <script defer src="/gallery.js"></script>
</head>
<body>
  <a class="skip" href="#main">${t.skip}</a>
  <header class="site-header wrap">
    ${brand(t)}
    <nav aria-label="${t.navigation}">${t.nav.map((label, i) => `<a href="#${sections[i]}">${label}</a>`).join('')}</nav>
    <div class="header-actions">
      <a class="language" href="${t.other}" lang="${otherLang}" hreflang="${otherLang}">${t.language}</a>
      <a class="button header-button" href="#download">${t.get} ${icon('arrow')}</a>
    </div>
  </header>

  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <picture class="hero-landscape">
        <source media="(max-width: 620px)" srcset="/media/campus-mobile.webp">
        <img src="/media/campus.webp" alt="" width="1859" height="846" fetchpriority="high">
      </picture>
      <div class="hero-copy wrap">
        ${eyebrow(t.heroLabel)}
        <h1 id="hero-title">${title(t.hero)}</h1>
        <p class="hero-description">${t.heroBody}</p>
        <div class="actions">
          <a class="button button-lime" href="#download">${icon('download')} ${t.android}</a>
          <a class="button button-outline" href="#inside">${t.explore} ${icon('arrow')}</a>
        </div>
      </div>
      <div class="hero-devices" dir="ltr" aria-hidden="true">${device('toolkit')}${device('welcome')}${device('gpa')}</div>
      <p class="hero-note">${t.heroNote}</p>
    </section>

    <section id="community" class="community section-pad" aria-labelledby="community-title">
      <div class="wrap">
        <div class="community-intro">
          <div>${eyebrow(t.communityLabel)}<h2 id="community-title">${title(t.community)}</h2></div>
          <p>${t.communityBody}</p>
        </div>
        <div class="features">
          ${t.features.map(([symbol, heading, body]) => `<article class="feature">
            <div class="feature-icon">${icon(symbol)}</div><h3>${heading}</h3><p>${body}</p>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section id="inside" class="inside wrap" aria-labelledby="inside-title">
      <div class="gallery" data-gallery data-label="${t.tabs}">
        <div class="gallery-copy">
          ${eyebrow(t.insideLabel)}
          <h2 id="inside-title">${title(t.inside)}</h2>
          <p>${t.insideBody}</p>
          <div class="gallery-controls" data-controls hidden>
            ${t.screens.map(([id, label]) => `<button type="button" id="tab-${id}" aria-controls="screen-${id}">${label} ${icon('arrow')}</button>`).join('')}
          </div>
        </div>
        <div class="gallery-panels">
          ${t.screens.map(([id, , heading, body, alt]) => `<figure class="screen-panel" id="screen-${id}">
            <div class="screen-stage"><div class="stage-ring" aria-hidden="true"></div>${device(id, alt, true)}</div>
            <figcaption><strong>${heading}</strong><span>${body}</span></figcaption>
          </figure>`).join('')}
        </div>
      </div>
    </section>

    <section id="story" class="story section-pad" aria-labelledby="story-title">
      <div class="wrap story-grid">
        <div>${eyebrow(t.storyLabel)}<h2 id="story-title">${title(t.story)}</h2></div>
        <div><p>${t.storyBody}</p><a class="text-link" href="${source}">${t.source} ${icon('arrow')}</a></div>
      </div>
    </section>

    <section id="download" class="download-shell" aria-labelledby="download-title">
      <img class="download-landscape" src="/media/campus.webp" alt="" width="1859" height="846" loading="lazy" decoding="async">
      <div class="download-copy wrap">
        <img class="download-icon" src="/media/cove-icon.png" alt="" width="72" height="72" loading="lazy">
        ${eyebrow(t.downloadLabel)}
        <h2 id="download-title">${title(t.download)}</h2>
        <p>${t.downloadBody}</p>
        <a class="button button-lime" href="${apk}">${icon('download')} ${t.android}</a>
        <p class="download-note">${t.downloadNote} <span aria-hidden="true">·</span> <a href="${release}">${t.release}</a></p>
        <p class="service-note">${t.serviceNote}</p>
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

await mkdir('dist/ar', { recursive: true });
await cp('public', 'dist', { recursive: true });
await Promise.all(Object.entries(pages).map(([lang, copy]) =>
  writeFile('dist' + copy.path + 'index.html', render(lang, copy))
));
console.log('Built English and Arabic landing pages in dist/');
