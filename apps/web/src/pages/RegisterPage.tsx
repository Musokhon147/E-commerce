import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FieldUnderline } from '@/components/FieldUnderline';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { EditorialSide } from './LoginPage';

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

const STRENGTH_LABELS = ['—', 'Fine', 'Better', 'Strong', 'Stronger still'] as const;

function scorePassword(pw: string): number {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^a-zA-Z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

export function RegisterPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();
  const [subscribe, setSubscribe] = useState(true);
  const [shake, setShake] = useState(false);

  const password = watch('password') ?? '';
  const strength = scorePassword(password);

  async function onSubmit(_: RegisterForm) {
    await new Promise((r) => setTimeout(r, 800));
    navigate('/account');
  }

  function onInvalid() {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  }

  return (
    <div className="relative grid min-h-[calc(100vh-4rem)] lg:grid-cols-2 bg-surface-alt overflow-hidden">
      {/* FORM side (left) */}
      <div className="relative flex items-center justify-center px-5 sm:px-8 py-12 md:py-16 lg:px-16 order-2 lg:order-1">
        <div className="w-full max-w-md">
          <Reveal>
            <div className="editorial-label mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" /> Ch. 05.B — Register
            </div>
            <h1 className="headline-display text-4xl sm:text-5xl xl:text-6xl leading-[0.95]">
              Begin <em className="italic text-brand-600">here.</em>
            </h1>
            <p className="mt-5 text-ink-soft text-sm max-w-sm">
              A wardrobe built piece by piece. It only takes a minute.
            </p>
          </Reveal>

          <form
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            className={`mt-12 space-y-8 ${shake ? 'shake' : ''}`}
          >
            {/* Section 01 */}
            <div>
              <SectionHeader number="01" title="About you" />
              <Reveal delay={0.1}>
                <FieldUnderline
                  label="Full name"
                  autoComplete="name"
                  error={errors.name?.message}
                  {...register('name', { required: 'Required', minLength: { value: 2, message: 'Too short' } })}
                />
              </Reveal>
              <Reveal delay={0.18}>
                <FieldUnderline
                  label="Email"
                  type="email"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register('email', {
                    required: 'Required',
                    pattern: { value: /^[^@]+@[^@]+\.[^@]+$/, message: 'Invalid email' },
                  })}
                />
              </Reveal>
            </div>

            {/* Section 02 */}
            <div>
              <SectionHeader number="02" title="Choose a password" />
              <Reveal delay={0.26}>
                <FieldUnderline
                  label="Password"
                  type="password"
                  withToggle
                  autoComplete="new-password"
                  error={errors.password?.message}
                  {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })}
                />
              </Reveal>

              {/* Strength meter */}
              <Reveal delay={0.3}>
                <div className="mt-4">
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.span
                        key={i}
                        initial={false}
                        animate={{
                          backgroundColor:
                            i < strength ? ['#e76a3a', '#d4501f', '#b03d18', '#1a1a1a'][i] : 'rgba(26,26,26,0.08)',
                          scaleX: i < strength ? 1 : 0.85,
                        }}
                        transition={{ duration: 0.35 }}
                        className="h-0.5 flex-1 origin-left"
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span className="editorial-label text-ink-muted">Strength</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={strength}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink"
                      >
                        {STRENGTH_LABELS[strength]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Newsletter consent */}
            <Reveal delay={0.38}>
              <button
                type="button"
                onClick={() => setSubscribe((v) => !v)}
                className="group flex items-start gap-3 text-left"
              >
                <span
                  className={`mt-0.5 grid h-4 w-4 place-items-center rounded-sm border transition-colors ${
                    subscribe ? 'border-ink bg-ink' : 'border-ink/40'
                  }`}
                >
                  <motion.svg
                    initial={false}
                    animate={{ pathLength: subscribe ? 1 : 0, opacity: subscribe ? 1 : 0 }}
                    transition={{ duration: 0.35 }}
                    viewBox="0 0 12 12"
                    className="h-full w-full text-white"
                  >
                    <motion.path d="M2 6 L5 9 L10 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </motion.svg>
                </span>
                <span className="text-xs text-ink-soft leading-relaxed max-w-sm">
                  Send me the <em className="text-ink">Atelier Dispatch</em> — occasional letters on new pieces, the archive, and mending tips. No filler.
                </span>
              </button>
            </Reveal>

            <Reveal delay={0.46}>
              <div className="pt-2">
                <Magnetic strength={0.22} radius={110}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex w-full items-center justify-between gap-4 rounded-full bg-ink py-2 pl-6 pr-2 text-white overflow-hidden disabled:opacity-60"
                  >
                    <span className="text-sm tracking-wide">
                      {isSubmitting ? 'Opening the door…' : 'Create account'}
                    </span>
                    <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                    <span className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-700 to-brand-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </button>
                </Magnetic>
              </div>
            </Reveal>
          </form>

          <Reveal delay={0.54}>
            <p className="mt-10 text-xs text-ink-muted leading-relaxed">
              By creating an account you agree to our <a className="underline" href="#">Terms</a> and{' '}
              <a className="underline" href="#">Privacy</a>.
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Already have an account?{' '}
              <Link to="/auth/login" className="group inline-flex items-center gap-1 text-ink underline decoration-ink/30 hover:decoration-ink">
                Sign in
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </p>
          </Reveal>
        </div>
      </div>

      {/* IMAGE side (right, mirrored from Login) */}
      <EditorialSide
        chapter="Ch. 05.B — Begin"
        headline={['Made for', 'wearing.']}
        tagline="Join 12,000+ members building their Atelier wardrobe."
        image="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=85"
        position="right"
      />
    </div>
  );
}

function SectionHeader({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="font-mono text-[10px] tracking-[0.25em] text-brand-600">— {number}</span>
      <span className="editorial-label">{title}</span>
      <span className="h-px flex-1 bg-ink/10" />
    </div>
  );
}
