# House of Nails · website

Nail salon, 220 Maine Mall Road, South Portland, ME. Built by Real Easy Sites on the **Studio template** (salons, spas, beauty).

- Everyday appointments → **Vagaro** (every Book button uses `BOOK_URL`)
- Parties & groups (bridal parties, birthdays, kids’ parties) → the site’s own form → email alert + `/admin` dashboard
- Live Facebook feed, tabbed price menu, team, real Vagaro reviews, hours with “Today”, map

## Photos: drop them in, no code

Every photo spot is a slot that fills itself. Put a JPG with the matching name in `public/img/photos/` and redeploy:

| File | Where it shows |
|---|---|
| `hero-1.jpg` (tall), `hero-2.jpg`, `hero-3.jpg` | Hero collage |
| `known-designs.jpg`, `known-dip.jpg`, `known-gelx.jpg`, `known-spa.jpg` | “What we’re known for” cards |
| `groups.jpg` | Parties & groups |
| `gallery-1.jpg` … `gallery-4.jpg` | Next to the Facebook feed |

Until a file exists, the slot shows a soft gold diamond placeholder. Resize to about 1400px on the long side.

## Logo

`views/logo.svg` is a vector redraw of their diamond “HN” logo, updated to read SOUTH PORTLAND, ME (their current logo still says Scarborough). The favicon, share image and login logo in `public/img/` are made from it. Swap in their real file if they prefer it.

## Deploy on Render

1. Render → New Web Service → `realeasysites/house-of-nails`. Build `npm install`, start `npm start`. Node 20.x.
2. Paid instance + **Disk** at `/var/data` keeps requests and traffic history through deploys.
3. Environment (see `.env.example`): `ADMIN_PASSWORD` (8+ characters), `SITE_URL`, `BOOK_URL`, `NOTIFY_EMAIL` + `SMTP_USER`/`SMTP_PASS` (Gmail app password), `DB_PATH=/var/data/houseofnails.sqlite`.
4. Check `/healthz`, send a test request, sign in at `/admin`, delete the test.

Short links: `/book` (Vagaro), `/parties`, `/menu`.

## Where things live

| Change | File |
|---|---|
| Address, phone, hours, team, reviews, hero facts | `content/site.js` |
| Price menu (tabs) and form checkboxes | `content/services.js` |
| Colors and fonts | top of `public/css/site.css` |
| Section copy | `views/index.html` |

Dashboard (`/admin`): password only. Website traffic and booking taps, then every group request with status (New → Contacted → Booked / Not booked), private notes, CSV export and **Delete** on every request.
