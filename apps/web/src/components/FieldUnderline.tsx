import { forwardRef, useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface FieldUnderlineProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  /** Small editorial index printed above the field, e.g. "01" */
  index?: string;
  /** Password visibility toggle */
  withToggle?: boolean;
}

/**
 * Editorial floating-label input.
 * - Hair-thin underline that grows to brand-orange on focus
 * - Mono uppercase label that floats up when focused or filled
 * - Optional index badge ("01", "02") for sectioned forms
 */
export const FieldUnderline = forwardRef<HTMLInputElement, FieldUnderlineProps>(function FieldUnderline(
  {
    label,
    error,
    index,
    withToggle,
    type = 'text',
    onFocus,
    onBlur,
    onChange,
    defaultValue,
    value,
    className = '',
    id,
    ...rest
  },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(!!defaultValue || !!value);
  const [reveal, setReveal] = useState(false);
  const float = focused || hasValue;
  const generatedId = id ?? `f-${label.replace(/\s+/g, '-').toLowerCase()}`;
  const resolvedType = withToggle && reveal ? 'text' : type;

  return (
    <div className={`relative pt-8 pb-3 ${className}`}>
      {index && (
        <span className="absolute left-0 top-0 font-mono text-[10px] text-ink-muted tracking-[0.25em]">
          {index}
        </span>
      )}

      <label
        htmlFor={generatedId}
        className={`pointer-events-none absolute left-0 font-mono uppercase tracking-[0.25em] transition-all duration-500 ease-out ${
          float ? 'top-2 text-[10px] text-brand-600' : 'top-[34px] text-sm text-ink-muted'
        }`}
      >
        {label}
      </label>

      <input
        ref={ref}
        id={generatedId}
        type={resolvedType}
        className="block w-full border-0 border-b bg-transparent pb-2 pr-8 pt-2 text-base text-ink placeholder-transparent focus:outline-none focus:ring-0"
        style={{ borderColor: focused ? '#1a1a1a' : 'rgba(26,26,26,0.22)' }}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(!!e.target.value);
          onBlur?.(e);
        }}
        onChange={(e) => {
          setHasValue(!!e.target.value);
          onChange?.(e);
        }}
        defaultValue={defaultValue}
        value={value}
        {...rest}
      />

      {/* Growing brand-colored underline */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 left-0 h-px bg-brand-500 transition-all duration-700 ease-out"
        style={{ width: focused ? '100%' : '0%' }}
      />

      {withToggle && (
        <button
          type="button"
          aria-label={reveal ? 'Hide password' : 'Show password'}
          onClick={() => setReveal((v) => !v)}
          className="absolute right-0 bottom-4 text-ink-muted hover:text-ink transition-colors"
        >
          {reveal ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}

      {error && (
        <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.25em] text-red-600">
          — {error}
        </span>
      )}
    </div>
  );
});
