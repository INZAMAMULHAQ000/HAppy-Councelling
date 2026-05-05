import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const features = [
  {
    icon: 'UserGroupIcon',
    title: 'Professional Team',
    description:
      'Our team of trained counsellors and hypnotherapists can help you overcome specific obstacles that stand between you and better health.',
  },
  {
    icon: 'ClockIcon',
    title: 'Free 30 Min Counseling',
    description:
      'Our first 30 minutes are free for you. Even if it stretches a little more, that is not a problem. If your problem is very minor, you go emotionally free right away. If not, you will be given the option to schedule the next session for detailed discussion.',
  },
  {
    icon: 'KeyIcon',
    title: 'Key for Success',
    description:
      'We connect to different souls on the basis of language, culture, lifestyle, region, food habits and family value — so it is easy for us to reach you. But you need to first acknowledge that you need help. That will be the key to your success.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-secondary">
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Header */}
        <div className="max-w-xl mx-auto text-center mb-16">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-4"
          >
            Why Choose Us
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl md:text-5xl font-light text-foreground tracking-tight leading-tight mb-6"
          >
            Healing that{' '}
            <span className="italic text-primary">connects</span>
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-aos="fade-up"
              data-aos-duration="900"
              data-aos-delay={`${(index + 1) * 100}`}
              className="calm-card p-8 flex flex-col gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name={feature.icon as any} size={24} className="text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm flex-1">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="400"
          className="text-center mt-14"
        >
          <Link
            href="/book-an-appointment"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
          >
            Book Your Free Session
            <Icon name="ArrowRightIcon" size={16} className="text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
