import { NextResponse } from 'next/server';
import { Resend } from 'resend';

import { projects } from '@/data/projects';
import { ownerEmail, visitorEmail, type ContactEmail } from '@/lib/email/contact-templates';
import { SITE_EMAIL, absoluteUrl } from '@/lib/seo/site';

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM_EMAIL || 'Chirag Prajapati <hello@chotajd.in>';
const to = process.env.RESEND_TO_EMAIL || SITE_EMAIL;

const resend = apiKey ? new Resend(apiKey) : null;

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

/** Best-effort limit per server instance: 5 messages per IP every 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';
/** For values used in email headers. */
const singleLine = (value: unknown, max: number) => text(value, max).replace(/\s+/g, ' ');

export async function POST(request: Request) {
  if (!resend) {
    console.error('RESEND_API_KEY is not set');
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const name = singleLine(body.name, 100);
  const email = singleLine(body.email, 254);
  const subject = singleLine(body.subject, 200);
  const message = text(body.message, 5000);

  if (!name || !subject || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many messages, try again later' }, { status: 429 });
  }

  // Look the project up here so the email only ever links to a real page.
  const project = projects.find((p) => p.slug === body.projectSlug);
  const contact: ContactEmail = {
    name,
    email,
    subject,
    message,
    project: project && { title: project.title, url: absoluteUrl(`/projects/${project.slug}`) },
    submittedAt: new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }),
  };

  try {
    const { data, error } = await resend.emails.send({ from, to: [to], replyTo: email, ...ownerEmail(contact) });
    if (error) {
      console.error('Contact email failed', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
    }

    // The enquiry is delivered; a failed confirmation must not fail the request.
    // Skip it when the name holds a link, which is how form spam travels.
    if (!/https?:|www\.|\.\w{2,}\//i.test(name)) {
      try {
        const reply = await resend.emails.send({ from, to: [email], replyTo: to, ...visitorEmail(contact) });
        if (reply.error) console.warn('Confirmation email failed', reply.error);
      } catch (err) {
        console.warn('Confirmation email failed', err);
      }
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Contact email failed', err);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 502 });
  }
}
