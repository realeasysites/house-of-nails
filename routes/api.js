'use strict';

const express = require('express');
const { stmts } = require('../db');
const { notifyNewLead, confirmToCustomer } = require('../lib/mailer');
const { groupServices } = require('../content/services');
const rateLimit = require('../lib/rateLimit');

const router = express.Router();

const clip = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const OCCASIONS = ['Bridal party', 'Birthday', 'Girls’ night', 'Kids’ party', 'Work or team outing', 'Something else'];
const TIMES = ['Morning', 'Afternoon', 'Evening'];

// Party & group requests from the website form.
router.post('/inquiry', rateLimit({ windowMs: 15 * 60 * 1000, max: 8 }), (req, res) => {
  const b = req.body || {};

  // Honeypot: real people never fill the hidden "hn_trap" field.
  if (b.hn_trap) return res.json({ ok: true });

  const name = clip(b.name, 100);
  const email = clip(b.email, 160);
  const phone = clip(b.phone, 40);
  const date = clip(b.event_date, 10);
  const size = b.party_size === '' || b.party_size == null ? null : parseInt(b.party_size, 10);

  const errors = {};
  if (name.length < 2) errors.name = 'Enter your name.';
  if (phone && phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a 10-digit phone number.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Check this email address.';
  if (!phone && !email) errors.phone = 'Add a phone number (or an email) so we can reach you.';
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.event_date = 'Pick a date from the calendar.';
  if (size !== null && !(Number.isFinite(size) && size >= 1 && size <= 40)) errors.party_size = 'Enter a number from 2 to 40.';
  if (Object.keys(errors).length) return res.status(400).json({ error: 'Check the highlighted fields.', fields: errors });

  const picked = (Array.isArray(b.services) ? b.services : [b.services]).filter((s) => groupServices.includes(s));

  const lead = {
    name,
    email: email || null,
    phone: phone || null,
    occasion: OCCASIONS.includes(b.occasion) ? b.occasion : null,
    event_date: date || null,
    party_size: size,
    time_pref: TIMES.includes(b.time_pref) ? b.time_pref : null,
    services: picked.length ? picked.join(', ') : null,
    message: clip(b.message, 2000) || null,
    ip: req.ip
  };

  const info = stmts.insertLead.run(lead);
  lead.id = Number(info.lastInsertRowid);
  notifyNewLead(lead);       // fire-and-forget
  confirmToCustomer(lead);   // fire-and-forget (only when they gave an email)

  res.json({ ok: true, id: lead.id });
});

module.exports = router;
