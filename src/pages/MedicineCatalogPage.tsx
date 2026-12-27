import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Leaf,
  PawPrint,
  Pill,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CATALOG_ITEMS, STORE_INFO } from '../data/storeData';
import type { CategoryFilter, PageRoute } from '../types';

interface MedicineCatalogPageProps {
  initialCategory: CategoryFilter;
  selectedCatalogItems: string[];
  onToggleCatalogItem: (label: string) => void;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const CATALOG_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Stock' },
  { id: 'allopathic', label: 'Allopathic' },
  { id: 'ayurvedic', label: 'Ayurvedic' },
  { id: 'veterinary', label: 'Veterinary' },
  { id: 'wellness', label: 'Wellness & Support' },
];

export function MedicineCatalogPage({
  initialCategory,
  selectedCatalogItems,
  onToggleCatalogItem,
  onNavigate,
}: MedicineCatalogPageProps) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [query, setQuery] = useState('');
  const [rxOnly, setRxOnly] = useState<'all' | 'otc' | 'rx'>('all');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchRx =
        rxOnly === 'all' ||
        (rxOnly === 'otc' && !item.requiresPrescription) ||
        (rxOnly === 'rx' && item.requiresPrescription);
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.hindiName.toLowerCase().includes(q) ||
        item.subLabel.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q);
      return matchCat && matchRx && matchQuery;
    });
  }, [category, query, rxOnly]);

  const categoryStyle = (cat: 'allopathic' | 'ayurvedic' | 'veterinary' | 'wellness') => {
    switch (cat) {
      case 'allopathic':
        return {
          bar: 'bg-primary-container text-on-primary-container',
          icon: <Pill className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />,
          label: 'Allopathic',
        };
      case 'ayurvedic':
        return {
          bar: 'bg-tertiary-container text-on-tertiary-container',
          icon: <Leaf className="w-4 h-4 text-tertiary shrink-0" aria-hidden="true" />,
          label: 'Ayurvedic',
        };
      case 'veterinary':
        return {
          bar: 'bg-secondary-container text-on-secondary-container',
          icon: <PawPrint className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />,
          label: 'Veterinary',
        };
      case 'wellness':
        return {
          bar: 'bg-surface-container text-on-surface',
          icon: <Sparkles className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />,
          label: 'Wellness',
        };
    }
  };

  return (
    <main className="flex-1 bg-surface">
      {/* Page Intro */}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Medicines Directory • {STORE_INFO.hindiName}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Medicine &amp; Wellness Catalog
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
                Browse categories stocked daily on Saddipur Road. Add items to your WhatsApp
                request list and our counter will confirm stock and exact billing.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onNavigate('home', 'order')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg border border-primary hover:bg-ink hover:border-ink transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>
                  {selectedCatalogItems.length > 0
                    ? `Send List (${selectedCatalogItems.length})`
                    : 'Open WhatsApp Order Form'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="pt-4 border-t border-outline-variant flex flex-col gap-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
              <div className="relative flex-1 max-w-xl">
                <Search
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search medicines, tonics, Hindi name, or livestock care..."
                  aria-label="Search medicine catalog"
                  className="w-full rounded-full bg-surface border border-ink pl-10 pr-10 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'otc', 'rx'] as const).map((mode) => {
                  const labels = {
                    all: 'All Types',
                    otc: 'Over-the-Counter',
                    rx: 'Prescription Only',
                  };
                  const active = rxOnly === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setRxOnly(mode)}
                      className={`rounded-full px-3.5 py-2 font-label text-label-sm border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-primary bg-primary-container text-on-primary-container'
                          : 'border-outline-variant bg-surface text-on-surface-variant hover:border-ink hover:text-on-surface'
                      }`}
                    >
                      {labels[mode]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter catalog by category"
            >
              {CATALOG_TABS.map((tab) => {
                const isActive = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategory(tab.id)}
                    className={`rounded-full px-4 py-2 font-label text-label-md border transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-ink bg-ink text-on-primary'
                        : 'border-outline-variant bg-surface text-on-surface hover:border-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-label text-label-md text-on-surface-variant tabular-nums">
              Showing {filteredItems.length} of {CATALOG_ITEMS.length} stocked categories
            </p>
            <p className="inline-flex items-center gap-1.5 font-body text-body-sm text-on-surface-variant">
              <FileText className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>Prescription items require a doctor’s note at pickup or on WhatsApp.</span>
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-md bg-surface-container-low border border-outline-variant p-10 text-center flex flex-col items-center gap-4">
              <p className="font-headline text-headline-md text-on-surface">
                No matching items found
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                If you need a specific brand or tablet not listed here, send the name directly on
                WhatsApp—we keep extensive counter stock and arrange refills quickly.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                    setRxOnly('all');
                  }}
                  className="rounded-full bg-surface border border-ink px-5 py-2.5 font-label text-label-md text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  Reset filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'order')}
                  className="rounded-full bg-primary border border-primary px-5 py-2.5 font-label text-label-md text-on-primary hover:bg-ink hover:border-ink cursor-pointer"
                >
                  Request on WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredItems.map((item) => {
                const style = categoryStyle(item.category);
                const added = selectedCatalogItems.includes(item.name);

                return (
                  <article
                    key={item.id}
                    className="h-full flex flex-col rounded-md bg-surface-container-low border border-ink overflow-hidden"
                  >
                    <div
                      className={`px-5 py-2.5 ${style.bar} border-b border-ink flex items-center justify-between gap-2`}
                    >
                      <span className="inline-flex items-center gap-2 font-label text-label-sm uppercase">
                        {style.icon}
                        <span>{style.label}</span>
                      </span>
                      <span className="font-label text-label-sm tabular-nums">
                        {item.requiresPrescription ? 'Rx Required' : 'OTC'}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col gap-3 flex-1">
                      <div>
                        <h2 className="font-title text-title-lg text-on-surface">{item.name}</h2>
                        <p className="font-body text-body-sm text-secondary mt-0.5">
                          {item.hindiName}
                        </p>
                      </div>

                      <p className="font-body text-body-sm text-on-surface-variant flex-1">
                        {item.note}
                      </p>

                      <div className="pt-3 border-t border-outline-variant flex items-center justify-between gap-3">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {item.form}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleCatalogItem(item.name)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-label text-label-sm border transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                            added
                              ? 'bg-success-container text-on-success-container border-success'
                              : 'bg-surface text-on-surface border-ink hover:bg-ink hover:text-on-primary'
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add to list</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Reminder Card */}
          <div className="rounded-md bg-surface-container border border-ink p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1 max-w-2xl">
              <h3 className="font-headline text-headline-md text-on-surface">
                Have a handwritten doctor’s prescription?
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                You don’t need to search every medicine name. Prepare a quick request and attach
                your prescription photo directly in WhatsApp on {STORE_INFO.phoneFull}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home', 'order')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-6 py-3 font-label text-label-lg border border-secondary hover:bg-ink hover:border-ink transition-colors whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Prepare WhatsApp Request</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
