import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function CTABanner() {
  return (
    <section className="py-24 bg-background overflow-hidden relative">
      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="relative w-full px-6 md:px-12 lg:px-20 text-center">
        <p
          data-aos="fade-down"
          data-aos-duration="700"
          className="section-label mb-6"
        >
          Ready to Begin?
        </p>
        <h2
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="100"
          className="font-display text-4xl md:text-6xl font-light text-foreground tracking-tight leading-tight mb-6"
        >
          The first step is the{' '}
          <span className="italic text-primary">hardest</span>.<br />
          We make it gentle.
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="900"
          data-aos-delay="200"
          className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          You don't need to have everything figured out before reaching out. 
          Just send us your name and a few words about what you're going through — 
          we'll take care of the rest.
        </p>

        <div
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="300"
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/book-an-appointment"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-500 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <Icon name="CalendarDaysIcon" size={18} className="text-white" />
            Book Your First Session
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 text-sm font-semibold text-foreground border border-border rounded-full transition-all duration-500 hover:border-primary hover:text-primary hover:-translate-y-0.5 w-full sm:w-auto"
          >
            Explore Our Services
          </Link>
        </div>

        {/* Reassurance row */}
        <div
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-delay="400"
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground"
        >
          {[
            { icon: 'LockClosedIcon', text: '100% Confidential' },
            { icon: 'ClockIcon', text: 'Flexible Scheduling' },
            { icon: 'PhoneIcon', text: 'Online & In-Person' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <Icon name={item.icon as any} size={14} className="text-primary" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}