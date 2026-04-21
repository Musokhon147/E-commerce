import { useQuery } from '@tanstack/react-query';
import type { ProductFilter } from '@commerce/types';
import { apiClient } from './client';

export const queryKeys = {
  categories: ['categories'] as const,
  products: (filter: ProductFilter) => ['products', filter] as const,
  product: (slug: string) => ['product', slug] as const,
  featured: ['products', 'featured'] as const,
};

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: () => apiClient.listCategories(),
    staleTime: 5 * 60_000,
  });
}

export function useProducts(filter: ProductFilter = {}) {
  return useQuery({
    queryKey: queryKeys.products(filter),
    queryFn: () => apiClient.listProducts(filter),
  });
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: queryKeys.product(slug ?? ''),
    queryFn: () => apiClient.getProductBySlug(slug!),
    enabled: !!slug,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: queryKeys.featured,
    queryFn: () => apiClient.getFeaturedProducts(),
  });
}
