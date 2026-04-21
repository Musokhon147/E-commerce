import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from './Toast';
import { Magnetic } from './Magnetic';

/**
 * Compact newsletter signup — drop-in for product, cart, or journal pages.
 */
export function InlineNewsletter({
  title = 'Stay in the know.',
  tagline = 'Occasional letters on new pieces and restocks.',
}: {
  title?: string;
  tagline?: string;
}) {
  const [email, setEmail] = useState('');
  const push = useToast((s) => s.push);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      push({ kind: 'error', message: 'Invalid email' });
      return;
    }
    push({ kind: 'success', message: 'Subscribed · welcome' });
    setEmail('');
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      whileHover={{ borderColor: 'rgba(26,26,26,0.3)' }}
      className="rounded-sm border rule-hair p-5 md:p-6 bg-white dark:bg-ink flex flex-col md:flex-row md:items-end gap-4"
    >
      <div className="flex-1 min-w-0">
        <div className="editorial-label text-brand-600 mb-2 inline-flex items-center gap-2">
          <Mail size={12} /> The dispatch
        </div>
        <div className="font-display text-xl md:text-2xl leading-tight">{title}</div>
        <div className="text-xs text-ink-muted mt-1">{tagline}</div>
      </div>
      <div className="flex items-end gap-2 border-b rule-hair md:w-auto w-full pb-1.5">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@atelier.com"
          className="flex-1 min-w-0 bg-transparent focus:outline-none text-sm"
        />
        <Magnetic strength={0.25} radius={70}>
          <button
            type="submit"
            aria-label="Subscribe"
            className="h-9 w-9 rounded-full bg-ink hover:bg-brand-600 text-white flex items-center justify-center transition-colors hover:rotate-45 duration-500"
          >
            <ArrowUpRight size={14} />
          </button>
        </Magnetic>
      </div>
    </motion.form>
  );
}
