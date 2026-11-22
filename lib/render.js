'use strict';

// Fills the business details from content/ into the HTML pages.
//   {{key}}                 escaped text
//   {{{key}}}               ready-made HTML (menu, hours, schema…)
//   [[photo name.jpg|alt]]  a photo slot: shows public/img/photos/name.jpg if it
//                           exists, otherwise a styled placeholder. Dropping a
//                           photo with that name into the folder fills the slot.
// Pages are rendered once at start-up (production) and kept in memory.

const fs = require('fs');
const path = require('path');
const site = require('../content/site');
const services = require('../content/services');

const PHOTOS = path.join(__dirname, '..', 'public', 'img', 'photos');

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const money = (p, from) => (typeof p === 'number' ? `${from ? '<small>from</small> ' : ''}$${p}` : esc(p));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function serviceTabs() {
  return services.map((g, i) => `
          <button type="button" role="tab" id="tab-${esc(g.id)}" aria-controls="menu-${esc(g.id)}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(g.title)}</button>`).join('');
}

function serviceMenu() {
  return services.map((g, i) => `
        <section class="menu-group" id="menu-${esc(g.id)}" role="tabpanel" aria-labelledby="tab-${esc(g.id)}"${i ? ' data-hidden' : ''}>
          <h3>${esc(g.title)}</h3>
          ${g.intro ? `<p class="menu-intro">${esc(g.intro)}</p>` : ''}
          <ul class="menu-list">
            ${g.items.map((it) => `
            <li class="menu-item">
              <div class="mi-line">
                <span class="mi-name">${esc(it.name)}</span>
                <span class="mi-leader" aria-hidden="true"></span>
                <span class="mi-price">${money(it.price, it.from)}</span>
              </div>
              ${it.desc ? `<p class="mi-desc">${esc(it.desc)}</p>` : ''}
              <a class="mi-book" href="${esc(site.bookUrl)}" target="_blank" rel="noopener" data-book="${esc(slug(it.name))}">Book<span class="sr-only"> ${esc(it.name)}</span></a>
            </li>`).join('')}
          </ul>
        </section>`).join('');
}

function hoursRows() {
  return site.hours.map(([day, open, close]) => `
            <tr${open ? '' : ' class="closed"'} data-day="${esc(day)}"><th scope="row">${esc(day)}</th><td>${open ? `${esc(open)} – ${esc(close)}` : 'Closed'}</td></tr>`).join('');
}

function heroFacts() {
  return site.facts.map((f) => `
          <li><b>${esc(f.big)}</b><span>${esc(f.small)}</span></li>`).join('');
}

function teamList() {
  const withBio = site.team.filter((t) => t.bio);
  const rest = site.team.filter((t) => !t.bio);
  return `
        <ul class="team-cards">${withBio.map((t) => `
          <li class="team-card">
            <span class="team-initial" aria-hidden="true">${esc(t.name.charAt(0))}</span>
            <h3>${esc(t.name)}</h3>
            <p>${esc(t.bio)}</p>
          </li>`).join('')}
        </ul>
        <p class="team-more"><span>Also on the team:</span> ${rest.map((t) => esc(t.name)).join(' · ')}</p>`;
}

function reviewList() {
  return site.reviews.map((r) => `
          <figure class="review">
            <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote><p>${esc(r.quote)}</p></blockquote>
            <figcaption>${esc(r.name)} <span>on ${esc(r.source)}</span></figcaption>
          </figure>`).join('');
}

function groupChecks() {
  return services.groupServices.map((s) => `
                <label class="check"><input type="checkbox" name="services" value="${esc(s)}"> <span>${esc(s)}</span></label>`).join('');
}

function schema() {
  const dayMap = { Monday: 'Mo', Tuesday: 'Tu', Wednesday: 'We', Thursday: 'Th', Friday: 'Fr', Saturday: 'Sa', Sunday: 'Su' };
  const to24 = (t) => {
    const m = /(\d+):(\d+)\s*(am|pm)/i.exec(t);
    let h = Number(m[1]) % 12; if (m[3].toLowerCase() === 'pm') h += 12;
    return `${String(h).padStart(2, '0')}:${m[2]}`;
  };
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    name: site.name,
    description: site.description,
    url: site.siteUrl + '/',
    image: site.siteUrl + '/img/og-image.png',
    logo: site.siteUrl + '/img/icon-512.png',
    telephone: site.phone,
    priceRange: '$$',
    address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.town, addressRegion: site.state, postalCode: site.zip, addressCountry: 'US' },
    areaServed: site.region,
    openingHours: site.hours.filter((h) => h[1]).map(([d, o, c]) => `${dayMap[d]} ${to24(o)}-${to24(c)}`),
    sameAs: [site.facebook.url, site.bookUrl],
    potentialAction: { '@type': 'ReserveAction', target: site.bookUrl }
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function tokens() {
  const addr = `${site.street}, ${site.town}, ${site.state} ${site.zip}`;
  const q = encodeURIComponent(`${site.name}, ${addr}`);
  return {
    text: {
      name: site.name, tagline: site.tagline, promise: site.promise, description: site.description,
      bookUrl: site.bookUrl, phone: site.phone, phoneHref: site.phoneHref,
      fbUrl: site.facebook.url, fbFollowers: site.facebook.followers,
      street: site.street, landmark: site.landmark, town: site.town, state: site.state, zip: site.zip,
      region: site.region, address: addr, siteUrl: site.siteUrl, year: String(new Date().getFullYear()),
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${q}`,
      mapEmbed: `https://maps.google.com/maps?q=${q}&z=15&output=embed`,
      fbEmbed: `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(site.facebook.url)}&tabs=timeline&width=500&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`
    },
    html: {
      serviceTabs: serviceTabs(), serviceMenu: serviceMenu(), hoursRows: hoursRows(), heroFacts: heroFacts(),
      teamList: teamList(), reviewList: reviewList(), groupChecks: groupChecks(), schema: schema(),
      logo: fs.readFileSync(path.join(__dirname, '..', 'views', 'logo.svg'), 'utf8')
    }
  };
}

function photo(file, alt) {
  const p = path.join(PHOTOS, path.basename(file));
  if (fs.existsSync(p)) {
    return `<img src="/img/photos/${esc(path.basename(file))}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  }
  return `<span class="ph" role="img" aria-label="${esc(alt)} (photo coming soon)"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 36 20 20 36 4 20Z"/></svg></span>`;
}

function render(html) {
  const t = tokens();
  return html
    .replace(/\[\[photo ([^|\]]+)\|([^\]]*)\]\]/g, (m, f, alt) => photo(f.trim(), alt.trim()))
    .replace(/\{\{\{(\w+)\}\}\}/g, (m, k) => (k in t.html ? t.html[k] : m))
    .replace(/\{\{(\w+)\}\}/g, (m, k) => (k in t.text ? esc(t.text[k]) : m));
}

const cache = new Map();
function page(file) {
  if (!cache.has(file) || process.env.NODE_ENV !== 'production') {
    cache.set(file, render(fs.readFileSync(path.join(__dirname, '..', 'views', file), 'utf8')));
  }
  return cache.get(file);
}

module.exports = { page, render };
