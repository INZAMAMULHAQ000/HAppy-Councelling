import React from 'react';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

const contactItems = [
  {
    icon: 'MapPinIcon',
    label: 'Visit Us',
    value: '412 Serenity Lane, Suite 3B',
    sub: 'Portland, OR 97201',
  },
  {
    icon: 'PhoneIcon',
    label: 'Call Us',
    value: '(503) 847-2200',
    sub: 'Mon–Fri, 9am – 6pm',
  },
  {
    icon: 'EnvelopeIcon',
    label: 'Email Us',
    value: 'hello@happycounselling.com',
    sub: 'We respond within 24 hours',
  },
  {
    icon: 'ClockIcon',
    label: 'Office Hours',
    value: 'Mon – Fri: 9am – 7pm',
    sub: 'Sat: 10am – 2pm',
  },
];

export default function ContactInfo() {
  return (
    <section className="py-20 bg-secondary">
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="text-center mb-12">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-3"
          >
            Get in Touch
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-3xl md:text-4xl font-light text-foreground tracking-tight"
          >
            Prefer to reach out directly?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactItems.map((item, index) => (
            <div
              key={item.label}
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay={`${index * 80}`}
              className="bg-card rounded-3xl border border-border p-6 flex flex-col gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-md hover:shadow-primary/10"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Icon name={item.icon as any} size={22} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance footer */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="400"
          className="mt-14 bg-card rounded-4xl border border-border p-8 md:p-10 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="flex-shrink-0 w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <Icon name="HeartIcon" size={28} className="text-accent" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-display text-xl font-light text-foreground mb-2">
              You are not alone in this
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Reaching out is one of the bravest things you can do. Whether you book online, 
              call us, or simply send an email — we are here, and we are glad you found us.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="/book-an-appointment"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-400 hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20"
            >
              <Icon name="CalendarDaysIcon" size={16} className="text-white" />
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}