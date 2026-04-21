import { tv, type VariantProps } from 'tailwind-variants';
import { forwardRef, type ButtonHTMLAttributes } from 'react';

export const button = tv({
  base: 'inline-flex items-center justify-center font-medium rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  variants: {
    intent: {
      primary: 'bg-ink text-white hover:bg-ink-soft',
      brand: 'bg-brand-600 text-white hover:bg-brand-700',
      outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
      ghost: 'text-ink hover:bg-surface-alt',
    },
    size: {
      sm: 'h-9 px-4 text-sm',
      md: 'h-11 px-6 text-sm',
      lg: 'h-14 px-8 text-base',
    },
    block: { true: 'w-full' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
});

type Props = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof button>;

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { intent, size, block, className, ...props },
  ref,
) {
  return <button ref={ref} className={button({ intent, size, block, class: className })} {...props} />;
});
