export interface PackSize {
  id: string;
  weight: string;
  label: string;
  sku: string;
  /** Verified MRP in INR, or null when pending official packaging verification */
  verifiedPriceInr: number | null;
  priceDisplay: string;
  availability: 'in_stock' | 'check_retailer';
}

export interface ProductAngle {
  id: 'front' | 'top' | 'side' | 'back';
  label: string;
  caption: string;
  rotationY: number;
  rotationX: number;
}

export interface ProductBenefit {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'sparkles' | 'leaf' | 'award';
}

export interface IngredientNote {
  name: string;
  role: string;
  verificationStatus: 'standard_oral_care' | 'verify_on_pack';
  note: string;
}

export interface FAQItem {
  id: string;
  category: 'Usage' | 'Ingredients' | 'Packaging' | 'Availability' | 'Purchase';
  question: string;
  answer: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  packSize: PackSize;
  quantity: number;
}

export interface PolicyDocument {
  slug: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export interface PaymentGatewayPayload {
  orderId: string;
  items: CartItem[];
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  currency: 'INR';
  /** Null when pack prices are pending verified MRP */
  totalInr: number | null;
}
