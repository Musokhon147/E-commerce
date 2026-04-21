import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ParticleField } from '@/components/ParticleField';
import { FieldUnderline } from '@/components/FieldUnderline';
import { Reveal } from '@/components/Reveal';
import { Magnetic } from '@/components/Magnetic';
import { TextScramble } from '@/components/TextScramble';

interface LoginForm {
  email: string;
  password: string;
  remember?: boolean;
}

export function LoginPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();
  const [remember, setRemember] = useState(true);
  const [shake, setShake] = useState(false);

  async function onSubmit(_: LoginForm) {
    await new Promise((r) => setTimeout(r, 700));
    navigate('/account');
  }

  function onInvalid() {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  }

  return (
    <div className="relative grid min-h-[calc(100vh-4rem)] lg:grid-cols-2 bg-surface-alt overflow-hidden">
      {/* ─────────── Editorial image side ─────────── */}
      <EditorialSide
        chapter="Ch. 05 — Sign in"
        headline={['Welcome', 'back.']}
        tagline="Your bag is waiting."
        image="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85"
        position="left"
      />

      {/* ─────────── Form side ─────────── */}
      <div className="relative flex items-center justify-center px-5 sm:px-8 py-12 md:py-16 lg:px-16">
        <div className="w-full max-w-md">
          <Reveal>
            <div className="editorial-label mb-4 flex items-center gap-3 lg:hidden">
              <span className="h-px w-6 bg-ink/50" /> Ch. 05 — Sign in
            </div>
            <h2 className="headline-display text-4xl sm:text-5xl leading-none lg:hidden">
              Welcome <em className="italic">back.</em>
            </h2>
            <p className="editorial-label mt-4 hidden lg:flex items-center gap-3">
              <span className="h-px w-6 bg-ink/50" /> Returning member
            </p>
            <h1 className="hidden lg:block headline-display text-5xl xl:text-6xl mt-4 leading-[0.95]">
              Step back <em className="italic text-brand-600">inside.</em>
            </h1>
            <p className="mt-5 text-ink-soft text-sm max-w-sm">
              No password? Register below and we’ll pick up where you left off.
            </p>
          </Reveal>

          <form
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            className={`mt-12 space-y-2 ${shake ? 'shake' : ''}`}
          >
            <Reveal delay={0.1}>
              <FieldUnderline
                index="01"
                label="Email"
                type="email"
                autoComplete="email"
                error={errors.email?.message}
                {...register('email', { required: 'Required' })}
              />
            </Reveal>
            <Reveal delay={0.18}>
              <FieldUnderline
                index="02"
                label="Password"
                type="password"
                withToggle
                autoComplete="current-password"
                error={errors.password?.message}
                {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })}
              />
            </Reveal>

            <Reveal delay={0.26}>
              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setRemember((v) => !v)}
                  className="group flex items-center gap-3 text-left"
                >
                  <span
                    aria-hidden
                    className={`relative h-4 w-4 rounded-sm border transition-colors ${
                      remember ? 'border-ink bg-ink' : 'border-ink/40 bg-transparent'
                    }`}
                  >
                    <motion.svg
                      initial={false}
                      animate={{ pathLength: remember ? 1 : 0, opacity: remember ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      viewBox="0 0 12 12"
                      className="absolute inset-0 h-full w-full text-white"
                    >
                      <motion.path d="M2 6 L5 9 L10 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </span>
                  <span className="editorial-label group-hover:text-ink">Remember me</span>
                </button>
                <Link to="/auth/forgot" className="editorial-label underline decoration-ink-muted/40 hover:decoration-ink hover:text-ink">
                  Forgot?
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="pt-8">
                <Magnetic strength={0.22} radius={110}>
                  <MagneticSubmit disabled={isSubmitting}>
                    {isSubmitting ? 'Signing in…' : 'Sign in'}
                  </MagneticSubmit>
                </Magnetic>
              </div>
            </Reveal>
          </form>

          <Reveal delay={0.42}>
            <div className="mt-10 flex items-center gap-4">
              <span className="h-px flex-1 bg-ink/15" />
              <span className="editorial-label">Or continue with</span>
              <span className="h-px flex-1 bg-ink/15" />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <OAuthButton label="Apple" />
              <OAuthButton label="Google" />
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <p className="mt-12 text-sm text-ink-soft">
              New to Atelier Nord?{' '}
              <Link to="/auth/register" className="group inline-flex items-center gap-1 text-ink underline decoration-ink/30 hover:decoration-ink">
                Create an account
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ─────────── Reusable editorial photographic side ─────────── */

export function EditorialSide({
  chapter,
  headline,
  tagline,
  image,
  position,
}: {
  chapter: string;
  headline: [string, string];
  tagline: string;
  image: string;
  position: 'left' | 'right';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const sx = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const sy = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const gx = useTransform(sx, [0, 1], ['25%', '75%']);
  const gy = useTransform(sy, [0, 1], ['25%', '75%']);
  const imgX = useTransform(sx, [0, 1], [-8, 8]);
  const imgY = useTransform(sy, [0, 1], [-8, 8]);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mouseX.set((e.clientX - r.left) / r.width);
    mouseY.set((e.clientY - r.top) / r.height);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`relative hidden lg:block overflow-hidden bg-ink text-white grain ${
        position === 'right' ? 'order-2' : ''
      }`}
    >
      <motion.img
        src={image}
        alt=""
        style={{ x: imgX, y: imgY, scale: 1.08 }}
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/10 to-ink/80" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-40 opacity-60 blur-3xl"
        style={{
          background: 'radial-gradient(circle at var(--gx) var(--gy), rgba(231,106,58,0.5), transparent 55%)',
          ['--gx' as any]: gx,
          ['--gy' as any]: gy,
        }}
      />
      <ParticleField density={60} />

      {/* Top meta */}
      <div className="absolute left-10 right-10 top-8 flex items-center justify-between">
        <span className="editorial-label text-white/80">{chapter}</span>
        <span className="editorial-label text-white/60 font-mono">✦</span>
      </div>

      {/* Headline */}
      <div className="absolute bottom-10 left-10 right-10">
        <h2 className="headline-display text-6xl xl:text-7xl text-white leading-[0.92]">
          <motion.span
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="inline-block"
          >
            {headline[0]}
          </motion.span>
          <br />
          <span className="inline-block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
              className="inline-block italic text-brand-400"
            >
              {headline[1]}
            </motion.span>
          </span>
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-6 max-w-sm text-white/70"
        >
          {tagline}
        </motion.p>
      </div>

      {/* Bottom-right mono tag */}
      <div className="absolute bottom-8 right-10 editorial-label text-white/50 font-mono">
        Atelier Nord — FW/25
      </div>
    </div>
  );
}

/* ─────────── Magnetic submit pill ─────────── */

function MagneticSubmit({ children, disabled }: { children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="group relative inline-flex w-full items-center justify-between gap-4 rounded-full bg-ink py-2 pl-6 pr-2 text-white overflow-hidden disabled:opacity-60"
    >
      <span className="text-sm tracking-wide">{children}</span>
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </span>
      <span className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-700 to-brand-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  );
}

function OAuthButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="group relative h-12 rounded-full border border-ink/20 bg-transparent text-sm text-ink transition-all hover:border-ink hover:bg-ink hover:text-white overflow-hidden"
    >
      <span className="relative z-10">Continue with {label}</span>
    </button>
  );
}
