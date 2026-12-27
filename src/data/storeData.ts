import type {
  CatalogItem,
  FaqItem,
  PrimaryCategory,
  Testimonial,
  WellnessCategory,
} from '../types';

export const STORE_INFO = {
  name: 'Prakash Medical Store',
  hindiName: 'प्रकाश मेडिकल स्टोर',
  shortLocation: 'Jahangeerabad Raj',
  street: 'Saddipur Road, Jahangeerabad Raj',
  fullAddress:
    'Prakash Medical Store, Saddipur Road, Jahangeerabad Raj, Barabanki - 225203, Uttar Pradesh',
  pinCode: '225203',
  phoneDisplay: '94502 82576',
  phoneFull: '+91 94502 82576',
  phoneTel: 'tel:+919450282576',
  whatsappNumber: '919450282576',
  hoursShort: '7:30 AM – 9:00 PM',
  openHour: 7.5,
  closeHour: 21,
  rating: '4.0',
  ratingCount: 14,
  establishedYear: 2008,
  yearsInBusiness: 19,
  hindiBanner: 'सभी प्रकार की अंग्रेजी, आयुर्वेदिक एवं पशुओं की दवाएं उपलब्ध',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGx-bn0C_6xwY8I8B-VV5I8563l768nZaz2T3kv0BL3f0XHNttrocDQ4QySOjAx-3g33S65dmLxott3F4o1dqidMWgGZYHcrbm7LM4Jh9eS7R5hofrY-oqYYEshFqIb-KrFIpSvHczjtP_YuO8fb-MumeT2OfOxpxX2JV5v5WmQj0kJv1sDQEGbLBQf_6zpDFABirIzlJzjgOHARHaiI1PCfavqWJ4UkEF8TlunccLTHVmWGYSs4l86fJd',
  heroImageAlt:
    'Prakash Medical Store storefront on Saddipur Road, Jahangeerabad Raj, Barabanki',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Prakash+Medical+Store+Saddipur+Road+Jahangeerabad+Raj+Barabanki+225203',
} as const;

export const PRIMARY_CATEGORIES: PrimaryCategory[] = [
  {
    id: 'allopathic',
    index: '01',
    label: 'Allopathic',
    title: 'Allopathic Medicines',
    hindiSubtitle: 'अंग्रेजी दवाएं • Prescription & OTC',
    description:
      'Doctor-prescribed tablets, antibiotics, cough syrups, fever relief, and regular blood-pressure or diabetes refills.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA9wk-KlID4WxNQhsL0s40ja6QuFdRt6PD2dXSeSlXuDyPuN5uOPX60hnE2xELbMgxMzpZM5PpBNKzB-8qM5cdbknTG5pEF3dRt87iZcli2jkGZm0zfQH0IFui0BleJuvPdGNxCAuOh4TuQ9Vtzt-wTsoUAdWDRmI_bFigzopIjBHIfAIUU967lY9NLcSURYUzd6e5Bhuf-EOSJHKsH2onnmz2kMmFk7KfYgr0al9YhfKrGWH6GAogaKUM',
    imageAlt: 'Allopathic medicines, syrups, and bandages',
    headerBgClass: 'bg-primary-container',
    headerTextClass: 'text-on-primary-container',
    iconColorClass: 'text-primary',
  },
  {
    id: 'ayurvedic',
    index: '02',
    label: 'Ayurvedic',
    title: 'Ayurvedic & Herbal',
    hindiSubtitle: 'आयुर्वेदिक दवाएं • Traditional Care',
    description:
      'Authentic Ayurvedic tonics, digestive churans, joint balms, and herbal immunity formulations from trusted Indian brands.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5e8c493mNDCVv_VDcYP9TKDHUt4evXGbOFuN-efkQf3uUESXFn1_86WPLNYcM5FnJ2hJ4zZl6rRDbtTosR02eyBf_ldglGRufYXYIwNpcs4A2-pqjiwevvv0cIPWKfbu5r5i8INysZYThb-HFsVXoIpf7buMA4k-wu-gMlt3pwqrIPJbCvfDomTpZhZbvE2cFPomQ0UGIUi8UVAVPNwCdBomr8wePvhMDsnJ-HGIZOVoLHMcTkMl-JvI',
    imageAlt: 'Ayurvedic herbal tonics and natural remedies',
    headerBgClass: 'bg-tertiary-container',
    headerTextClass: 'text-on-tertiary-container',
    iconColorClass: 'text-tertiary',
  },
  {
    id: 'veterinary',
    index: '03',
    label: 'Veterinary',
    title: 'Veterinary Medicines',
    hindiSubtitle: 'पशुओं की दवाएं • Livestock & Pets',
    description:
      'Essential cattle, dairy livestock, and pet medicines including mineral mixtures, calcium tonics, and wound-care sprays.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgjkhReBB_n1PADS8uie2F4A9pfvvKS-vju355yzSBL43JGxjRWXhh6XLiFXhX8QNX0apLWKUbSHVWewLWoao_0rrBGBNakJVhMy9YlOoo3FJPB9HhudmfnofMBN4Jgbm6s6HTdVjyKzkp8tqMgCEI_tVH7pMSfT6CQWck5bWZR0gWef7YPg3zBKh1dx9z0fIB9qDiRKWlOvONtxeq1slS7XoX3O6OrNbK6cTEofQGZEBWobC20dgqJEQ',
    imageAlt: 'Veterinary medicines and livestock supplements',
    headerBgClass: 'bg-secondary-container',
    headerTextClass: 'text-on-secondary-container',
    iconColorClass: 'text-secondary',
  },
];

export const WELLNESS_CATEGORIES: WellnessCategory[] = [
  {
    id: 'vitamins',
    category: 'wellness',
    title: 'Vitamins & Immunity',
    description:
      'Antioxidant vitamins, multivitamin capsules, iron & calcium supplements, and energy restorers for all ages.',
    iconColorClass: 'text-primary',
  },
  {
    id: 'supports',
    category: 'wellness',
    title: 'Bandages & Body Supports',
    description:
      'Sterile gauze, crepe bandages, knee caps, lumbar support belts, ankle wraps, and antiseptic dressings.',
    iconColorClass: 'text-secondary',
  },
  {
    id: 'personal-care',
    category: 'wellness',
    title: 'Personal Care & Hygiene',
    description:
      'Everyday face washes, medicated soaps, lip balms, skin creams, deodorants, and family wellness essentials.',
    iconColorClass: 'text-tertiary',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'allo-fever',
    name: 'Fever & Pain Relief Tablets',
    hindiName: 'बुखार और दर्द की गोलियां',
    category: 'allopathic',
    subLabel: 'Allopathic • OTC & Prescribed',
    form: 'Strip / 10–15 tablets',
    requiresPrescription: false,
    note: 'Paracetamol, analgesic & antipyretic brands available. Confirm exact strength with counter.',
  },
  {
    id: 'allo-cough',
    name: 'Cough & Cold Syrups',
    hindiName: 'खांसी और जुकाम का सिरप',
    category: 'allopathic',
    subLabel: 'Allopathic • Adult & Pediatric',
    form: 'Bottle / 100 ml',
    requiresPrescription: false,
    note: 'Dry cough, wet cough, and herbal-blend syrups stocked daily.',
  },
  {
    id: 'allo-antibiotics',
    name: 'Prescribed Antibiotics',
    hindiName: 'डॉक्टर द्वारा लिखी एंटीबायोटिक',
    category: 'allopathic',
    subLabel: 'Allopathic • Prescription Required',
    form: 'Strip / Suspension',
    requiresPrescription: true,
    note: 'Dispensed only against a valid doctor’s prescription. Share photo on WhatsApp.',
  },
  {
    id: 'allo-bp-sugar',
    name: 'Blood Pressure & Diabetes Refills',
    hindiName: 'बीपी और शुगर की नियमित दवाएं',
    category: 'allopathic',
    subLabel: 'Allopathic • Monthly Refills',
    form: 'Monthly strip packs',
    requiresPrescription: true,
    note: 'Regular chronic-care refills stocked for Jahangeerabad Raj families.',
  },
  {
    id: 'allo-gastric',
    name: 'Acidity & Digestive Relief',
    hindiName: 'गैस और एसिडिटी की दवा',
    category: 'allopathic',
    subLabel: 'Allopathic • OTC',
    form: 'Tablets / Antacid gel / Sachets',
    requiresPrescription: false,
    note: 'Fast-acting antacid syrups, ORS packets, and digestive capsules.',
  },
  {
    id: 'allo-drops',
    name: 'Eye, Ear & Nasal Drops',
    hindiName: 'आंख, कान और नाक की ड्रॉप',
    category: 'allopathic',
    subLabel: 'Allopathic • Sterile Care',
    form: 'Dropper bottle / 5–10 ml',
    requiresPrescription: true,
    note: 'Lubricating drops, saline nasal sprays, and prescribed ophthalmic solutions.',
  },
  {
    id: 'ayur-liver',
    name: 'Ayurvedic Liver & Digestive Tonics',
    hindiName: 'आयुर्वेदिक लिवर और पाचन टॉनिक',
    category: 'ayurvedic',
    subLabel: 'Ayurvedic • Herbal',
    form: 'Bottle / 200–450 ml',
    requiresPrescription: false,
    note: 'Traditional liver care syrups, appetizer tonics, and gentle herbal cleansers.',
  },
  {
    id: 'ayur-churan',
    name: 'Digestive Churans & Triphala',
    hindiName: 'पाचन चूर्ण एवं त्रिफला',
    category: 'ayurvedic',
    subLabel: 'Ayurvedic • Traditional Care',
    form: 'Jar / 100–250 g',
    requiresPrescription: false,
    note: 'Trusted Indian Ayurvedic brands for everyday digestion and relief.',
  },
  {
    id: 'ayur-balm',
    name: 'Joint & Muscle Relief Oils / Balms',
    hindiName: 'जोड़ों और मांसपेशियों का दर्द तेल',
    category: 'ayurvedic',
    subLabel: 'Ayurvedic • External Use',
    form: 'Bottle / Tube / Balm',
    requiresPrescription: false,
    note: 'Warm herbal liniments, pain relief oils, and soothing ointments.',
  },
  {
    id: 'ayur-immunity',
    name: 'Chyawanprash & Immunity Boosters',
    hindiName: 'च्यवनप्राश और इम्यूनिटी टॉनिक',
    category: 'ayurvedic',
    subLabel: 'Ayurvedic • Family Wellness',
    form: 'Jar / 500 g – 1 kg',
    requiresPrescription: false,
    note: 'Seasonal herbal immunity formulations suitable for children and adults.',
  },
  {
    id: 'vet-mineral',
    name: 'Livestock Mineral Mixture',
    hindiName: 'पशु मिनरल मिक्सचर',
    category: 'veterinary',
    subLabel: 'Veterinary • Cattle & Dairy',
    form: 'Pack / 1 kg – 5 kg',
    requiresPrescription: false,
    note: 'Chelated mineral blends supporting milk yield, appetite, and overall cattle health.',
  },
  {
    id: 'vet-calcium',
    name: 'Liquid Calcium Tonic for Cattle',
    hindiName: 'पशुओं के लिए कैल्शियम टॉनिक',
    category: 'veterinary',
    subLabel: 'Veterinary • Livestock Supplement',
    form: 'Jerrycan / 1 L – 5 L',
    requiresPrescription: false,
    note: 'Enriched calcium & vitamin supplements for cows and buffaloes.',
  },
  {
    id: 'vet-wound',
    name: 'Veterinary Wound Spray & Antiseptic',
    hindiName: 'पशु घाव स्प्रे एवं एंटीसेप्टिक',
    category: 'veterinary',
    subLabel: 'Veterinary • First-Aid',
    form: 'Spray can / Ointment',
    requiresPrescription: false,
    note: 'Herbal & medicated fly-repellent sprays and dressing ointments for livestock and pets.',
  },
  {
    id: 'vet-deworm',
    name: 'Deworming & Pet Care Medicines',
    hindiName: 'कृमिनाशक एवं पालतू पशु दवाएं',
    category: 'veterinary',
    subLabel: 'Veterinary • Livestock & Pets',
    form: 'Bolus / Suspension / Tablet',
    requiresPrescription: true,
    note: 'Veterinary-advised deworming bolus, suspensions, and tick/flea control.',
  },
  {
    id: 'well-vitamins',
    name: 'Multivitamin & Antioxidant Capsules',
    hindiName: 'मल्टीविटामिन और कैल्शियम',
    category: 'wellness',
    subLabel: 'Vitamins & Immunity',
    form: 'Strip / Bottle',
    requiresPrescription: false,
    note: 'Daily multivitamins, vitamin C, iron, folic acid, and calcium supplements.',
  },
  {
    id: 'well-bandage',
    name: 'Crepe Bandages & Sterile Gauze',
    hindiName: 'क्रेप बैंडेज और पट्टी',
    category: 'wellness',
    subLabel: 'Bandages & Body Supports',
    form: 'Roll / Assorted sizes',
    requiresPrescription: false,
    note: 'Elastic crepe rolls, sterile cotton, adhesive plasters, and antiseptic liquid.',
  },
  {
    id: 'well-supports',
    name: 'Knee Caps & Lumbar Support Belts',
    hindiName: 'नी कैप और कमर बेल्ट',
    category: 'wellness',
    subLabel: 'Bandages & Body Supports',
    form: 'Single / S, M, L, XL',
    requiresPrescription: false,
    note: 'Orthopedic knee supports, ankle wraps, wrist binders, and back belts.',
  },
  {
    id: 'well-personal',
    name: 'Medicated Soaps, Creams & Face Wash',
    hindiName: 'मेडिकेटेड साबुन, क्रीम और फेसवॉश',
    category: 'wellness',
    subLabel: 'Personal Care & Hygiene',
    form: 'Bar / Tube / Bottle',
    requiresPrescription: false,
    note: 'Antifungal soaps, gentle cleansers, lip balms, skin moisturizers, and hygiene items.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'review-ramesh',
    tag: 'Regular Refills',
    tagColorClass: 'text-primary',
    rating: '5.0 ★',
    quote:
      '“My parents’ monthly blood pressure and diabetes medicines are always in stock here. They explain every dose clearly and never rush.”',
    name: 'Ramesh Chandra Verma',
    location: 'Jahangeerabad Raj',
  },
  {
    id: 'review-sunita',
    tag: 'Ayurvedic & OTC',
    tagColorClass: 'text-secondary',
    rating: '4.0 ★',
    quote:
      '“Very helpful when you need Ayurvedic tonics or cough syrups in the evening. Being open till 9 PM all week makes it reliable for families.”',
    name: 'Sunita Devi',
    location: 'Saddipur Road',
  },
  {
    id: 'review-mahendra',
    tag: 'Veterinary & WhatsApp',
    tagColorClass: 'text-on-tertiary-container',
    rating: '5.0 ★',
    quote:
      '“Best store nearby for both human and livestock medicines. Sending our list on WhatsApp saves a lot of waiting time.”',
    name: 'Mahendra Yadav',
    location: 'Darhara, Barabanki',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-rx',
    question: 'Do I need a doctor’s prescription to buy medicine?',
    answer:
      'Prescription-only medications require a valid doctor’s prescription. Over-the-counter items, vitamins, bandages, Ayurvedic tonics, and personal care products can be purchased directly at the counter.',
  },
  {
    id: 'faq-delivery',
    question: 'Does Prakash Medical Store provide home delivery?',
    answer:
      'Yes, home delivery is available in Jahangeerabad Raj and nearby areas. Use the WhatsApp request form above or call the store to confirm medicine availability and delivery timing.',
  },
  {
    id: 'faq-products',
    question: 'What products besides medicines are available?',
    answer:
      'Alongside Allopathic, Ayurvedic, and Veterinary medicines, we stock antioxidant vitamins, bandages, body support wraps, face wash, creams, soaps, lip balm, and daily hygiene essentials.',
  },
  {
    id: 'faq-sunday',
    question: 'Is the store open on Sundays?',
    answer:
      'Yes. Prakash Medical Store is open all 7 days of the week, Monday through Sunday, from 7:30 AM to 9:00 PM.',
    tabularNums: true,
  },
];

export const DELIVERY_AREAS = [
  'Saddipur Road',
  'Jahangeerabad Raj',
  'Darhara',
  'Nearby Barabanki Villages',
];

export const OPENING_HOURS = [
  { days: 'Monday – Friday', hours: '7:30 AM – 9:00 PM' },
  { days: 'Saturday', hours: '7:30 AM – 9:00 PM' },
  { days: 'Sunday', hours: '7:30 AM – 9:00 PM' },
];

export function isStoreOpenIST(now: Date = new Date()): boolean {
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440; // IST is UTC+5:30
  const openMinutes = STORE_INFO.openHour * 60;
  const closeMinutes = STORE_INFO.closeHour * 60;
  return istMinutes >= openMinutes && istMinutes < closeMinutes;
}

export function buildWhatsAppMessage(draft: {
  name: string;
  phone: string;
  area: string;
  items: string;
  fulfillment: 'Home Delivery' | 'Store Pickup';
}): string {
  const name = draft.name.trim() || 'Customer';
  const phone = draft.phone.trim() || 'Not provided';
  const area = draft.area.trim() || 'Jahangeerabad Raj';
  const items = draft.items.trim() || 'Medicine inquiry';
  return `Namaste Prakash Medical Store,\nName: ${name}\nMobile: ${phone}\nType: ${draft.fulfillment}\nArea: ${area}\nRequest:\n${items}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
