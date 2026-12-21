import JsonLd from '@/components/seo/JsonLd';
import OfferStack from '@/components/services/OfferStack';
import { services } from '@/data/services';
import { buildServicesPageJsonLd } from '@/lib/seo/json-ld';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'What I offer',
  description:
    'Business websites, web apps, product development, AI features, interface design, and custom work, with 24/7 support including nights.',
  path: '/services',
  keywords: ['Web development services', 'Website design', 'Web apps', 'AI features', '24/7 website support'],
});

const steps = [
  { title: 'Share your requirements', desc: 'Tell me what you need, who it is for, and when you need it. A rough idea is enough.' },
  { title: 'Agree the plan', desc: 'I suggest the simplest way to do it, with a clear price and timeline before any work starts.' },
  { title: 'See it take shape', desc: 'You get regular updates and a working version to try, so changes happen early.' },
  { title: 'Launch and support', desc: 'I put it live, then stay available day and night if something needs attention.' },
];

const questions = [
  {
    q: 'What will it cost?',
    a: 'It depends on what you need. Send me your requirements and I will reply with a clear price before anything starts.',
  },
  {
    q: 'Can you work on a site someone else built?',
    a: 'Yes. I look at what is there first, tell you what is worth keeping, and then fix or improve it.',
  },
  {
    q: 'What does night support mean?',
    a: 'You can message me at night, not only in office hours. If your site breaks late, you do not have to wait until morning to reach someone.',
  },
  {
    q: 'What if I need something that is not listed?',
    a: 'Share your requirements anyway. Custom work is part of what I do, and I will tell you honestly if it is not the right fit.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work with people anywhere, and we agree a time that suits your day for calls.',
  },
];

export default function ServicesPage() {
  return (
    <main className="offer-page relative min-h-screen bg-paper text-ink">
      <JsonLd data={buildServicesPageJsonLd({ services, faqs: questions })} />
      <header className="offer-page-head">
        <h1 className="offer-page-title">
          What I <span className="other-accent">offer.</span>
        </h1>
        <p className="offer-page-lede">
          Websites, apps, and features built around your requirements, by one person you can reach at any hour. Pick
          what is closest to what you need, or tell me about something new.
        </p>
      </header>

      <OfferStack />

      <section className="offer-split">
        <h2>How we work together</h2>
        <ol className="ed-steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="ed-step-num">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="offer-split">
        <h2>Common questions</h2>
        <div className="offer-faq">
          {questions.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
