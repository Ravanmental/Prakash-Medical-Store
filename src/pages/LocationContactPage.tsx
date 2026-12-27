import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Truck,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WhatsAppOrderBuilder } from '../components/WhatsAppOrderBuilder';
import {
  buildWhatsAppUrl,
  DELIVERY_AREAS,
  isStoreOpenIST,
  OPENING_HOURS,
  STORE_INFO,
} from '../data/storeData';
import type { OrderDraft, PageRoute } from '../types';

interface LocationContactPageProps {
  draft: OrderDraft;
  onDraftChange: (next: OrderDraft) => void;
  selectedCatalogItems: string[];
  onRemoveCatalogItem: (label: string) => void;
  onClearCatalogItems: () => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function LocationContactPage({
  draft,
  onDraftChange,
  selectedCatalogItems,
  onRemoveCatalogItem,
  onClearCatalogItems,
  onNavigate,
}: LocationContactPageProps) {
  const [addressCopied, setAddressCopied] = useState(false);
  const openNow = isStoreOpenIST();

  const handleCopyAddress = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(STORE_INFO.fullAddress).catch(() => {});
    }
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2500);
  };

  const quickWhatsAppHref = buildWhatsAppUrl(
    'Namaste Prakash Medical Store, I would like to ask about medicine availability and directions.'
  );

  return (
    <main className="flex-1 bg-surface">
      {/* Header Band */}
      <section className="bg-surface-container-low border-b border-ink py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center gap-2 font-label text-label-md text-on-surface-variant hover:text-primary self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Location &amp; Contact • PIN {STORE_INFO.pinCode}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Find us on Saddipur Road, Jahangeerabad Raj
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">
              Open all seven days from 7:30 AM to 9:00 PM for counter pickup, doctor prescription
              fills, veterinary supplies, and local delivery across Barabanki.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Store Details & Schematic Map */}
      <section className="py-section border-b border-ink">
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Hours, Delivery */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-md bg-surface-container-low border border-ink p-6 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
                <div>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 rounded-full bg-success-container text-on-success-container px-3 py-0.5 font-label text-label-sm border border-success tabular-nums mb-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                    <span>{openNow ? 'Open Now' : 'Open Daily'} • {STORE_INFO.hoursShort}</span>
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                    {STORE_INFO.name}
                  </h2>
                  <p className="font-label text-label-sm text-secondary mt-0.5">
                    {STORE_INFO.hindiName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy store address"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-on-surface border border-outline-variant hover:border-ink hover:bg-surface-container transition-colors shrink-0 cursor-pointer"
                >
                  {addressCopied ? (
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-on-surface">Full Address</span>
                  <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                    {STORE_INFO.fullAddress}
                  </p>
                  {addressCopied && (
                    <span className="font-label text-label-sm text-success" role="status">
                      Address copied to clipboard.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-outline-variant">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-on-surface">Phone &amp; WhatsApp</span>
                  <a
                    href={STORE_INFO.phoneTel}
                    className="font-body text-body-md text-on-surface hover:text-primary tabular-nums"
                  >
                    {STORE_INFO.phoneFull}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-outline-variant">
                <Clock className="w-5 h-5 text-tertiary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex-1 flex flex-col gap-2">
                  <span className="font-title text-title-md text-on-surface">Opening Hours</span>
                  <dl className="grid grid-cols-2 gap-y-1.5 font-body text-body-sm text-on-surface-variant tabular-nums">
                    {OPENING_HOURS.map((row) => (
                      <div key={row.days} className="contents">
                        <dt>{row.days}</dt>
                        <dd className="text-right text-on-surface font-medium">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-wrap gap-3">
                <a
                  href={STORE_INFO.phoneTel}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-4 py-2.5 font-label text-label-lg border border-secondary hover:bg-ink hover:border-ink transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2.5 font-label text-label-lg border border-primary hover:bg-ink hover:border-ink transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Delivery Areas */}
            <div className="rounded-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-on-surface">
                  Home Delivery Coverage
                </h3>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Call or WhatsApp your list to confirm doorstep delivery timing for your area:
              </p>
              <ul className="divide-y divide-outline-variant border-y border-outline-variant">
                {DELIVERY_AREAS.map((area) => (
                  <li
                    key={area}
                    className="py-2.5 flex items-center justify-between font-body text-body-md text-on-surface"
                  >
                    <span>{area}</span>
                    <BadgeCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Storefront Photo & Directions Card */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-md border border-ink bg-surface-container-low p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded border border-outline-variant bg-surface-container">
                <ImageWithFallback
                  src={STORE_INFO.heroImageUrl}
                  alt={STORE_INFO.heroImageAlt}
                  fallbackVariant="store"
                  fallbackLabel="Prakash Medical Store • Saddipur Road"
                  className="w-full h-72 md:h-96 object-cover object-center"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
                <div>
                  <h3 className="font-title text-title-lg text-on-surface">
                    Prakash Medical Store — Storefront View
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Saddipur Road, Jahangeerabad Raj, Barabanki • PIN {STORE_INFO.pinCode}
                  </p>
                </div>

                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface text-on-surface px-5 py-2.5 font-label text-label-md border border-ink hover:bg-ink hover:text-on-primary transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Clean Architectural Road Guide Map */}
            <div className="rounded-md border border-ink bg-surface-container-low overflow-hidden">
              <div className="px-5 py-3 bg-primary-container border-b border-ink flex items-center justify-between gap-2">
                <span className="font-label text-label-md text-on-primary-container uppercase">
                  Area Route Reference
                </span>
                <span className="font-label text-label-sm text-on-primary-container tabular-nums">
                  Barabanki, UP 225203
                </span>
              </div>
              <div className="relative bg-surface p-6 md:p-8">
                <svg
                  viewBox="0 0 640 240"
                  role="img"
                  aria-label="Schematic road diagram showing Prakash Medical Store on Saddipur Road, Jahangeerabad Raj, Barabanki"
                  className="w-full h-auto block"
                >
                  <rect x="0" y="0" width="640" height="240" rx="8" fill="#F2F0ED" />
                  {/* Subtle town grid lines */}
                  <g stroke="#E4E2DF" strokeWidth="1.5">
                    <line x1="0" y1="60" x2="640" y2="60" />
                    <line x1="0" y1="180" x2="640" y2="180" />
                    <line x1="160" y1="0" x2="160" y2="240" />
                    <line x1="480" y1="0" x2="480" y2="240" />
                  </g>
                  {/* Secondary road */}
                  <path
                    d="M 180 240 L 180 120 L 290 120 L 290 0"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 180 240 L 180 120 L 290 120 L 290 0"
                    fill="none"
                    stroke="#C8C6C4"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  {/* Main Saddipur Road */}
                  <path
                    d="M 0 125 L 640 125"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="26"
                  />
                  <path
                    d="M 0 125 L 640 125"
                    fill="none"
                    stroke="#0E4DA4"
                    strokeWidth="2"
                    strokeDasharray="10 8"
                  />
                  {/* Road Labels */}
                  <text
                    x="36"
                    y="104"
                    fill="#474745"
                    fontFamily="Outfit, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    ← Towards Jahangeerabad Raj Market
                  </text>
                  <text
                    x="418"
                    y="156"
                    fill="#474745"
                    fontFamily="Outfit, sans-serif"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Saddipur Road → Darhara
                  </text>
                  <text
                    x="298"
                    y="28"
                    fill="#474745"
                    fontFamily="Outfit, sans-serif"
                    fontSize="11"
                    fontWeight="500"
                  >
                    Barabanki Link
                  </text>
                  {/* Store Pin */}
                  <circle cx="340" cy="125" r="22" fill="#FFEDEA" stroke="#C81E1E" strokeWidth="2" />
                  <circle cx="340" cy="125" r="7" fill="#C81E1E" />
                  <rect
                    x="252"
                    y="62"
                    width="176"
                    height="36"
                    rx="18"
                    fill="#12151C"
                  />
                  <text
                    x="340"
                    y="85"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Outfit, sans-serif"
                    fontSize="13"
                    fontWeight="600"
                  >
                    Prakash Medical Store
                  </text>
                  <line x1="340" y1="98" x2="340" y2="108" stroke="#12151C" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded WhatsApp Request Builder */}
      <section className="py-section bg-surface-container-low">
        <div className="max-w-4xl mx-auto px-page-margin">
          <WhatsAppOrderBuilder
            draft={draft}
            onDraftChange={onDraftChange}
            selectedCatalogItems={selectedCatalogItems}
            onRemoveCatalogItem={onRemoveCatalogItem}
            onClearCatalogItems={onClearCatalogItems}
            compact
          />
        </div>
      </section>
    </main>
  );
}
