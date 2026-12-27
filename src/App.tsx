import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { LocationContactPage } from './pages/LocationContactPage';
import { MedicineCatalogPage } from './pages/MedicineCatalogPage';
import type { CategoryFilter, OrderDraft, PageRoute } from './types';

const DRAFT_STORAGE_KEY = 'pms_whatsapp_draft_v1';
const ITEMS_STORAGE_KEY = 'pms_catalog_selection_v1';

const DEFAULT_DRAFT: OrderDraft = {
  name: '',
  phone: '',
  area: '',
  items: '',
  fulfillment: 'Home Delivery',
};

function loadInitialDraft(): OrderDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<OrderDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      area: typeof parsed.area === 'string' ? parsed.area : '',
      items: typeof parsed.items === 'string' ? parsed.items : '',
      fulfillment:
        parsed.fulfillment === 'Store Pickup' ? 'Store Pickup' : 'Home Delivery',
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

function loadInitialSelection(): string[] {
  try {
    const raw = window.localStorage.getItem(ITEMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'catalog') return 'catalog';
  if (hash === 'location') return 'location';
  return 'home';
}

function mergeItemsIntoTextarea(
  currentText: string,
  itemLabel: string,
  action: 'add' | 'remove'
): string {
  const lines = currentText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (action === 'add') {
    const exists = lines.some((l) => l.toLowerCase().includes(itemLabel.toLowerCase()));
    if (!exists) {
      lines.push(`- ${itemLabel}`);
    }
    return lines.join('\n');
  }

  return lines
    .filter((l) => l.replace(/^[-•*\d.)\s]+/, '').trim().toLowerCase() !== itemLabel.toLowerCase())
    .join('\n');
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [catalogInitialCategory, setCatalogInitialCategory] =
    useState<CategoryFilter>('all');
  const [draft, setDraft] = useState<OrderDraft>(() => loadInitialDraft());
  const [selectedCatalogItems, setSelectedCatalogItems] = useState<string[]>(() =>
    loadInitialSelection()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [draft]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ITEMS_STORAGE_KEY,
        JSON.stringify(selectedCatalogItems)
      );
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [selectedCatalogItems]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromHash();
      setRoute(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (
    nextRoute: PageRoute,
    hash?: string,
    category?: CategoryFilter
  ) => {
    if (category) {
      setCatalogInitialCategory(category);
    }
    setRoute(nextRoute);

    if (nextRoute === 'home') {
      const targetHash = hash ? `#${hash}` : '';
      window.history.replaceState(null, '', targetHash || window.location.pathname);
      window.requestAnimationFrame(() => {
        if (hash && hash !== 'top') {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      window.history.replaceState(null, '', `#${nextRoute}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleCatalogItem = (label: string) => {
    const isSelected = selectedCatalogItems.includes(label);
    const nextList = isSelected
      ? selectedCatalogItems.filter((item) => item !== label)
      : [...selectedCatalogItems, label];
    setSelectedCatalogItems(nextList);
    setDraft((currentDraft) => ({
      ...currentDraft,
      items: mergeItemsIntoTextarea(
        currentDraft.items,
        label,
        isSelected ? 'remove' : 'add'
      ),
    }));
  };

  const handleRemoveCatalogItem = (label: string) => {
    setSelectedCatalogItems((prev) => prev.filter((item) => item !== label));
    setDraft((currentDraft) => ({
      ...currentDraft,
      items: mergeItemsIntoTextarea(currentDraft.items, label, 'remove'),
    }));
  };

  const handleClearCatalogItems = () => {
    const toRemove = selectedCatalogItems;
    setSelectedCatalogItems([]);
    setDraft((currentDraft) => {
      let updatedText = currentDraft.items;
      toRemove.forEach((label) => {
        updatedText = mergeItemsIntoTextarea(updatedText, label, 'remove');
      });
      return { ...currentDraft, items: updatedText };
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        currentRoute={route}
        onNavigate={(nextRoute, hash) => handleNavigate(nextRoute, hash)}
        draftItemCount={selectedCatalogItems.length}
      />

      {route === 'home' && (
        <HomePage
          draft={draft}
          onDraftChange={setDraft}
          selectedCatalogItems={selectedCatalogItems}
          onRemoveCatalogItem={handleRemoveCatalogItem}
          onClearCatalogItems={handleClearCatalogItems}
          onNavigate={handleNavigate}
        />
      )}

      {route === 'catalog' && (
        <MedicineCatalogPage
          key={catalogInitialCategory}
          initialCategory={catalogInitialCategory}
          selectedCatalogItems={selectedCatalogItems}
          onToggleCatalogItem={handleToggleCatalogItem}
          onNavigate={(nextRoute, hash) => handleNavigate(nextRoute, hash)}
        />
      )}

      {route === 'location' && (
        <LocationContactPage
          draft={draft}
          onDraftChange={setDraft}
          selectedCatalogItems={selectedCatalogItems}
          onRemoveCatalogItem={handleRemoveCatalogItem}
          onClearCatalogItems={handleClearCatalogItems}
          onNavigate={(nextRoute, hash) => handleNavigate(nextRoute, hash)}
        />
      )}

      <Footer onNavigate={(nextRoute, hash) => handleNavigate(nextRoute, hash)} />
    </div>
  );
}
