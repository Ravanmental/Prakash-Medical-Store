import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bandage,
  Check,
  ChevronDown,
  Copy,
  HandHeart,
  Leaf,
  MapPin,
  Navigation,
  PawPrint,
  Phone,
  Pill,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WhatsAppOrderBuilder } from '../components/WhatsAppOrderBuilder';
import {
  FAQS,
  isStoreOpenIST,
  OPENING_HOURS,
  PRIMARY_CATEGORIES,
  STORE_INFO,
  TESTIMONIALS,
  WELLNESS_CATEGORIES,
} from '../data/storeData';
import type { CategoryFilter, OrderDraft, PageRoute } from '../types';

interface HomePageProps {
  draft: OrderDraft;
  onDraftChange: (next: OrderDraft) => void;
  selectedCatalogItems: string[];
  onRemoveCatalogItem: (label: string) => void;
  onClearCatalogItems: () => void;
  onNavigate: (route: PageRoute, hash?: string, category?: CategoryFilter) => void;
}

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'allopathic', label: 'Allopathic' },
  { id: 'ayurvedic', label: 'Ayurvedic' },
  { id: 'veterinary', label: 'Veterinary' },
  { id: 'wellness', label: 'Wellness & Support' },
];

export function HomePage({
  draft,
  onDraftChange,
  selectedCatalogItems,
  onRemoveCatalogItem,
  onClearCatalogItems,
  onNavigate,
}: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [addressCopied, setAddressCopied] = useState(false);

  const openNow = isStoreOpenIST();

  const handleCopyAddress = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(STORE_INFO.fullAddress).catch(() => {});
    }
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2500);
  };

  const primaryIcon = (id: 'allopathic' | 'ayurvedic' | 'veterinary') => {
    switch (id) {
      case 'allopathic':
        return <Pill className="w-5 h-5 text-primary" aria-hidden="true" />;
      case 'ayurvedic':
        return <Leaf className="w-5 h-5 text-tertiary" aria-hidden="true" />;
      case 'veterinary':
        return <PawPrint className="w-5 h-5 text-secondary" aria-hidden="true" />;
    }
  };

  const wellnessIcon = (id: 'vitamins' | 'supports' | 'personal-care') => {
    switch (id) {
      case 'vitamins':
        return <Activity className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />;
      case 'supports':
        return <Bandage className="w-6 h-6 text-secondary shrink-0" aria-hidden="true" />;
      case 'personal-care':
        return <HandHeart className="w-6 h-6 text-tertiary shrink-0" aria-hidden="true" />;
    }
  };

  const visiblePrimary = PRIMARY_CATEGORIES.filter(
    (cat) => activeFilter === 'all' || activeFilter === cat.id
  );
  const visibleWellness = WELLNESS_CATEGORIES.filter(
    (cat) => activeFilter === 'all' || activeFilter === cat.category
  );

  return (
    <main id="top" className="flex-1">
      {/* Hero Section: Upper Signboard Banner & Storefront Stage */}
      <section className="relative bg-surface-container-low border-b border-ink pb-16 pt-10 md:pt-14">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full bg-success-container text-on-success-container px-3.5 py-1 font-label text-label-sm border border-success tabular-nums"
              >
                <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                <span>
                  {openNow ? 'Open Today' : 'Daily Hours'} • {STORE_INFO.hoursShort}
                </span>
              </span>

              <span
                role="status"
                className="inline-flex items-center gap-1 rounded-full bg-tertiary-container text-on-tertiary-container px-3.5 py-1 font-label text-label-sm border border-tertiary tabular-nums"
              >
                <span>
                  {STORE_INFO.rating} ★ ({STORE_INFO.ratingCount} Ratings) • Since{' '}
                  {STORE_INFO.establishedYear}
                </span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Your trusted neighborhood chemist on Saddipur Road.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Serving Jahangeerabad Raj and Barabanki families for {STORE_INFO.yearsInBusiness}{' '}
              years with genuine Allopathic, Ayurvedic, and Veterinary medicines—plus vitamins,
              first-aid, and doorstep delivery.
            </p>

            <div className="w-full max-w-xl rounded bg-surface-container border border-outline-variant px-4 py-3 flex items-center gap-3">
              <Store className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
              <p className="font-body text-body-md text-on-surface">{STORE_INFO.hindiBanner}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#order"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-6 py-3 font-label text-label-lg border border-secondary hover:bg-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <Truck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Request Home Delivery</span>
              </a>

              <a
                href="#visit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-surface text-on-surface px-6 py-3 font-label text-label-lg border border-ink hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Saddipur Road, Barabanki</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-md border border-ink bg-surface p-3">
              <div className="overflow-hidden rounded border border-outline-variant bg-surface-container">
                <ImageWithFallback
                  src={STORE_INFO.heroImageUrl}
                  alt={STORE_INFO.heroImageAlt}
                  fallbackVariant="store"
                  fallbackLabel="Prakash Medical Store • Saddipur Road"
                  className="w-full h-80 md:h-96 object-cover object-center"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-on-surface">
                  Prakash Medical Store • Saddipur Road
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  PIN {STORE_INFO.pinCode}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Stamped Round Emblem Straddling Band Boundary */}
        <div
          className="hidden md:flex absolute left-1/2 -bottom-11 -translate-x-1/2 z-20 w-24 h-24 rounded-full bg-surface border-2 border-ink items-center justify-center p-1.5"
          aria-label={`Established ${STORE_INFO.establishedYear}, ${STORE_INFO.yearsInBusiness} Years in Business`}
        >
          <div className="w-full h-full rounded-full border border-secondary flex flex-col items-center justify-center text-center px-1">
            <span className="font-label text-label-sm text-secondary uppercase leading-none">
              Est. {STORE_INFO.establishedYear}
            </span>
            <span className="font-headline text-headline-sm text-on-surface leading-tight tabular-nums">
              {STORE_INFO.yearsInBusiness} Yrs
            </span>
            <span className="font-label text-label-sm text-primary leading-none tabular-nums">
              {STORE_INFO.rating} ★
            </span>
          </div>
        </div>
      </section>

      {/* Medicines & Wellness Directory: Ruled Index Grid */}
      <section id="medicines" className="py-section border-b border-ink bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Pharmacy Directory
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                What we stock every day
              </h2>
            </div>

            {/* Category Filter Chips */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter medicine categories"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`rounded-full px-4 py-2 font-label text-label-md border transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-ink bg-ink text-on-primary'
                        : 'border-outline-variant bg-surface-container-low text-on-surface hover:border-ink'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary 3-Column Visual Category Grid */}
          {visiblePrimary.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {visiblePrimary.map((cat) => (
                <article
                  key={cat.id}
                  onClick={() => onNavigate('catalog', undefined, cat.id)}
                  className="h-full flex flex-col rounded-md bg-surface-container-low border border-ink overflow-hidden group cursor-pointer hover:border-primary transition-colors duration-state-change"
                >
                  <div
                    className={`px-5 py-2.5 ${cat.headerBgClass} border-b border-ink flex items-center justify-between`}
                  >
                    <span className={`font-label text-label-md ${cat.headerTextClass} uppercase`}>
                      {cat.index} • {cat.label}
                    </span>
                    {primaryIcon(cat.id)}
                  </div>
                  <div className="p-5 flex flex-col gap-4 flex-1">
                    <div className="overflow-hidden rounded border border-outline-variant bg-surface-container aspect-square max-h-52 w-full">
                      <ImageWithFallback
                        src={cat.imageUrl}
                        alt={cat.imageAlt}
                        fallbackVariant={cat.id}
                        fallbackLabel={cat.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
                      />
                    </div>
                    <header>
                      <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                        {cat.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {cat.hindiSubtitle}
                      </p>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant flex-1">
                      {cat.description}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('catalog', undefined, cat.id);
                      }}
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-primary group-hover:text-ink self-start pt-1 cursor-pointer"
                    >
                      <span>Browse {cat.label} list</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Secondary 3-Column Wellness & Essentials Row */}
          {visibleWellness.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {visibleWellness.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onNavigate('catalog', undefined, 'wellness')}
                  className="h-full flex flex-col gap-3 rounded-md bg-surface-container-low border border-outline-variant p-6 hover:border-ink transition-colors duration-state-change cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                    {wellnessIcon(item.id)}
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant flex-1">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          )}

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => onNavigate('catalog', undefined, 'all')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface px-6 py-3 font-label text-label-lg border border-ink hover:bg-ink hover:text-on-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span>View Full Medicine Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* WhatsApp Order Builder & Store Visit Guide */}
      <section id="order" className="py-section border-b border-ink bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <WhatsAppOrderBuilder
              draft={draft}
              onDraftChange={onDraftChange}
              selectedCatalogItems={selectedCatalogItems}
              onRemoveCatalogItem={onRemoveCatalogItem}
              onClearCatalogItems={onClearCatalogItems}
            />
          </div>

          <aside id="visit" className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-md bg-surface border border-ink p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
                <div>
                  <span className="font-label text-label-md text-primary uppercase">Visit Us</span>
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                    {STORE_INFO.street}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy store address"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:border-ink hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change shrink-0 cursor-pointer"
                >
                  {addressCopied ? (
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                {STORE_INFO.fullAddress}
              </p>

              {addressCopied && (
                <p className="font-label text-label-sm text-success" role="status">
                  Address copied to clipboard.
                </p>
              )}

              <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">Opening Hours</span>
                  <span className="font-label text-label-sm text-success">Open All 7 Days</span>
                </div>
                <dl className="grid grid-cols-2 gap-y-1.5 font-body text-body-sm text-on-surface-variant tabular-nums pt-1">
                  {OPENING_HOURS.map((row) => (
                    <div key={row.days} className="contents">
                      <dt>{row.days}</dt>
                      <dd className="text-right text-on-surface font-medium">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-3 border-t border-outline-variant flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.phoneTel}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-4 py-2.5 font-label text-label-lg border border-secondary hover:bg-ink hover:border-ink transition-colors duration-state-change tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('location')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface px-4 py-2.5 font-label text-label-lg border border-ink hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Location &amp; Map</span>
                </button>
              </div>
            </div>

            {/* Compact Trust Highlight */}
            <div className="rounded-md bg-surface border border-outline-variant p-6 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-on-surface">
                  Claimed Local Pharmacy
                </span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Serving Barabanki since {STORE_INFO.establishedYear} • {STORE_INFO.rating}★ rated
                </span>
              </div>
              <BadgeCheck className="w-10 h-10 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </div>
          </aside>
        </div>
      </section>

      {/* Customer Reviews & Testimonials */}
      <section id="reviews" className="py-section border-b border-ink bg-surface">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-secondary uppercase">
                Community Trust
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Trusted by families across Jahangeerabad Raj
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-tertiary-container text-on-tertiary-container px-4 py-2 border border-tertiary self-start md:self-auto tabular-nums whitespace-nowrap">
              <Star className="w-4 h-4 text-tertiary fill-tertiary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">
                {STORE_INFO.rating} / 5 • {STORE_INFO.ratingCount} Local Ratings
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((review) => (
              <article
                key={review.id}
                className="h-full flex flex-col justify-between gap-5 rounded-md bg-surface-container-low border border-ink p-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-label text-label-sm uppercase ${review.tagColorClass}`}>
                      {review.tag}
                    </span>
                    <span className="rounded-full bg-tertiary-container text-on-tertiary-container border border-tertiary px-2.5 py-0.5 font-label text-label-sm tabular-nums whitespace-nowrap">
                      {review.rating}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {review.quote}
                  </p>
                </div>
                <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                  <div>
                    <p className="font-title text-title-md text-on-surface">{review.name}</p>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {review.location}
                    </p>
                  </div>
                  <BadgeCheck className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-section bg-surface-container-low">
        <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-primary uppercase">
              Common Questions
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Helpful to know before you visit
            </h2>
          </div>

          <div className="divide-y divide-outline-variant border-y border-ink">
            {FAQS.map((faq, idx) => (
              <details key={faq.id} className="group py-5" open={idx === 0}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-title-lg text-on-surface">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-5 h-5 text-on-surface-variant shrink-0 group-open:rotate-180 transition-transform duration-state-change"
                    aria-hidden="true"
                  />
                </summary>
                <p
                  className={`pt-3 font-body text-body-md text-on-surface-variant text-pretty ${
                    faq.tabularNums ? 'tabular-nums' : ''
                  }`}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
