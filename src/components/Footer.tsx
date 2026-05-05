import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border">
      <div className="w-full px-6 md:px-12 lg:px-20 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AppLogo size={32} />
            <span className="font-display text-base font-semibold text-foreground tracking-tight">
              Happy Counselling
            </span>
          </Link>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
              Home
            </Link>
            <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
              Services
            </Link>
            <Link href="/book-an-appointment" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
              Book Appointment
            </Link>
            <Link href="/book-an-appointment" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
              Privacy
            </Link>
            <Link href="/book-an-appointment" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300">
              Terms
            </Link>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-400"
            >
              <Icon name="HeartIcon" size={16} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-400"
            >
              <Icon name="ChatBubbleOvalLeftIcon" size={16} />
            </a>
            <a
              href="#"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-400"
            >
              <Icon name="EnvelopeIcon" size={16} />
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-muted-foreground">
            © 2026 Happy Counselling. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            You are not alone. Help is here.
          </p>
        </div>
      </div>
    </footer>
  );
}