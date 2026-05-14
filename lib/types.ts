export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: "firearms" | "knives" | "ammunition" | "accessories";
  subcategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  specs: Record<string, string>;
  badge?: "new" | "sale" | "out-of-stock" | "best-seller";
  inStock: boolean;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Order {
  id: string;
  date: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  items: CartItem[];
  total: number;
  shippingAddress: Address;
  trackingNumber?: string;
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export type FilterState = {
  category: string[];
  brand: string[];
  priceMin: number;
  priceMax: number;
  inStock: boolean;
};
