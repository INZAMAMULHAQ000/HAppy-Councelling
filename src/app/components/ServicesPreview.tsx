import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const services = [
{
  label: 'Individual Support',
  title: 'One-on-One Counselling',
  description:
  'A private, safe space where you can speak freely about anxiety, depression, grief, trauma, or life transitions. Our counsellors listen without judgment and guide you toward healing at your own pace.',
  highlight: 'Most sessions show noticeable relief within 4–6 weeks.',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_18cc4eed2-1772097768855.png",
  imageAlt: 'Warm sunlit therapy room with two comfortable chairs facing each other, soft natural light through sheer curtains, calm and welcoming atmosphere',
  icon: 'UserIcon',
  href: '/services'
},
{
  label: 'Relationship Healing',
  title: 'Couples Therapy',
  description:
  'Rebuild trust, improve communication, and rediscover connection. Our couples therapy sessions create a balanced space where both partners feel heard and respected.',
  highlight: 'Couples report stronger bonds after just 6 sessions.',
  image:
  "https://images.unsplash.com/photo-1594461667919-338aaecf6e42",
  imageAlt: 'Two people sitting side by side on a bench in a peaceful garden, soft afternoon light, calm and connected body language',
  icon: 'HeartIcon',
  href: '/services'
},
{
  label: 'Shared Journeys',
  title: 'Group Sessions',
  description:
  'Find comfort in community. Our small, guided group sessions help you realise you are not alone in your struggles — and that shared experience can be profoundly healing.',
  highlight: 'Groups of 4–8 people meet weekly in a supportive circle.',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_1b35dfcce-1773746464758.png",
  imageAlt: 'Small group of diverse adults seated in a circle in a bright airy room, relaxed and engaged expressions, warm community atmosphere',
  icon: 'UserGroupIcon',
  href: '/services'
}];


export default function ServicesPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center mb-20">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-4">
            
            How We Help
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl md:text-5xl font-light text-foreground tracking-tight leading-tight mb-6">
            
            Care shaped around{' '}
            <span className="italic text-primary">you</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="200"
            className="text-muted-foreground leading-relaxed">
            
            Every person's journey is unique. We offer a range of counselling 
            services designed to meet you wherever you are in life.
          </p>
        </div>

        {/* Alternating Service Rows */}
        <div className="space-y-24">
          {services.map((service, index) =>
          <div
            key={service.title}
            data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
            data-aos-duration="1000"
            data-aos-delay="100"
            className={`flex flex-col ${
            index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center`
            }>
            
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div
                data-aos="zoom-in"
                data-aos-duration="900"
                data-aos-delay="200"
                className="relative rounded-4xl overflow-hidden aspect-[4/3] group">
                
                  <AppImage
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  {/* Service label badge */}
                  <div className="absolute top-5 left-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-foreground">
                      <Icon name={service.icon as any} size={14} className="text-primary" />
                      {service.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between min-h-full">
                <div>
                  <p
                  data-aos="fade-up"
                  data-aos-duration="700"
                  className="section-label mb-4">
                  
                    {service.label}
                  </p>
                  <h3
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="100"
                  className="font-display text-3xl md:text-4xl font-light text-foreground tracking-tight leading-tight mb-5">
                  
                    {service.title}
                  </h3>
                  <p
                  data-aos="fade-up"
                  data-aos-duration="800"
                  data-aos-delay="200"
                  className="text-muted-foreground leading-relaxed mb-6">
                  
                    {service.description}
                  </p>

                  {/* Highlight block */}
                  <div
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay="300"
                  className="bg-primary/10 border border-primary/20 rounded-2xl px-5 py-4 mb-8">
                  
                    <p className="text-sm font-medium text-primary italic">
                      {service.highlight}
                    </p>
                  </div>

                  <div
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay="400">
                  
                    <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-400 group hover:gap-3">
                    
                      Learn More
                      <Icon name="ArrowRightIcon" size={16} className="text-primary transition-transform duration-400 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* CTA stat at bottom of column */}
                <div
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="500"
                className="mt-10 flex items-center gap-4 pt-6 border-t border-border">
                
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon name="CheckCircleIcon" size={20} className="text-accent" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    All sessions are{' '}
                    <span className="font-semibold text-foreground">fully confidential</span>{' '}
                    and conducted by licensed professionals.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* View All CTA */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center mt-20">
          
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-500 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5">
            
            View All Services
            <Icon name="ArrowRightIcon" size={16} className="text-white" />
          </Link>
        </div>
      </div>
    </section>);

}