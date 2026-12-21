'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { prefillContact } from '@/lib/homeNavigation';

const services = [
  {
    title: 'Business websites',
    topic: 'a business website',
    desc: 'A fast site that explains what you do, answers the questions customers ask first, and makes it easy for them to call, message, or book.',
    includes: [
      'Pages written and laid out around your business',
      'Works well on every phone and screen size',
      'Contact forms, maps, and search basics included',
    ],
  },
  {
    title: 'Web apps and platforms',
    topic: 'a web app or platform',
    desc: 'Tools people log in to and rely on, from booking systems to learning portals. I build the screens your customers use and the admin side your team runs.',
    includes: [
      'Accounts, roles, and secure sign-in',
      'Dashboards, bookings, and payments',
      'Connections to the tools you already use',
    ],
  },
  {
    title: 'Product development',
    topic: 'building a product',
    desc: 'You bring the idea. I help decide what belongs in the first version, build it, launch it, and improve it once real people are using it.',
    includes: [
      'A clear plan before any code is written',
      'A working first version you can test early',
      'Regular updates while it is being built',
    ],
  },
  {
    title: 'AI features',
    topic: 'adding AI features',
    desc: 'AI built around your requirements. Tell me which task takes too much time, and I add a feature that handles it inside your site or app.',
    includes: [
      'Chat assistants that know your business',
      'Repeated tasks handled automatically',
      'Custom features added as you need them',
    ],
  },
  {
    title: 'Interface design',
    topic: 'interface design',
    desc: 'Screens that people understand without instructions. I design them in Figma, agree them with you, then build them the way they were drawn.',
    includes: [
      'Layouts for phone, tablet, and desktop',
      'Clickable designs to try before the build',
      'Colours, type, and buttons that stay consistent',
    ],
  },
  {
    title: 'Speed and fixes',
    topic: 'improving my current site',
    desc: 'Already have a site that feels slow, dated, or broken? I find out what is wrong, explain it in plain words, and put it right.',
    includes: [
      'Faster loading pages',
      'Broken layouts, forms, and links repaired',
      'Cleaner page titles and structure for search',
    ],
  },
];

function ask(title: string, topic: string) {
  prefillContact({
    subject: `Enquiry: ${title}`,
    message: `Hi Chirag, I'd like to talk about ${topic}.\n\n`,
  });
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.service-cell-inner', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.services-grid', start: 'top 80%', once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <h2 className="services-title">
        What I <span className="other-accent">offer.</span>
      </h2>
      <p className="services-intro">
        Tell me what you need and I will build it around your requirements: a website, an app, or a feature for the one you
        already have. You get clear updates while I work, and support day and night after launch.
      </p>

      <ul className="services-grid">
        {services.map(({ title, topic, desc, includes }) => (
          <li key={title}>
            <a href="#contact" className="service-cell" onClick={() => ask(title, topic)}>
              <span className="service-cell-inner">
                <span className="service-name">{title}</span>
                <span className="service-desc">{desc}</span>
                <span className="service-includes">
                  {includes.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </span>
                <span className="service-ask">
                  Ask about this <span aria-hidden="true">→</span>
                </span>
              </span>
            </a>
          </li>
        ))}
        <li className="service-wide">
          <a href="#contact" className="service-cell" onClick={() => ask('Custom work', 'something custom')}>
            <span className="service-cell-inner">
              <span className="service-name">Something custom</span>
              <span>
                <span className="service-desc">
                  Not on this list? Share your requirements and I will create it for you. I look at what you need,
                  suggest the simplest way to do it, and build it to fit.
                </span>
                <span className="service-ask">Share your requirements <span aria-hidden="true">→</span></span>
              </span>
            </span>
          </a>
        </li>
      </ul>

      <div className="support-band">
        <p className="support-figure">24/7</p>
        <div>
          <h3 className="support-title">Night support, when offices are closed.</h3>
          <p className="support-desc">
            Most teams go home in the evening, and problems do not wait until morning. I offer night support as well as
            day, so when your site breaks late and no one else is answering, you can message me.
          </p>
          <ul className="support-list">
            <li>Urgent fixes at night, on weekends, and on holidays</li>
            <li>Content changes and small improvements</li>
            <li>Updates, backups, and security checks</li>
            <li>Help and answers for your team</li>
          </ul>
        </div>
        <a href="#contact" className="support-button" onClick={() => ask('24/7 support', 'ongoing support')}>
          Get support
        </a>
      </div>
    </section>
  );
}
