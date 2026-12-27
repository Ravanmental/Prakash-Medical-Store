import { type FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, Phone, Send, Trash2 } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  STORE_INFO,
} from '../data/storeData';
import type { OrderDraft } from '../types';

interface WhatsAppOrderBuilderProps {
  draft: OrderDraft;
  onDraftChange: (next: OrderDraft) => void;
  selectedCatalogItems: string[];
  onRemoveCatalogItem: (label: string) => void;
  onClearCatalogItems: () => void;
  compact?: boolean;
}

export function WhatsAppOrderBuilder({
  draft,
  onDraftChange,
  selectedCatalogItems,
  onRemoveCatalogItem,
  onClearCatalogItems,
  compact = false,
}: WhatsAppOrderBuilderProps) {
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = buildWhatsAppMessage(draft);
    setPreviewMessage(message);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!previewMessage) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(previewMessage).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`rounded-md bg-surface border border-ink ${
        compact ? 'p-5 md:p-6' : 'p-6 md:p-8'
      } flex flex-col gap-6`}
    >
      <div className="flex flex-col gap-2 pb-4 border-b border-outline-variant">
        <span className="font-label text-label-md text-secondary uppercase">
          Fast Home Delivery &amp; Pickup
        </span>
        <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
          Build a WhatsApp medicine request
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Type your medicine names or mention that you have a doctor’s prescription—we will prepare
          your message so you can send it straight to our counter.
        </p>
      </div>

      {/* Selected quick-add chips from Medicine Catalog */}
      {selectedCatalogItems.length > 0 && (
        <div className="rounded bg-primary-container border border-outline-variant p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-on-primary-container">
              Added from Medicines Catalog ({selectedCatalogItems.length})
            </span>
            <button
              type="button"
              onClick={onClearCatalogItems}
              className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:text-ink underline underline-offset-2 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear list</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedCatalogItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onRemoveCatalogItem(item)}
                title={`Remove ${item}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface text-on-surface border border-ink px-3 py-1 font-label text-label-sm hover:bg-secondary-container hover:border-secondary transition-colors cursor-pointer"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-secondary font-semibold">
                  ×
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Your name</span>
            <input
              id="order-name"
              type="text"
              value={draft.name}
              onChange={(e) => onDraftChange({ ...draft, name: e.target.value })}
              placeholder="e.g. Suresh Tiwari"
              className="w-full rounded bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-md text-on-surface">Mobile number</span>
            <div className="relative flex items-center">
              <Phone
                className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="order-phone"
                type="tel"
                value={draft.phone}
                onChange={(e) => onDraftChange({ ...draft, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                inputMode="numeric"
                className="w-full rounded bg-surface-container-low border border-outline-variant pl-10 pr-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary tabular-nums"
              />
            </div>
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">
            Area or village (for delivery)
          </span>
          <input
            id="order-area"
            type="text"
            value={draft.area}
            onChange={(e) => onDraftChange({ ...draft, area: e.target.value })}
            placeholder="e.g. Saddipur Road, Jahangeerabad Raj"
            className="w-full rounded bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">
            Medicines needed (or prescription note)
          </span>
          <textarea
            id="order-items"
            rows={3}
            value={draft.items}
            onChange={(e) => onDraftChange({ ...draft, items: e.target.value })}
            placeholder="e.g. 1. Dolo 650 (2 strips), 2. Cough Syrup 100ml, 3. Will share prescription photo on WhatsApp"
            className="w-full rounded bg-surface-container-low border border-outline-variant px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="fulfillment"
                value="Home Delivery"
                checked={draft.fulfillment === 'Home Delivery'}
                onChange={() => onDraftChange({ ...draft, fulfillment: 'Home Delivery' })}
                className="w-4 h-4 accent-primary"
              />
              <span className="font-label text-label-md text-on-surface">Home Delivery</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="fulfillment"
                value="Store Pickup"
                checked={draft.fulfillment === 'Store Pickup'}
                onChange={() => onDraftChange({ ...draft, fulfillment: 'Store Pickup' })}
                className="w-4 h-4 accent-primary"
              />
              <span className="font-label text-label-md text-on-surface">Store Pickup</span>
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg border border-primary hover:bg-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Prepare WhatsApp Message</span>
          </button>
        </div>
      </form>

      {/* Live Preview Box */}
      {previewMessage && (
        <div
          role="region"
          aria-label="Prepared WhatsApp message"
          className="rounded border border-success bg-success-container p-4 flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-md text-on-success-container tabular-nums">
              Ready to send to {STORE_INFO.phoneFull}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-success-container underline underline-offset-2 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy message</span>
                </>
              )}
            </button>
          </div>

          <p className="font-body text-body-sm text-on-success-container whitespace-pre-line">
            {previewMessage}
          </p>

          <a
            href={buildWhatsAppUrl(previewMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-on-success-container underline underline-offset-2 hover:text-ink self-start"
          >
            <span>Send on WhatsApp Now</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
