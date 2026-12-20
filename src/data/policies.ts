import { PolicyDocument } from '@/types';

export const POLICY_DOCUMENTS: Record<string, PolicyDocument> = {
  'about-us': {
    slug: 'about-us',
    title: 'About Us',
    subtitle: 'Celebrating the enduring bond between Indian neighbourhood kirana shops and everyday oral care.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Our Story & Heritage',
        body: [
          'For decades, the local Indian kirana shop has been more than a retail counter—it has been a cornerstone of neighbourhood trust, familiar faces, and reliable daily essentials.',
          'This digital experience pays tribute to that warmth while presenting Colgate Power Dant Raksh with modern clarity, accurate product information, and a seamless online shopping flow.',
        ],
      },
      {
        heading: 'Commitment to Accuracy',
        body: [
          'We believe brand trust begins with transparency. All product descriptions, packaging details, and pricing fields are structured to reflect verified packaging and authorized catalog data only—never unverified claims or synthetic reviews.',
        ],
      },
    ],
  },
  'contact-us': {
    slug: 'contact-us',
    title: 'Contact Us',
    subtitle: 'Reach our support team for order queries, retail partnerships, or product questions.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Consumer Support',
        body: [
          'For questions regarding orders placed through this storefront, shipping status, or returns, please reach out via our official support channels.',
          'Support Hours: Monday to Saturday, 9:30 AM – 6:30 PM IST.',
          'Email: care@dantraksh-store.example (configure with your production support email before launch).',
        ],
      },
      {
        heading: 'Packaging & Product Queries',
        body: [
          'For batch-specific quality or ingredient questions, please keep the 12-digit batch code and manufacturing date printed on the crimp or carton flap handy when contacting consumer care.',
        ],
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'How we collect, protect, and use your information during browsing and checkout.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: [
          'When you add items to your cart or submit a checkout request, we collect only the details necessary to fulfill your order—such as your name, delivery address, phone number, and email address.',
          'Cart contents are stored locally in your browser via localStorage so your selection persists across page reloads.',
        ],
      },
      {
        heading: 'Payment Security',
        body: [
          'Online payments are designed to be processed exclusively through PCI-DSS compliant payment gateways (such as Razorpay, PayU, or Stripe). We do not store raw card numbers, CVVs, or UPI PINs on our servers.',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms and Conditions',
    subtitle: 'Guidelines governing the use of this website and purchase of oral-care products.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Use of Website',
        body: [
          'By accessing this website, you agree to use it solely for lawful personal browsing and purchasing purposes. All trademarks, logos, and brand names remain the property of their respective owners.',
        ],
      },
      {
        heading: 'Pricing & Availability',
        body: [
          'All orders are subject to stock availability and verification of final MRP printed on the physical product carton.',
        ],
      },
    ],
  },
  'shipping-policy': {
    slug: 'shipping-policy',
    title: 'Shipping Policy',
    subtitle: 'Delivery timelines, serviceability, and packaging standards across India.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Dispatch & Delivery',
        body: [
          'Orders are typically dispatched within 24–48 business hours of confirmation through trusted domestic courier partners.',
          'Standard delivery timelines range from 2–5 business days for metro cities and 4–7 business days for non-metro pin codes.',
        ],
      },
      {
        heading: 'Order Tracking',
        body: [
          'Once dispatched, tracking details are sent to your registered email address and mobile number.',
        ],
      },
    ],
  },
  'return-and-refund-policy': {
    slug: 'return-and-refund-policy',
    title: 'Return and Refund Policy',
    subtitle: 'Fair, hygienic return guidelines for oral-care products.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Eligibility',
        body: [
          'For hygiene and consumer safety, oral-care products are eligible for return or replacement only if the outer seal is intact and unopened, or if you received a damaged, defective, or incorrect item.',
          'Please report damaged or wrong deliveries within 48 hours of receipt with clear photos of the outer carton and shipping label.',
        ],
      },
      {
        heading: 'Refund Processing',
        body: [
          'Approved refunds are credited back to the original payment method within 5–7 business days after quality inspection.',
        ],
      },
    ],
  },
  'cancellation-policy': {
    slug: 'cancellation-policy',
    title: 'Cancellation Policy',
    subtitle: 'How to cancel or modify an order before dispatch.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: 'Pre-Dispatch Cancellation',
        body: [
          'You may cancel your order at any time before it is handed over to our courier partner. Once an order is marked as shipped, it cannot be cancelled in transit.',
        ],
      },
      {
        heading: 'Refund on Cancellation',
        body: [
          'For prepaid orders cancelled prior to dispatch, a full refund is initiated immediately to your original payment source.',
        ],
      },
    ],
  },
};

export const POLICY_LINKS = [
  { slug: 'about-us', label: 'About Us' },
  { slug: 'contact-us', label: 'Contact Us' },
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-and-conditions', label: 'Terms and Conditions' },
  { slug: 'shipping-policy', label: 'Shipping Policy' },
  { slug: 'return-and-refund-policy', label: 'Return and Refund Policy' },
  { slug: 'cancellation-policy', label: 'Cancellation Policy' },
];
