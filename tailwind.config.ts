import type { Config } from 'tailwindcss';

/** A colour scale whose values each theme sets as CSS variables in app/globals.css. */
function themed(name: string): Record<string, string> {
  return Object.fromEntries(
    [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => [
      shade,
      `rgb(var(--${name}-${shade}) / <alpha-value>)`,
    ]),
  );
}

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: themed('slate'),
        columbia: themed('columbia'),
      },
      // Only backgrounds: text-white on coloured buttons stays white in every theme.
      backgroundColor: {
        white: 'rgb(var(--surface) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};

export default config;
