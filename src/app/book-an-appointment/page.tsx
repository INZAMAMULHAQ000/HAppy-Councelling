import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingHero from '@/app/book-an-appointment/components/BookingHero';
import BookingForm from '@/app/book-an-appointment/components/BookingForm';
import ContactInfo from '@/app/book-an-appointment/components/ContactInfo';
import AOSInit from '@/app/components/AOSInit';

export default function BookAppointmentPage() {
  return (
    <>
      <AOSInit />
      <Header />
      <main>
        <BookingHero />
        <BookingForm />
        <ContactInfo />
      </main>
      <Footer />
    </>
  );
}