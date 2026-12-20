import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  // Whether to use css reset
  preflight: true,
  presets: ['@pandacss/preset-base'],

  // Where to look for your css declarations
  include: ["./src/**/*.{js,jsx,ts,tsx}", "./pages/**/*.{js,jsx,ts,tsx}"],

  // Files to exclude
  exclude: [],

  // Useful for theme customization
  theme: {
    extend: {
      tokens: {
        colors: {
          background: { value: "#FEFEFE" },
        },
        fonts: { 
          body: { value: 'JetBrains Mono, monospace' },
          // Include a fallback in case the CSS variable isn't available yet
          big: { value: 'var(--font-clash-display), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
        },
      },
      breakpoints: {
        vsm: '480px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px'
      },
    },
  },

  // The output directory for your css system
  outdir: "styled-system",
});
