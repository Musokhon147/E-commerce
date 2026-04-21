import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
  init: () => void;
}

function applyToDOM(t: Theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (t === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
  try {
    localStorage.setItem('commerce-theme', t);
  } catch {}
}

function readInitial(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('commerce-theme') as Theme | null;
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  // Fallback to system preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export const useTheme = create<ThemeState>((set, get) => ({
  theme: 'light',
  setTheme: (t) => {
    applyToDOM(t);
    set({ theme: t });
  },
  toggle: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    applyToDOM(next);
    set({ theme: next });
  },
  init: () => {
    const t = readInitial();
    applyToDOM(t);
    set({ theme: t });
  },
}));
