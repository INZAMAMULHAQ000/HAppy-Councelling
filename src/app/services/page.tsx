import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesHero from '@/app/services/components/ServicesHero';
import ServicesDetail from '@/app/services/components/ServicesDetail';
import ServicesFAQ from '@/app/services/components/ServicesFAQ';
import AOSInit from '@/app/components/AOSInit';

export default function ServicesPage() {
  return (
    <>
      <AOSInit />
      <Header />
      <main>
        <ServicesHero />
        <ServicesDetail />
        <ServicesFAQ />
      </main>
      <Footer />
    </>
  );
}