import { useState } from 'react';
import { Menu, MessageSquare, Phone, X } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import type { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
  draftItemCount: number;
}

export function Header({ currentRoute, onNavigate, draftItemCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  const navLinkClass = (active: boolean) =>
    `font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer ${
      active
        ? 'text-primary underline underline-offset-4 decoration-2'
        : 'text-on-surface hover:text-primary'
    }`;

  return (
    <>
      {/* Tri-Primary Signboard Accent Strip */}
      <div className="w-full grid grid-cols-3 h-1.5" aria-hidden="true">
        <div className="bg-secondary" />
        <div className="bg-primary" />
        <div className="bg-tertiary" />
      </div>

      {/* Centered Wordmark With Stadium Pills Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-ink">
        <div className="max-w-7xl mx-auto px-page-margin py-3.5 md:py-4 flex items-center justify-between gap-4">
          {/* Desktop Primary Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 shrink-0"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('catalog')}
              className={navLinkClass(currentRoute === 'catalog')}
            >
              Medicines
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'order')}
              className={navLinkClass(false)}
            >
              Home Delivery
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('location')}
              className={navLinkClass(currentRoute === 'location')}
            >
              Location &amp; Contact
            </button>
          </nav>

          {/* Centered Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'top')}
            className="flex flex-col lg:items-center text-left lg:text-center cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          >
            <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface leading-none whitespace-nowrap group-hover:text-primary transition-colors duration-state-change">
              {STORE_INFO.name}
            </span>
            <span className="font-label text-label-sm text-secondary mt-1 whitespace-nowrap">
              {STORE_INFO.hindiName} • {STORE_INFO.shortLocation}
            </span>
          </button>

          {/* Right Action Pills */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={STORE_INFO.phoneTel}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface px-5 py-2.5 font-label text-label-lg border border-ink hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('home', 'order')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 sm:px-5 py-2.5 font-label text-label-lg border border-primary hover:bg-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="hidden md:inline">
                {draftItemCount > 0
                  ? `WhatsApp List (${draftItemCount})`
                  : 'Order on WhatsApp'}
              </span>
              <span className="md:hidden">
                {draftItemCount > 0 ? `List (${draftItemCount})` : 'Order'}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-ink hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'top')}
              className={`text-left py-1.5 ${navLinkClass(currentRoute === 'home')}`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('catalog')}
              className={`text-left py-1.5 ${navLinkClass(currentRoute === 'catalog')}`}
            >
              Medicines Catalog
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'order')}
              className={`text-left py-1.5 ${navLinkClass(false)}`}
            >
              Home Delivery &amp; WhatsApp Order
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('location')}
              className={`text-left py-1.5 ${navLinkClass(currentRoute === 'location')}`}
            >
              Location &amp; Contact
            </button>
            <a
              href={STORE_INFO.phoneTel}
              className="sm:hidden mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-surface text-on-surface px-5 py-2.5 font-label text-label-lg border border-ink tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {STORE_INFO.phoneDisplay}</span>
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
