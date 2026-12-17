'use client';

import { BookOpen, Moon, Sun } from 'lucide-react';
import { useLayoutEffect, useSyncExternalStore } from 'react';
import { parseTheme, THEME_KEY, type Theme } from '@/lib/theme';

const OPTIONS = [
  { theme: 'light', label: 'Light', Icon: Sun },
  { theme: 'sepia', label: 'Sepia', Icon: BookOpen },
  { theme: 'dark', label: 'Dark', Icon: Moon },
] as const;

const CHANGE_EVENT = 'mba-copilot-theme-change';

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

const currentTheme = (): Theme => parseTheme(document.documentElement.dataset.theme);

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Light, Sepia and Dark buttons. The choice is saved in this browser. */
export default function ThemeToggle() {
  const active = useSyncExternalStore(subscribe, currentTheme, (): Theme => 'light');

  // In development React can reset <html>'s attributes after the head script ran.
  useLayoutEffect(() => {
    try {
      applyTheme(parseTheme(localStorage.getItem(THEME_KEY)));
    } catch {
      // Storage is unavailable; the light theme stays.
    }
  }, []);

  const choose = (theme: Theme) => {
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // The theme still applies for this visit.
    }
  };

  return (
    <div role="group" aria-label="Colour theme" className="flex rounded-lg border border-slate-200 p-0.5">
      {OPTIONS.map(({ theme, label, Icon }) => (
        <button
          key={theme}
          type="button"
          onClick={() => choose(theme)}
          aria-pressed={active === theme}
          aria-label={`${label} theme`}
          title={`${label} theme`}
          className={`p-1.5 rounded-md transition-colors ${
            active === theme ? 'bg-columbia-100 text-columbia-700' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  );
}
