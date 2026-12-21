// Sends website enquiries to Seun's inbox through Gmail.
// Needs three environment variables in Vercel: GMAIL_USER, GMAIL_APP_PASSWORD and, optionally, ENQUIRY_TO.
const nodemailer = require('nodemailer');

const TYPES = ['Brand partnership', 'Speaking', 'Hosting', 'Podcast or press', 'Media kit request'];
const clip = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
const oneLine = v => v.replace(/[\r\n]+/g, ' ');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  // Hidden field that people never see; bots that fill it get a quiet "ok" and nothing is sent.
  if (clip(b.website, 200)) return res.status(200).json({ ok: true });

  const name = oneLine(clip(b.name, 120));
  const email = oneLine(clip(b.email, 200));
  const org = oneLine(clip(b.org, 160));
  const date = oneLine(clip(b.date, 80));
  const type = TYPES.includes(clip(b.type, 60)) ? clip(b.type, 60) : 'Enquiry';
  const msg = clip(b.msg, 5000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'invalid' });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.ENQUIRY_TO || user;
  if (!user || !pass) return res.status(503).json({ ok: false, error: 'not_configured' });

  const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
  const subject = `${type} enquiry${org ? ': ' + org : ''}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${org || '-'}`,
    `Date: ${date || '-'}`,
    `About: ${type}`,
    '',
    msg || '(no message)',
    '',
    'Sent from seunafolayan.vercel.app'
  ].join('\n');

  try {
    await transporter.sendMail({
      from: { name: 'Website enquiry', address: user },
      to,
      replyTo: { name, address: email },
      subject,
      text
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Enquiry send failed:', err && (err.code || err.message));
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
};
