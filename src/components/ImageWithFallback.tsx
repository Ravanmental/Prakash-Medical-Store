import { useState } from 'react';
import { Leaf, PawPrint, Pill, Store } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'store' | 'allopathic' | 'ayurvedic' | 'veterinary';
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackVariant = 'store',
  fallbackLabel,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!failed && src) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const variantStyles = {
    store: {
      bg: 'bg-primary-container',
      iconColor: 'text-primary',
      Icon: Store,
      defaultLabel: 'Prakash Medical Store',
    },
    allopathic: {
      bg: 'bg-primary-container',
      iconColor: 'text-primary',
      Icon: Pill,
      defaultLabel: 'Allopathic Medicines',
    },
    ayurvedic: {
      bg: 'bg-tertiary-container',
      iconColor: 'text-tertiary',
      Icon: Leaf,
      defaultLabel: 'Ayurvedic & Herbal',
    },
    veterinary: {
      bg: 'bg-secondary-container',
      iconColor: 'text-secondary',
      Icon: PawPrint,
      defaultLabel: 'Veterinary Medicines',
    },
  }[fallbackVariant];

  const Icon = variantStyles.Icon;

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${variantStyles.bg} ${className}`}
    >
      <div className="w-14 h-14 rounded-full bg-surface border border-outline-variant flex items-center justify-center">
        <Icon className={`w-7 h-7 ${variantStyles.iconColor}`} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <span className="font-label text-label-md text-on-surface">
        {fallbackLabel || variantStyles.defaultLabel}
      </span>
    </div>
  );
}
