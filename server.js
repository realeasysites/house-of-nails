'use strict';

require('dotenv').config();
const path = require('path');
const express = require('express');

const { db } = require('./db');
const { requireAdmin, isAuthed } = require('./lib/auth');
const { page } = require('./lib/render');
const apiRoutes = require('./routes/api');
const adminRoutes = require('./routes/admin');
const mountSiteAnalytics = require('./site-analytics');
const site = require('./content/site');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');

app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '50kb' }));

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.set('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Website traffic (visitors, sources, booking taps) on the /admin dashboard.
mountSiteAnalytics(app, { db, isAuthed, requireAdmin, timezone: 'America/New_York' });

// Admin first, so /admin always asks for the password.
app.use('/api/admin', adminRoutes.api);
app.use('/api', apiRoutes);
app.use('/admin', adminRoutes.pages);

app.get('/healthz', (req, res) => res.type('text').send('ok'));

app.get('/robots.txt', (req, res) => res.type('text').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => res.type('application/xml').send(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.siteUrl}/</loc></url>\n</urlset>\n`));

// Short links that are easy to say out loud or print on a card.
app.get(['/book', '/booking'], (req, res) => res.redirect(302, site.bookUrl));
app.get(['/parties', '/party', '/groups', '/bridal'], (req, res) => res.redirect(302, '/#groups'));
app.get(['/menu', '/prices'], (req, res) => res.redirect(302, '/#menu'));

// Pages are filled from content/ (business details, menu, hours).
const sendPage = (file, status = 200) => (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.status(status).type('html').send(page(file));
};
app.get(['/', '/index.html'], sendPage('index.html'));

app.use(express.static(PUBLIC, {
  extensions: ['html'], maxAge: '7d', index: false,
  setHeaders: (res, filePath) => { if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); }
}));

app.use(sendPage('404.html', 404));

app.listen(PORT, () => console.log(`House of Nails site running on http://localhost:${PORT}`));
