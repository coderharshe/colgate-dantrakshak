import { FAQItem, IngredientNote, PackSize, ProductAngle, ProductBenefit } from '@/types';

export const PRODUCT_DATA = {
  id: 'colgate-super-rakshak-toothpowder',
  name: 'Colgate Super Rakshak Toothpowder',
  tagline: 'Traditional strength. Everyday confidence.',
  brand: 'Colgate',
  imageUrl: '/images/colgate-super-rakshak.jpg',
  shortDescription:
    'Rooted in the everyday trust of Indian neighbourhood kirana shelves, Colgate Super Rakshak Toothpowder is enriched with Calcium + Minerals for stronger, healthier teeth.',
  overview:
    'Across generations in India, oral care has started at the local kirana store—where families reach for the iconic red Colgate tin they know by heart. Colgate Super Rakshak Toothpowder combines Calcium + Minerals with anti-cavity protection for stronger, healthier teeth.',
  howToUse: [
    'Pour a small amount of Colgate Super Rakshak Toothpowder onto your palm or directly onto a wet, soft-bristled toothbrush.',
    'Brush gently across all tooth surfaces—outer, inner, and chewing areas—for at least 2 minutes.',
    'Use twice daily, morning and before bedtime, or as directed by a dentist.',
    'Rinse thoroughly with water and close the red top cap tightly after every use to keep the powder dry.',
  ],
  benefits: [
    {
      id: 'calcium-minerals',
      title: 'Calcium + Minerals Formula',
      description:
        'Enriched with Calcium Carbonate and mineral actives to help clean, polish, and strengthen tooth enamel.',
      iconName: 'shield',
    },
    {
      id: 'cavity-defense',
      title: 'Anti-Cavity Protection',
      description:
        'Contains fluoride (Sodium Monofluorophosphate) to help defend teeth against everyday cavity-causing acids.',
      iconName: 'sparkles',
    },
    {
      id: 'vegetarian',
      title: '100% Vegetarian',
      description:
        'Certified 100% vegetarian formulation (green-dot mark on pack), trusted by Indian households.',
      iconName: 'leaf',
    },
    {
      id: 'kirana-heritage',
      title: 'Iconic Tin Canister',
      description:
        'Signature red-and-white Colgate Super Rakshak tin designed for dry, long-lasting shelf freshness.',
      iconName: 'award',
    },
  ] satisfies ProductBenefit[],
  packSizes: [
    {
      id: 'pack-50g',
      weight: '50g',
      label: '50g Travel / Starter Tin',
      sku: 'COL-SR-050',
      verifiedPriceInr: 40,
      priceDisplay: '₹40',
      availability: 'in_stock',
    },
    {
      id: 'pack-100g',
      weight: '100g',
      label: '100g Everyday Family Tin',
      sku: 'COL-SR-100',
      verifiedPriceInr: 76,
      priceDisplay: '₹76',
      availability: 'in_stock',
    },
    {
      id: 'pack-200g',
      weight: '200g',
      label: '200g Value Saver Tin',
      sku: 'COL-SR-200',
      verifiedPriceInr: 135,
      priceDisplay: '₹135',
      availability: 'in_stock',
    },
  ] satisfies PackSize[],
  angles: [
    {
      id: 'front',
      label: 'Front Tin',
      caption: 'Iconic Colgate Super Rakshak red-and-white 200g canister with Calcium + Minerals badge.',
      rotationY: 0,
      rotationX: 0.08,
    },
    {
      id: 'top',
      label: 'Top Cap View',
      caption: 'Signature red contoured shoulder and twist/flip dispenser cap.',
      rotationY: 0.4,
      rotationX: 0.65,
    },
    {
      id: 'side',
      label: 'Side Profile',
      caption: 'Ergonomic oval-cylinder tin profile with metallic base rim.',
      rotationY: Math.PI / 2 - 0.15,
      rotationX: 0.08,
    },
    {
      id: 'back',
      label: 'Back Information',
      caption: 'Ingredients, usage directions, and 100% Vegetarian declaration.',
      rotationY: Math.PI,
      rotationX: 0.08,
    },
  ] satisfies ProductAngle[],
  ingredientsNote:
    'Key ingredients for Colgate Super Rakshak Toothpowder (always verify batch-specific details on the physical tin):',
  ingredients: [
    {
      name: 'Calcium Carbonate',
      role: 'Mild Abrasive & Polishing Base',
      verificationStatus: 'standard_oral_care',
      note: 'Helps gently clean, polish teeth, and remove plaque and surface stains.',
    },
    {
      name: 'Sodium Monofluorophosphate',
      role: 'Fluoride Anti-Cavity Active',
      verificationStatus: 'standard_oral_care',
      note: 'Helps strengthen tooth enamel and provide daily anti-cavity protection.',
    },
    {
      name: 'Sodium Lauryl Sulphate (SLS)',
      role: 'Foaming & Dispersion Agent',
      verificationStatus: 'standard_oral_care',
      note: 'Helps spread the toothpowder evenly across teeth and gums during brushing.',
    },
    {
      name: 'Sodium Saccharin & Mint Flavour',
      role: 'Taste & Freshness',
      verificationStatus: 'standard_oral_care',
      note: 'Provides a clean, refreshing taste; check your tin for exact batch declarations.',
    },
  ] satisfies IngredientNote[],
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-usage-daily',
    category: 'Usage',
    question: 'How do I use Colgate Super Rakshak Toothpowder?',
    answer:
      'Pour a small amount onto your palm or a wet soft-bristled toothbrush, brush thoroughly for 2 minutes twice daily, and rinse well. Keep the cap closed tightly to prevent moisture.',
  },
  {
    id: 'faq-ingredients-verify',
    category: 'Ingredients',
    question: 'What are the key ingredients in Colgate Super Rakshak Toothpowder?',
    answer:
      'It is formulated with Calcium Carbonate, Sodium Monofluorophosphate (fluoride), Sodium Lauryl Sulphate, Sodium Saccharin, and refreshing mint flavouring. It is 100% vegetarian.',
  },
  {
    id: 'faq-price-mrp',
    category: 'Purchase',
    question: 'What are the available pack sizes and typical prices?',
    answer:
      'Colgate Super Rakshak Toothpowder is available in 50g (approx. ₹40), 100g (approx. ₹76), and 200g (approx. ₹135) tins. Final MRP is printed on the physical tin.',
  },
  {
    id: 'faq-pack-sizes',
    category: 'Packaging',
    question: 'Why does it come in a red tin canister?',
    answer:
      'The rigid oval tin with a tight-fitting red cap protects the dry toothpowder from humidity in Indian bathrooms while making it easy to dispense.',
  },
  {
    id: 'faq-availability',
    category: 'Availability',
    question: 'Can I buy this both at local kirana stores and online?',
    answer:
      'Yes. You can add your preferred tin size (50g, 100g, or 200g) to your bag here and proceed to checkout, or pick it up from your neighbourhood kirana store.',
  },
  {
    id: 'faq-children',
    category: 'Usage',
    question: 'Is it suitable for children?',
    answer:
      'For children under 6 years of age, use a small amount under adult supervision to minimize swallowing, and consult a dentist if needed.',
  },
];
