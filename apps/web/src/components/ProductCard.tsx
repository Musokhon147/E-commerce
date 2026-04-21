import { Link } from 'react-router-dom';
import type { Product } from '@commerce/types';
import { formatPrice } from '@commerce/utils';

export function ProductCard({ product }: { product: Product }) {
  const onSale = !!product.compareAtPrice;
  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-alt grain-image">
        <img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt ?? product.title}
          loading="lazy"
          className="w-full h-full object-cover duotone-hover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          {product.brand && (
            <div className="text-xs text-ink-muted uppercase tracking-wide">{product.brand}</div>
          )}
          <h3 className="text-sm font-medium leading-snug">{product.title}</h3>
        </div>
        <div className="text-right whitespace-nowrap">
          <div className="text-sm font-medium">{formatPrice(product.price)}</div>
          {onSale && (
            <div className="text-xs text-ink-muted line-through">
              {formatPrice(product.compareAtPrice!)}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
