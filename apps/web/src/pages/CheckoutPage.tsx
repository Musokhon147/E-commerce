import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, CreditCard, Truck, MapPin, User as UserIcon } from 'lucide-react';
import { products } from '@commerce/api-client';
import { addressSchema, formatPrice, type AddressInput } from '@commerce/utils';
import { useCart } from '@/store/cart';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { FieldUnderline } from '@/components/FieldUnderline';
import { Confetti } from '@/components/Confetti';
import { FashionParticleField } from '@/components/FashionParticleField';
import { TextScramble } from '@/components/TextScramble';

const STEPS = ['Contact', 'Shipping', 'Payment', 'Review'] as const;
type StepKey = (typeof STEPS)[number];

interface CheckoutForm extends AddressInput {
  email: string;
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvv: string;
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clear } = useCart();
  const [step, setStep] = useState<StepKey>('Contact');
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<CheckoutForm>({ mode: 'onBlur' });

  const lines = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      return { product, variant, qty: item.quantity, total: variant.price.amount * item.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => !!x);

  const subtotal = lines.reduce((a, l) => a + l.total, 0);
  const shipping = subtotal >= 10000 ? 0 : 800;
  const total = subtotal + shipping;
  const currency = lines[0]?.variant.price.currency ?? 'USD';

  const stepIndex = STEPS.indexOf(step);

  async function next() {
    const fields: Record<StepKey, (keyof CheckoutForm)[]> = {
      Contact: ['email'],
      Shipping: ['fullName', 'line1', 'city', 'region', 'postalCode', 'country'],
      Payment: ['cardNumber', 'cardName', 'cardExpiry', 'cardCvv'],
      Review: [],
    };
    const ok = await trigger(fields[step]);
    if (!ok) return;
    const i = STEPS.indexOf(step);
    if (i < STEPS.length - 1) setStep(STEPS[i + 1]!);
  }

  function back() {
    const i = STEPS.indexOf(step);
    if (i > 0) setStep(STEPS[i - 1]!);
  }

  async function onSubmit(values: CheckoutForm) {
    const parsed = addressSchema.safeParse(values);
    if (!parsed.success) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    clear();
    setSubmitting(false);
    setComplete(true);
    setTimeout(() => navigate('/account'), 2200);
  }

  if (complete) {
    return (
      <div className="min-h-screen bg-surface-alt flex items-center justify-center px-6 relative overflow-hidden">
        {/* Brand-orange spark shower on order complete */}
        <Confetti
          trigger
          count={120}
          colors={['#e76a3a', '#f08a5b', '#d4501f', '#ffd9c2']}
          duration={2400}
        />
        <div className="text-center max-w-md relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="mx-auto w-16 h-16 rounded-full bg-brand-600 text-white flex items-center justify-center mb-6"
          >
            <Check size={28} />
          </motion.div>
          <div className="editorial-label mb-4">Order #N-{Date.now().toString().slice(-5)}</div>
          <h1 className="headline-display text-5xl md:text-6xl leading-none">
            Thank <em className="italic text-brand-600">you.</em>
          </h1>
          <p className="mt-6 text-ink-soft">
            Your order is in. A confirmation is on its way — redirecting to your account…
          </p>
        </div>
      </div>
    );
  }

  if (lines.length === 0 && !complete) {
    return (
      <div className="container-page py-24 text-center">
        <h2 className="headline-display text-5xl">Bag is empty.</h2>
        <Link to="/shop" className="mt-6 inline-block text-brand-600 underline">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface-alt text-ink min-h-screen">
      {/* Hero */}
      <section className="bg-[#f3efe8] border-b rule-hair relative overflow-hidden grain">
        {/* Thematic particles */}
        <div className="absolute inset-0 opacity-50">
          <FashionParticleField density={22} shapes={['bag', 'sparkle', 'star']} />
        </div>
        <div className="container-page py-10 md:py-14 relative z-10">
          <Reveal>
            <div className="editorial-label flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" />
              <TextScramble text="Ch. 07.C — Checkout" speed={0.03} />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="headline-display text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.9] mt-5">
              The <em className="italic text-brand-600">last</em> step.
            </h1>
          </Reveal>

          {/* Step indicator */}
          <Reveal delay={0.2}>
            <ol className="mt-8 flex items-center gap-1 md:gap-3 text-xs">
              {STEPS.map((s, i) => {
                const active = s === step;
                const done = i < stepIndex;
                return (
                  <li key={s} className="flex items-center gap-1 md:gap-3">
                    <button
                      onClick={() => done && setStep(s)}
                      disabled={!done && !active}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono tracking-[0.2em] uppercase text-[10px] transition-colors ${
                        active
                          ? 'bg-ink text-white'
                          : done
                            ? 'text-ink border rule-hair hover:bg-ink/5'
                            : 'text-ink-muted'
                      }`}
                    >
                      <span>
                        {done ? '✓' : String(i + 1).padStart(2, '0')}
                      </span>
                      {s}
                    </button>
                    {i < STEPS.length - 1 && <span className="h-px w-3 md:w-6 bg-ink/15" />}
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </section>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="container-page py-12 md:py-16 grid lg:grid-cols-[1fr_400px] gap-10 lg:gap-16"
      >
        {/* ─── Steps ─── */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 'Contact' && (
                <StepPanel number="01" title="Your contact" icon={<UserIcon size={14} />}>
                  <FieldUnderline
                    label="Email"
                    type="email"
                    autoComplete="email"
                    error={errors.email?.message}
                    {...register('email', {
                      required: 'Required',
                      pattern: { value: /^[^@]+@[^@]+\.[^@]+$/, message: 'Invalid' },
                    })}
                  />
                  <label className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
                    <input type="checkbox" className="accent-brand-600" defaultChecked />
                    Email me order updates & the occasional dispatch.
                  </label>
                </StepPanel>
              )}

              {step === 'Shipping' && (
                <StepPanel number="02" title="Shipping address" icon={<MapPin size={14} />}>
                  <div className="grid grid-cols-2 gap-x-4">
                    <FieldUnderline
                      className="col-span-2"
                      label="Full name"
                      autoComplete="name"
                      error={errors.fullName?.message}
                      {...register('fullName', { required: 'Required' })}
                    />
                    <FieldUnderline
                      className="col-span-2"
                      label="Address line 1"
                      autoComplete="address-line1"
                      error={errors.line1?.message}
                      {...register('line1', { required: 'Required' })}
                    />
                    <FieldUnderline
                      className="col-span-2"
                      label="Address line 2 (optional)"
                      autoComplete="address-line2"
                      {...register('line2')}
                    />
                    <FieldUnderline
                      label="City"
                      autoComplete="address-level2"
                      error={errors.city?.message}
                      {...register('city', { required: 'Required' })}
                    />
                    <FieldUnderline
                      label="Region"
                      autoComplete="address-level1"
                      error={errors.region?.message}
                      {...register('region', { required: 'Required' })}
                    />
                    <FieldUnderline
                      label="Postal code"
                      autoComplete="postal-code"
                      error={errors.postalCode?.message}
                      {...register('postalCode', { required: 'Required' })}
                    />
                    <FieldUnderline
                      label="Country"
                      autoComplete="country-name"
                      error={errors.country?.message}
                      {...register('country', { required: 'Required' })}
                    />
                  </div>

                  <div className="mt-8 border rule-hair rounded-sm p-4 flex items-center gap-4">
                    <Truck size={20} className="text-brand-600 shrink-0" />
                    <div>
                      <div className="editorial-label">Standard shipping · 3–5 business days</div>
                      <div className="text-xs text-ink-muted mt-1">
                        Free over $100 · carbon-offset delivery
                      </div>
                    </div>
                  </div>
                </StepPanel>
              )}

              {step === 'Payment' && (
                <StepPanel number="03" title="Payment" icon={<CreditCard size={14} />}>
                  <FieldUnderline
                    label="Card number"
                    autoComplete="cc-number"
                    error={errors.cardNumber?.message}
                    {...register('cardNumber', {
                      required: 'Required',
                      minLength: { value: 14, message: 'Too short' },
                    })}
                  />
                  <FieldUnderline
                    label="Cardholder name"
                    autoComplete="cc-name"
                    error={errors.cardName?.message}
                    {...register('cardName', { required: 'Required' })}
                  />
                  <div className="grid grid-cols-2 gap-x-4">
                    <FieldUnderline
                      label="Expiry"
                      placeholder="MM/YY"
                      autoComplete="cc-exp"
                      error={errors.cardExpiry?.message}
                      {...register('cardExpiry', { required: 'Required' })}
                    />
                    <FieldUnderline
                      label="CVV"
                      autoComplete="cc-csc"
                      error={errors.cardCvv?.message}
                      {...register('cardCvv', {
                        required: 'Required',
                        minLength: { value: 3, message: '3-4 digits' },
                      })}
                    />
                  </div>
                  <p className="editorial-label text-ink-muted mt-6">
                    Encrypted · Stripe will wire up with the backend phase
                  </p>
                </StepPanel>
              )}

              {step === 'Review' && (
                <StepPanel number="04" title="Review your order" icon={<Check size={14} />}>
                  <div className="space-y-4">
                    <ReviewRow
                      label="Contact"
                      value={watch('email')}
                      onEdit={() => setStep('Contact')}
                    />
                    <ReviewRow
                      label="Ship to"
                      value={`${watch('fullName') ?? ''}, ${watch('line1') ?? ''}, ${watch('city') ?? ''}`}
                      onEdit={() => setStep('Shipping')}
                    />
                    <ReviewRow
                      label="Paying with"
                      value={
                        watch('cardNumber')
                          ? `•••• •••• •••• ${String(watch('cardNumber') ?? '').slice(-4)}`
                          : '—'
                      }
                      onEdit={() => setStep('Payment')}
                    />
                  </div>

                  <div className="mt-8">
                    <div className="editorial-label mb-3">Your pieces</div>
                    <ul className="divide-y rule-hair border-y rule-hair">
                      {lines.map(({ product, variant, qty, total }) => (
                        <li key={variant.id} className="flex gap-4 py-3 items-center">
                          <div className="w-14 aspect-[4/5] rounded-sm overflow-hidden bg-[#eae6df] shrink-0">
                            <img
                              src={product.images[0]?.url}
                              alt={product.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-display text-sm truncate">{product.title}</div>
                            <div className="editorial-label text-ink-muted mt-0.5">
                              {variant.name} · ×{qty}
                            </div>
                          </div>
                          <div className="font-mono text-sm">
                            {formatPrice({ amount: total, currency: variant.price.currency })}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StepPanel>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons */}
          <div className="flex items-center justify-between pt-4">
            {stepIndex > 0 ? (
              <button
                type="button"
                onClick={back}
                className="editorial-label hover:text-ink inline-flex items-center gap-2"
              >
                ← {STEPS[stepIndex - 1]}
              </button>
            ) : (
              <Link to="/cart" className="editorial-label hover:text-ink inline-flex items-center gap-2">
                ← Back to bag
              </Link>
            )}

            {step !== 'Review' ? (
              <Magnetic strength={0.2} radius={100}>
                <button
                  type="button"
                  onClick={next}
                  className="group relative inline-flex items-center gap-3 rounded-full bg-ink text-white pl-6 pr-2 py-2 overflow-hidden"
                >
                  <span className="text-sm tracking-wide">Continue to {STEPS[stepIndex + 1]}</span>
                  <span className="h-10 w-10 rounded-full bg-brand-500 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </Magnetic>
            ) : (
              <Magnetic strength={0.25} radius={120}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group relative inline-flex items-center gap-3 rounded-full bg-brand-600 text-white pl-6 pr-2 py-2 overflow-hidden disabled:opacity-60"
                >
                  <span className="text-sm tracking-wide">
                    {submitting ? 'Placing order…' : `Pay ${formatPrice({ amount: total, currency })}`}
                  </span>
                  <span className="h-10 w-10 rounded-full bg-ink text-white flex items-center justify-center transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </Magnetic>
            )}
          </div>
        </div>

        {/* ─── Summary — sticky ─── */}
        <aside className="lg:sticky lg:top-24 h-fit bg-white border rule-hair rounded-sm p-6 md:p-7">
          <div className="editorial-label mb-4 flex items-center gap-3">
            <span className="h-px w-6 bg-ink/50" /> Order summary
          </div>

          <ul className="max-h-[280px] overflow-y-auto divide-y rule-hair mb-4">
            {lines.map(({ product, variant, qty, total }) => (
              <li key={variant.id} className="flex gap-3 py-3 items-center">
                <div className="w-12 aspect-[4/5] rounded-sm overflow-hidden bg-[#eae6df] shrink-0 relative">
                  <img
                    src={product.images[0]?.url}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute -top-1 -right-1 bg-ink text-white text-[10px] font-mono rounded-full w-5 h-5 flex items-center justify-center">
                    {qty}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display text-sm leading-tight truncate">
                    {product.title}
                  </div>
                  <div className="editorial-label text-ink-muted mt-0.5">{variant.name}</div>
                </div>
                <div className="font-mono text-xs whitespace-nowrap">
                  {formatPrice({ amount: total, currency: variant.price.currency })}
                </div>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 text-sm border-t rule-hair pt-4">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="font-mono">{formatPrice({ amount: subtotal, currency })}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Shipping</dt>
              <dd className="font-mono">
                {shipping === 0 ? (
                  <span className="text-brand-600">Free</span>
                ) : (
                  formatPrice({ amount: shipping, currency })
                )}
              </dd>
            </div>
          </dl>
          <div className="border-t rule-hair mt-4 pt-4 flex items-baseline justify-between">
            <span className="editorial-label">Total</span>
            <span className="headline-display text-3xl">{formatPrice({ amount: total, currency })}</span>
          </div>
        </aside>
      </form>
    </div>
  );
}

function StepPanel({
  number,
  title,
  icon,
  children,
}: {
  number: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border rule-hair rounded-sm p-6 md:p-8">
      <div className="editorial-label flex items-center gap-3 mb-6">
        <span className="text-brand-600">— {number}</span>
        <span>{title}</span>
        <span className="text-brand-600">{icon}</span>
      </div>
      {children}
    </div>
  );
}

function ReviewRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b rule-hair pb-3">
      <div className="min-w-0">
        <div className="editorial-label text-ink-muted">{label}</div>
        <div className="mt-1 text-sm truncate">{value || '—'}</div>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="editorial-label text-ink-muted hover:text-ink underline decoration-ink/30 hover:decoration-ink"
      >
        Edit
      </button>
    </div>
  );
}
