import { SITE_GITHUB, SITE_LINKEDIN, SITE_NAME, SITE_URL } from '@/lib/seo/site';

export type ContactEmail = {
  name: string;
  email: string;
  subject: string;
  message: string;
  project?: { title: string; url: string };
  submittedAt: string;
};

// Email clients ignore stylesheets and web fonts: tables, inline styles, system serif.
const SERIF = "'Instrument Serif', Georgia, 'Times New Roman', serif";
const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const INK = '#181612';
const PAPER = '#f4f0e8';
const CARD = '#fffdf8';
const LINE = '#e2dbcb';
const MUTED = '#6f695e';
const GOLD = '#8f6414';
const GOLD_BRIGHT = '#e6bc5a';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function label(text: string) {
  return `<div style="font-family:${SANS};font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:${MUTED};margin:0 0 6px;">${text}</div>`;
}

function row(name: string, valueHtml: string) {
  return `<tr><td style="padding:16px 0;border-bottom:1px solid ${LINE};">${label(name)}<div style="font-family:${SANS};font-size:16px;line-height:1.5;color:${INK};word-break:break-word;">${valueHtml}</div></td></tr>`;
}

function button(text: string, href: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${INK}" style="border-radius:999px;"><a href="${href}" style="display:inline-block;padding:14px 28px;font-family:${SANS};font-size:14px;font-weight:600;color:${PAPER};text-decoration:none;border-radius:999px;">${text}</a></td></tr></table>`;
}

function layout({ preheader, heading, body }: { preheader: string; heading: string; body: string }) {
  const link = (text: string, href: string) =>
    `<a href="${href}" style="color:${MUTED};text-decoration:underline;">${text}</a>`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${SITE_NAME}</title>
</head>
<body style="margin:0;padding:0;background:${PAPER};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAPER}">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr><td bgcolor="${INK}" style="padding:36px 32px 34px;border-radius:6px 6px 0 0;border-bottom:3px solid ${GOLD_BRIGHT};">
<div style="font-family:${SANS};font-size:13px;color:#bdb5a5;margin:0 0 20px;">${SITE_NAME}</div>
<div style="font-family:${SERIF};font-size:42px;line-height:1.1;color:${PAPER};">${heading}</div>
</td></tr>
<tr><td bgcolor="${CARD}" style="padding:28px 32px 36px;border-radius:0 0 6px 6px;">${body}</td></tr>
<tr><td align="center" style="padding:24px 16px 0;font-family:${SANS};font-size:13px;line-height:1.6;color:${MUTED};">
${link('Website', SITE_URL)} &nbsp; ${link('GitHub', SITE_GITHUB)} &nbsp; ${link('LinkedIn', SITE_LINKEDIN)}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const gold = (text: string) => `<em style="font-style:italic;color:${GOLD_BRIGHT};">${text}</em>`;

/** Sent to the site owner for every contact form submission. */
export function ownerEmail(c: ContactEmail) {
  const name = escapeHtml(c.name);
  const email = escapeHtml(c.email);
  const replyHref = `mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent(`Re: ${c.subject}`)}`;

  const body = `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${row('From', `<strong>${name}</strong><br><a href="mailto:${encodeURIComponent(c.email)}" style="color:${GOLD};">${email}</a>`)}
${c.project ? row('Project they liked', `<a href="${escapeHtml(c.project.url)}" style="color:${GOLD};">${escapeHtml(c.project.title)}</a>`) : ''}
${row('Subject', escapeHtml(c.subject))}
</table>
<div style="padding:24px 0 28px;">
${label('Message')}
<div style="font-family:${SANS};font-size:16px;line-height:1.65;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(c.message)}</div>
</div>
${button(`Reply to ${name}`, replyHref)}
<div style="font-family:${SANS};font-size:13px;color:${MUTED};margin-top:24px;">Sent ${escapeHtml(c.submittedAt)}</div>`;

  return {
    subject: c.project ? `${c.name} wants work like ${c.project.title}` : `New message from ${c.name}: ${c.subject}`,
    html: layout({
      preheader: escapeHtml(c.message.slice(0, 120)),
      heading: c.project ? `New project ${gold('enquiry.')}` : `New ${gold('message.')}`,
      body,
    }),
    text: [
      `From: ${c.name} <${c.email}>`,
      c.project ? `Project: ${c.project.title} (${c.project.url})` : '',
      `Subject: ${c.subject}`,
      '',
      c.message,
      '',
      `Sent ${c.submittedAt}`,
    ].filter((line, i) => line || i > 2).join('\n'),
  };
}

/**
 * Confirmation to the visitor. Anyone can type any address into the form, so
 * this never echoes their subject or message (it would let the form relay spam).
 */
export function visitorEmail(c: ContactEmail) {
  const about = c.project ? ` about work like ${c.project.title}` : '';
  const p = (html: string) =>
    `<p style="font-family:${SANS};font-size:16px;line-height:1.65;color:${INK};margin:0 0 18px;">${html}</p>`;

  return {
    subject: 'Thanks for getting in touch',
    html: layout({
      preheader: 'Your message reached me. I will reply soon.',
      heading: `Thank ${gold('you.')}`,
      body: `${p(`Hi ${escapeHtml(c.name)},`)}
${p(`Your message${escapeHtml(about)} reached me. I read every one myself and will reply to you soon.`)}
${p('If you want to add anything, just reply to this email.')}
<div style="font-family:${SERIF};font-size:26px;font-style:italic;color:${GOLD};margin:28px 0;">Chirag</div>
${button('See more projects', `${SITE_URL}/projects`)}`,
    }),
    text: `Hi ${c.name},\n\nYour message${about} reached me. I read every one myself and will reply to you soon.\n\nIf you want to add anything, just reply to this email.\n\nChirag\n${SITE_URL}`,
  };
}
