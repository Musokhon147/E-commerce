import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[11px] font-mono uppercase tracking-[0.2em]">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="inline-flex items-center gap-2">
              {c.to && !last ? (
                <Link to={c.to} className="hover:text-brand-600 transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className={last ? 'text-ink' : undefined}>{c.label}</span>
              )}
              {!last && <ChevronRight size={10} className="text-ink-muted" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
