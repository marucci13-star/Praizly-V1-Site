import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiMenu, FiX, FiVideo, FiPhone, FiShield } from 'react-icons/fi';
import clsx from 'clsx';

/**
 * A responsive navigation bar that becomes opaque when the user scrolls down.
 *
 * The nav bar includes a logo and title, primary navigation links, and two
 * call‑to‑action buttons. On mobile screens the navigation collapses into a
 * hamburger menu. The scroll listener updates the `scrolled` state, which is
 * used to apply a shadow and increase the background opacity.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu when navigating to a section.
  const handleLinkClick = () => {
    setOpen(false);
  };

  const links = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Message Example', href: '#message-example' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur',
        scrolled
          ? 'bg-brand-bg/95 border-b border-brand-border shadow-lg'
          : 'bg-brand-bg/60 border-b border-brand-border/60'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between h-16">
        {/* Left area: logo and integrated badge */}
        <div className="flex items-center space-x-4">
          <Link href="#hero" className="flex items-center space-x-2">
            {/* We represent the Praizly brand using a chat bubble with a star
                alongside the word mark to avoid reusing the provided image. */}
            <span className="inline-flex items-center justify-center text-brand-accent text-2xl font-bold">
              {/* speech bubble with star icon built from simple shapes via SVG */}
              <span
                className="relative w-6 h-6 flex items-center justify-center rounded-md bg-brand-accent text-brand-bg"
                style={{ clipPath: 'polygon(0 15%, 75% 0, 100% 25%, 100% 100%, 15% 100%, 0 75%)' }}
              >
                ★
              </span>
            </span>
            <span className="text-lg md:text-xl font-bold text-brand-text">Praizly</span>
          </Link>
          {/* Badge indicating the integration */}
          <span className="hidden lg:flex items-center space-x-1 text-sm px-2 py-1 bg-brand-card border border-brand-border rounded-md text-brand-muted">
            <FiShield className="w-4 h-4 text-brand-accent" />
            <span>Integrated with PracticeFusion</span>
          </span>
        </div>
        {/* Centre nav links (hidden on mobile) */}
        <nav className="hidden md:flex items-center space-x-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="text-sm font-medium text-brand-text hover:text-brand-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        {/* Right actions */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="#demo"
            className="flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium text-brand-text hover:text-brand-accent transition-colors"
          >
            <FiVideo className="w-4 h-4" />
            <span>Watch Demo</span>
          </a>
          <a
            href="#book"
            className="px-4 py-2 rounded-md text-sm font-medium text-brand-bg bg-brand-accent hover:bg-brand-accent/80 transition-colors"
          >
            Book a Call
          </a>
        </div>
        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-md text-brand-text hover:text-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent"
        >
          {open ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile menu overlay */}
      {open && (
        <div className="md:hidden bg-brand-bg/95 border-t border-brand-border">
          <div className="px-6 py-4 space-y-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="block text-base font-medium text-brand-text hover:text-brand-accent"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-brand-border my-2" />
            <a
              href="#demo"
              onClick={handleLinkClick}
              className="block py-2 text-base font-medium text-brand-text hover:text-brand-accent"
            >
              Watch Demo
            </a>
            <a
              href="#book"
              onClick={handleLinkClick}
              className="block py-2 text-base font-medium text-brand-bg bg-brand-accent rounded-md text-center hover:bg-brand-accent/80"
            >
              Book a Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}