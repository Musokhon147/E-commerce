import type { Category, Paginated, Product, ProductFilter } from '@commerce/types';
import { categories, products } from './mock-data';

// Mock latency to mimic real network behavior.
const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

export const apiClient = {
  async listCategories(): Promise<Category[]> {
    await delay();
    return categories;
  },

  async listProducts(filter: ProductFilter = {}): Promise<Paginated<Product>> {
    await delay();
    const { categoryId, search, minPrice, maxPrice, sort, page = 1, pageSize = 12 } = filter;

    let result = [...products];
    if (categoryId) result = result.filter((p) => p.categoryIds.includes(categoryId));
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      );
    }
    if (typeof minPrice === 'number') result = result.filter((p) => p.price.amount >= minPrice * 100);
    if (typeof maxPrice === 'number') result = result.filter((p) => p.price.amount <= maxPrice * 100);

    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price.amount - b.price.amount);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price.amount - a.price.amount);
        break;
      case 'popular':
        result.sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
        break;
    }

    const total = result.length;
    const start = (page - 1) * pageSize;
    return { items: result.slice(start, start + pageSize), total, page, pageSize };
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    await delay();
    return products.find((p) => p.slug === slug) ?? null;
  },

  async getFeaturedProducts(): Promise<Product[]> {
    await delay();
    return products.filter((p) => p.featured);
  },
};

export type ApiClient = typeof apiClient;
