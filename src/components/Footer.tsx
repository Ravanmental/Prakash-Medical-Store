import { STORE_INFO } from '../data/storeData';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container border-t border-ink py-10">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-md text-on-surface">
            {STORE_INFO.name}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Saddipur Road, Jahangeerabad Raj, Barabanki - {STORE_INFO.pinCode} • Call/WhatsApp:{' '}
            <a
              href={STORE_INFO.phoneTel}
              className="hover:text-primary underline-offset-2 hover:underline"
            >
              {STORE_INFO.phoneFull}
            </a>
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            Medicines
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'order')}
            className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            Home Delivery
          </button>
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            Location &amp; Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
