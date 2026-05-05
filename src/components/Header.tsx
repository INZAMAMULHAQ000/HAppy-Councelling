'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Book Appointment', href: '/book-an-appointment' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm shadow-border/50 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AppLogo
              size={36}
              onClick={() => {}}
              className="transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className={`font-display text-lg font-semibold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-foreground' : 'text-white'
              }`}
            >
              Happy Counselling
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  pathname === link?.href
                    ? scrolled ? 'text-primary' : 'text-white font-semibold' : scrolled ?'text-muted-foreground hover:text-foreground' : 'text-white/80 hover:text-white'
                }`}
              >
                {link?.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-primary rounded-full transition-all duration-400 ${
                    pathname === link?.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/book-an-appointment"
              className={`inline-flex items-center justify-center px-6 py-2.5 text-xs font-semibold rounded-full transition-all duration-400 ${
                scrolled
                  ? 'bg-primary text-white hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20'
                  : 'bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30'
              }`}
            >
              Book a Session
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-xl transition-colors duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Icon
              name={menuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
              className={scrolled ? 'text-foreground' : 'text-white'}
            />
          </button>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col transition-all duration-300 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ backgroundColor: 'var(--background)' }}
        onClick={() => setMenuOpen(false)}
      >
        {/* Top bar inside overlay */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <AppLogo size={36} />
            <span className="font-display text-lg font-semibold text-foreground">
              Happy Counselling
            </span>
          </div>
          <button
            className="p-2 rounded-xl"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="XMarkIcon" size={24} className="text-foreground" />
          </button>
        </div>

        <div
          className="flex-1 flex flex-col items-center justify-center gap-6 px-8"
          onClick={(e) => e.stopPropagation()}
        >
          <nav className="flex flex-col items-center gap-4 w-full">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className={`text-xl font-medium transition-colors duration-300 py-3 w-full text-center rounded-2xl ${
                  pathname === link?.href
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground hover:text-primary hover:bg-primary/5'
                }`}
              >
                {link?.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/book-an-appointment"
            onClick={() => setMenuOpen(false)}
            className="w-full max-w-xs inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white bg-primary rounded-full transition-all duration-400 hover:bg-primary/90 mt-4"
          >
            Book a Session
          </Link>
        </div>
      </div>
    </>
  );
}