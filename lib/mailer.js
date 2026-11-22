'use strict';

const nodemailer = require('nodemailer');
const site = require('../content/site');

let transport = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || 'true') === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const INK = '#141210';
const GOLD = '#B8955E';

/** Resolves { skipped: true } when SMTP isn't configured. */
async function sendMail(msg) {
  if (!transport) {
    console.log(`[mailer] SMTP not configured — not sent: "${msg.subject}" → ${msg.to}`);
    return { skipped: true };
  }
  const from = process.env.MAIL_FROM || `"${site.name}" <${process.env.SMTP_USER}>`;
  return transport.sendMail(Object.assign({ from }, msg));
}

const prettyDate = (d) => {
  if (!d) return '';
  const dt = new Date(d + 'T12:00:00');
  return isNaN(dt) ? d : dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
};

/** Email the salon about a new group request. Never throws. */
async function notifyNewLead(lead) {
  const to = process.env.NOTIFY_EMAIL;
  const when = lead.event_date ? ` — ${prettyDate(lead.event_date)}` : '';
  const size = lead.party_size ? ` (${lead.party_size} people)` : '';
  const subject = `New ${lead.occasion ? lead.occasion.toLowerCase() : 'group'} request: ${lead.name}${size}${when}`;
  const row = (k, v) => `<tr><td style="color:#6a6158;width:36%;vertical-align:top"><b>${k}</b></td><td>${v}</td></tr>`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;color:${INK}">
      <div style="background:${INK};color:#fff;padding:16px 20px;font-size:18px;border-bottom:3px solid ${GOLD}">${esc(site.name)} · New group request</div>
      <div style="padding:18px 20px;border:1px solid #e3d9cb;border-top:0">
        <table cellpadding="6" style="border-collapse:collapse;width:100%">
          ${row('Name', esc(lead.name))}
          ${row('Phone', lead.phone ? `<a href="tel:${esc(lead.phone)}">${esc(lead.phone)}</a>` : '—')}
          ${row('Email', lead.email ? `<a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a>` : '—')}
          ${row('Occasion', esc(lead.occasion || '—'))}
          ${row('Date', esc(prettyDate(lead.event_date) || '—'))}
          ${row('Group size', lead.party_size ? `${lead.party_size} people` : '—')}
          ${row('Best time', esc(lead.time_pref || 'No preference'))}
          ${row('Services', esc(lead.services || '—'))}
        </table>
        ${lead.message ? `<h3 style="margin:18px 0 6px">Notes from ${esc(lead.name.split(' ')[0])}</h3><p style="white-space:pre-wrap">${esc(lead.message)}</p>` : ''}
        ${site.siteUrl ? `<p style="margin-top:18px"><a href="${esc(site.siteUrl)}/admin" style="color:${INK}">Open the request dashboard</a></p>` : ''}
      </div>
    </div>`;

  if (!to) { console.log(`[mailer] NOTIFY_EMAIL not set — request #${lead.id} saved to dashboard only.`); return; }
  try {
    await sendMail({ to, replyTo: lead.email || undefined, subject, html });
  } catch (err) {
    console.error('[mailer] Failed to send request notification:', err.message);
  }
}

/** Short "we got it" email, only when they left an email. Never throws. */
async function confirmToCustomer(lead) {
  if (!lead.email || String(process.env.AUTO_REPLY || 'on') === 'off') return;
  const first = esc(lead.name.split(' ')[0]);
  const html = `
    <div style="font-family:Georgia,serif;max-width:520px;color:${INK};line-height:1.6">
      <div style="background:${INK};color:#FAF7F2;padding:22px 24px;font-size:22px;letter-spacing:.08em;border-bottom:3px solid ${GOLD}">HOUSE OF NAILS</div>
      <div style="padding:22px 24px;border:1px solid #e3d9cb;border-top:0">
        <p>Hi ${first},</p>
        <p>Thanks for reaching out about your ${esc((lead.occasion || 'group').toLowerCase())}${lead.event_date ? ` on ${esc(prettyDate(lead.event_date))}` : ''}. Your request came through, and we’ll be in touch soon to line up chairs for everyone.</p>
        <p>Questions in the meantime? Call us at <a href="tel:${esc(site.phoneHref)}" style="color:${INK}">${esc(site.phone)}</a>.</p>
        <p style="margin-top:22px">${esc(site.name)}<br><span style="color:#6a6158">${esc(site.street)}, ${esc(site.town)}, ${esc(site.state)}</span></p>
      </div>
    </div>`;
  try {
    await sendMail({ to: lead.email, replyTo: process.env.NOTIFY_EMAIL || undefined, subject: `We got your request · ${site.name}`, html });
  } catch (err) {
    console.error('[mailer] Failed to send confirmation:', err.message);
  }
}

module.exports = { notifyNewLead, confirmToCustomer, sendMail };
