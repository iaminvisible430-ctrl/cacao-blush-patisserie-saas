export type FlavourCategory =
  | 'All'
  | 'Chocolate'
  | 'Milk Bar'
  | 'Strawberry'
  | 'Pink'
  | 'Desserts';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'checkout'
  | 'receipts'
  | 'design';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<FlavourCategory, 'All'>;
  price: number;
  originalPrice?: number;
  weight: string;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  notes: string[];
  description: string;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  sizeOption: string;
  giftNote?: string;
}

export interface PromoCode {
  code: string;
  label: string;
  description: string;
  type: 'percent' | 'fixed' | 'category_percent';
  value: number;
  targetCategory?: Exclude<FlavourCategory, 'All'>;
  minSpend?: number;
}

export interface TransactionRecord {
  id: string;
  authCode: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  deliveryAddress: string;
  paymentMethod: 'Card •••• 4242' | 'Apple Pay' | 'Maison Wallet';
  status: 'APPROVED' | 'DECLINED';
  items: {
    name: string;
    category: string;
    sizeOption: string;
    quantity: number;
    unitPrice: number;
    giftNote?: string;
  }[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  tax: number;
  deliveryFee: number;
  total: number;
}

export interface FontPairing {
  id: string;
  name: string;
  displayFont: string;
  sansFont: string;
  vibe: string;
}
