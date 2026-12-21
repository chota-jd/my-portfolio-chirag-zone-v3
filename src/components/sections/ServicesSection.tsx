import Link from 'next/link';

import OfferStack from '@/components/services/OfferStack';

export default function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <h2 className="services-title">
        What I <span className="other-accent">offer.</span>
      </h2>
      <div className="services-intro">
        <p className="services-statement">
          Tell me what you need and I will build it <em>around your requirements.</em>
        </p>
        <p className="services-note">
          A website, an app, or a feature for the one you already have. You get clear updates while I work, and support
          day and night after launch.
        </p>
      </div>

      <OfferStack />
      <Link href="/services" className="services-more">
        How I work and common questions
      </Link>
    </section>
  );
}
