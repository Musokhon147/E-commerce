import type { Money } from '@commerce/types';

export function formatPrice(money: Money, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currency,
  }).format(money.amount / 100);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max);
}

export function sumMoney(items: Money[]): Money {
  if (items.length === 0) return { amount: 0, currency: 'USD' };
  const currency = items[0]!.currency;
  const amount = items.reduce((acc, m) => acc + m.amount, 0);
  return { amount, currency };
}

export * from './schemas';
