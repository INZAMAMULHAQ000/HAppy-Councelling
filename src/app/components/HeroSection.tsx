import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1682763547304-67d4857133a6"
          alt="Serene mountain lake at dawn with misty soft light reflecting on still water, peaceful and calming natural environment"
          fill
          priority
          className="object-cover"
          sizes="100vw" />
        
        {/* Gradient scrim - dark on bottom/left for white text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-32 pb-40">
        <div className="max-w-2xl">
          {/* Label */}
          <div
            data-aos="fade-down"
            data-aos-duration="800"
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm">
            
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            <span className="text-xs font-medium tracking-widest text-white uppercase">
              Professional Counselling Services
            </span>
          </div>

          {/* Headline */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="1000"
            className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.1] mb-6">
            
            You deserve to{' '}
            <span className="italic font-medium" style={{ color: '#C4A882' }}>
              feel at peace
            </span>
          </h1>

          {/* Subheadline */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
            className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-lg">
            
            Compassionate, confidential counselling that meets you exactly where you are. 
            Begin your journey toward calm and clarity today.
          </p>

          {/* CTAs */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="900"
            className="flex flex-col sm:flex-row gap-4">
            
            <Link
              href="/book-an-appointment"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-foreground bg-white rounded-full transition-all duration-500 hover:bg-white/90 hover:shadow-lg hover:-translate-y-0.5">
              
              <Icon name="CalendarDaysIcon" size={18} className="text-primary" />
              Book a Free Consultation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white border border-white/40 rounded-full backdrop-blur-sm bg-white/10 transition-all duration-500 hover:bg-white/20 hover:-translate-y-0.5">
              
              Explore Our Services
              <Icon name="ArrowRightIcon" size={16} className="text-white" />
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Reassurance Badges */}
      <div className="absolute bottom-10 left-6 right-6 md:left-12 md:right-auto z-20">
        <div className="bg-white rounded-2xl shadow-xl p-5 md:p-6 flex flex-col sm:flex-row gap-5 md:gap-10 items-start sm:items-center w-full sm:w-auto max-w-2xl">
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex items-center gap-3">
            
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name="ShieldCheckIcon" size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Fully Confidential</p>
              <p className="text-sm font-semibold text-foreground">Safe & Private Sessions</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-border" />

          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="flex items-center gap-3">
            
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Icon name="HeartIcon" size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Compassionate Care</p>
              <p className="text-sm font-semibold text-foreground">Judgment-Free Support</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-border" />

          <div
            data-aos="fade-up"
            data-aos-delay="600"
            className="flex items-center gap-3">
            
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name="UserGroupIcon" size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Trusted by Many</p>
              <p className="text-sm font-semibold text-foreground">200+ Clients Helped</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}