export type PageRoute = 'home' | 'catalog' | 'location';

export type CategoryFilter =
  | 'all'
  | 'allopathic'
  | 'ayurvedic'
  | 'veterinary'
  | 'wellness';

export type WellnessSubCategory =
  | 'vitamins'
  | 'supports'
  | 'personal-care';

export interface PrimaryCategory {
  id: 'allopathic' | 'ayurvedic' | 'veterinary';
  index: string;
  label: string;
  title: string;
  hindiSubtitle: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  headerBgClass: string;
  headerTextClass: string;
  iconColorClass: string;
}

export interface WellnessCategory {
  id: WellnessSubCategory;
  category: 'wellness';
  title: string;
  description: string;
  iconColorClass: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  hindiName: string;
  category: 'allopathic' | 'ayurvedic' | 'veterinary' | 'wellness';
  subLabel: string;
  form: string;
  requiresPrescription: boolean;
  note: string;
}

export interface Testimonial {
  id: string;
  tag: string;
  tagColorClass: string;
  rating: string;
  quote: string;
  name: string;
  location: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tabularNums?: boolean;
}

export interface OrderDraft {
  name: string;
  phone: string;
  area: string;
  items: string;
  fulfillment: 'Home Delivery' | 'Store Pickup';
}
