import { Component, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}
interface State {
  err: Error | null;
}

/**
 * Catches render-time errors and shows an editorial fallback instead of a
 * white screen. Reset button reloads the page.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { err: null };

  static getDerivedStateFromError(err: Error): State {
    return { err };
  }

  componentDidCatch(err: Error, info: unknown) {
    // eslint-disable-next-line no-console
    console.error('[ErrorBoundary]', err, info);
  }

  render() {
    if (!this.state.err) return this.props.children;
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-surface-alt text-ink">
        <div className="text-center max-w-lg">
          <div className="editorial-label mb-6">Something broke</div>
          <h1 className="headline-display text-[clamp(3rem,8vw,6rem)] leading-[0.9]">
            Off the <em className="italic text-brand-600">rails.</em>
          </h1>
          <p className="mt-5 text-ink-soft text-sm">
            An unexpected error occurred. Try reloading; if it persists, let us know.
          </p>
          <pre className="mt-4 p-3 rounded bg-black/5 dark:bg-white/5 text-[11px] text-ink-muted overflow-auto max-h-32">
            {this.state.err.message}
          </pre>
          <div className="mt-8 flex gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full bg-ink text-white px-6 py-2.5 text-sm"
            >
              Reload
            </button>
            <Link
              to="/"
              className="rounded-full border border-ink/20 px-6 py-2.5 text-sm hover:bg-ink hover:text-white transition-colors"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
