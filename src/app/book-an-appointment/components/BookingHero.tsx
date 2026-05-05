import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function BookingHero() {
  return (
    <section className="relative min-h-[55vh] flex items-center overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1551252036-cb65c904acad"
          alt="Peaceful meadow at golden hour with soft warm light and gentle wildflowers, calm and inviting natural landscape with deep shadows at edges"
          fill
          priority
          className="object-cover"
          sizes="100vw" />
        
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <div
            data-aos="fade-down"
            data-aos-duration="800"
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            <span className="text-xs font-medium tracking-widest text-white uppercase">
              Take the First Step
            </span>
          </div>
          <h1
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="100"
            className="font-display text-5xl md:text-6xl font-light text-white tracking-tight leading-[1.1] mb-5">
            
            Book your{' '}
            <span className="italic font-medium" style={{ color: '#C4A882' }}>
              first session
            </span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="200"
            className="text-lg text-white/80 leading-relaxed max-w-md">
            
            Fill in the form below and we will get back to you within 24 hours 
            to confirm your appointment. No commitment required.
          </p>

          {/* Reassurance pills */}
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="300"
            className="mt-8 flex flex-wrap gap-3">
            
            {[
            { icon: 'LockClosedIcon', text: 'Confidential' },
            { icon: 'ClockIcon', text: 'Response within 24h' },
            { icon: 'NoSymbolIcon', text: 'No commitment' }].
            map((item) =>
            <div
              key={item.text}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full">
              
                <Icon name={item.icon as any} size={13} className="text-accent" />
                <span className="text-xs font-medium text-white">{item.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}