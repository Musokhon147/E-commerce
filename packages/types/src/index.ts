export type ID = string;

export interface Money {
  amount: number; // in minor units (cents)
  currency: 'USD' | 'EUR' | 'GBP';
}

export interface Category {
  id: ID;
  slug: string;
  name: string;
  image?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: ID;
  name: string; // e.g. "Size M / Black"
  sku: string;
  price: Money;
  inStock: boolean;
  options: Record<string, string>; // { size: 'M', color: 'Black' }
}

export interface Product {
  id: ID;
  slug: string;
  title: string;
  description: string;
  brand?: string;
  rating?: number;
  reviewCount?: number;
  price: Money;
  compareAtPrice?: Money;
  images: ProductImage[];
  categoryIds: ID[];
  variants: ProductVariant[];
  tags?: string[];
  featured?: boolean;
}

export interface CartItem {
  productId: ID;
  variantId: ID;
  quantity: number;
}

export interface Cart {
  id: ID;
  items: CartItem[];
  subtotal: Money;
  shipping?: Money;
  tax?: Money;
  total: Money;
}

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: ID;
  number: string;
  status: OrderStatus;
  items: CartItem[];
  shippingAddress: Address;
  total: Money;
  createdAt: string;
}

export interface User {
  id: ID;
  email: string;
  name: string;
  avatarUrl?: string;
}

export interface ProductFilter {
  categoryId?: ID;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'newest' | 'price-asc' | 'price-desc' | 'popular';
  page?: number;
  pageSize?: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
