import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function ServicesHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1e502e591-1773473004766.png"
          alt="Soft morning light filtering through tall forest trees onto a quiet path, serene and peaceful natural setting with gentle shadows"
          fill
          priority
          className="object-cover"
          sizes="100vw" />
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/50 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl">
          <div
            data-aos="fade-down"
            data-aos-duration="800"
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            <span className="text-xs font-medium tracking-widest text-white uppercase">
              What We Offer
            </span>
          </div>
          <h1
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
            className="font-display text-5xl md:text-6xl font-light text-white tracking-tight leading-[1.1] mb-5">
            
            Services designed for{' '}
            <span className="italic font-medium" style={{ color: '#C4A882' }}>
              your healing
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="200"
            className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
            
            From one-on-one sessions to group circles, our services are crafted 
            with care, patience, and deep respect for your journey.
          </p>
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300">
            
            <Link
              href="/book-an-appointment"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold text-foreground bg-white rounded-full transition-all duration-500 hover:bg-white/90 hover:shadow-lg hover:-translate-y-0.5">
              
              <Icon name="CalendarDaysIcon" size={18} className="text-primary" />
              Book a Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>);

}