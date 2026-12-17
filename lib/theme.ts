export const THEMES = ['light', 'sepia', 'dark'] as const;

export type Theme = (typeof THEMES)[number];

export const THEME_KEY = 'mba-copilot-theme';

/** The theme a saved value stands for; anything unknown is the light theme. */
export function parseTheme(value: unknown): Theme {
  return THEMES.find((theme) => theme === value) ?? 'light';
}

/**
 * Runs in <head> before the page is drawn, so a saved dark or sepia theme doesn't
 * flash white first. The CSS ignores a value it doesn't know.
 */
export const THEME_SCRIPT = `try{var t=localStorage.getItem('${THEME_KEY}');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}`;
