import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesPreview from '@/app/components/ServicesPreview';
import WhyChooseUs from '@/app/components/WhyChooseUs';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import CTABanner from '@/app/components/CTABanner';
import AOSInit from '@/app/components/AOSInit';

export default function HomePage() {
  return (
    <>
      <AOSInit />
      <Header />
      <main>
        <HeroSection />
        <ServicesPreview />
        <WhyChooseUs />
        <TestimonialsSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}