export type ShoeCategory = 'all' | 'branded' | 'leather';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'branded' | 'leather';
  price: number;
  originalPrice: number;
  discountBadge?: string;
  isLeather: boolean;
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: string[];
  image: string;
  altImages?: string[];
  description: string;
  features: string[];
  material: string;
  inStock: boolean;
}

export interface StoreConfig {
  storeName: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  address: string;
  city: string;
  openingHours: string;
  googleMapsUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  shoePurchased: string;
  date: string;
  avatar: string;
}
