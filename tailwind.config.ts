import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";
import tailwindcss from "@headlessui/tailwindcss";
import forms from "@tailwindcss/forms";
import animate from "tailwindcss-animate";

export default {
  darkMode: "selector",
  content: [
    "./src/**/*.{ts,tsx,js,jsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    transparent: "transparent",
    current: "currentColor",
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      screens: {
        "3xl": "1850px",
      },
      fontFamily: {
        handwriting: ["NanumPenScript"],
        sans: ["var(--font-dm-sans)", ...fontFamily.sans],
        mono: ["var(--font-roboto-mono)", ...fontFamily.mono],
      },
      colors: {
        text: {
          primary: "hsl(var(--color-text-primary) / <alpha-value>)",
          secondary: "hsl(var(--color-text-secondary) / <alpha-value>)",
          disabled: "hsl(var(--color-text-disabled) / <alpha-value>)",
          invertedPrimary:
            "hsl(var(--color-text-invert-primary) / <alpha-value>)",
          invertedSecondary:
            "hsl(var(--color-text-invert-secondary) / <alpha-value>)",
        },
        background: {
          primary: "hsl(var(--color-background-primary) / <alpha-value>)",
          secondary: "hsl(var(--color-background-secondary) / <alpha-value>)",
          disabled: "hsl(var(--color-background-disabled) / <alpha-value>)",
          hover: "hsl(var(--color-background-hover) / <alpha-value>)",
        },
        status: {
          error: {
            light: "hsl(var(--color-status-error-light) / <alpha-value>)",
            primary: "hsl(var(--color-status-error-primary) / <alpha-value>)",
            dark: "hsl(var(--color-status-error-dark) / <alpha-value>)",
          },
          success: {
            light: "hsl(var(--color-status-success-light) / <alpha-value>)",
            primary: "hsl(var(--color-status-success-primary) / <alpha-value>)",
            dark: "hsl(var(--color-status-success-dark) / <alpha-value>)",
          },
          warning: {
            light: "hsl(var(--color-status-warning-light) / <alpha-value>)",
            primary: "hsl(var(--color-status-warning-primary) / <alpha-value>)",
            dark: "hsl(var(--color-status-warning-dark) / <alpha-value>)",
          },
        },
        border: {
          primary: "hsl(var(--color-border-primary) / <alpha-value>)",
        },
        brand: {
          primary: "hsl(var(--color-brand-primary) / <alpha-value>)",
          light: "hsl(var(--color-brand-light) / <alpha-value>)",
          dark: "hsl(var(--color-brand-dark) / <alpha-value>)",
        },
        secondary: {
          cyan: "hsl(var(--color-secondary-cyan) / <alpha-value>)",
          blue: "hsl(var(--color-secondary-blue) / <alpha-value>)",
          pink: "hsl(var(--color-secondary-pink) / <alpha-value>)",
        },
        // Tremor colors
        tremor: {
          brand: {
            faint: "hsl(var(--color-background-primary) / <alpha-value>)",
            muted: "hsl(var(--color-brand-dark) / <alpha-value>)",
            subtle: "hsl(var(--color-brand-light) / <alpha-value>)",
            DEFAULT: "hsl(var(--color-brand-primary) / <alpha-value>)",
            emphasis: "hsl(var(--color-brand-light) / <alpha-value>)",
            inverted: "hsl(var(--color-text-primary) / <alpha-value>)",
          },
          background: {
            muted: "hsl(var(--color-background-secondary) / <alpha-value>)",
            subtle: "hsl(var(--color-background-hover) / <alpha-value>)",
            DEFAULT: "hsl(var(--color-background-primary) / <alpha-value>)",
            emphasis: "hsl(var(--color-text-secondary) / <alpha-value>)",
          },
          border: {
            DEFAULT: "hsl(var(--color-border-primary) / <alpha-value>)",
          },
          ring: {
            DEFAULT: "hsl(var(--color-border-primary) / <alpha-value>)",
          },
          content: {
            subtle: "hsl(var(--color-text-disabled) / <alpha-value>)",
            DEFAULT: "hsl(var(--color-text-secondary) / <alpha-value>)",
            emphasis: "hsl(var(--color-text-primary) / <alpha-value>)",
            strong: "hsl(var(--color-text-primary) / <alpha-value>)",
            inverted: "hsl(var(--color-text-invert-primary) / <alpha-value>)",
          },
        },
        "dark-tremor": {
          brand: {
            faint: "hsl(var(--color-background-primary) / <alpha-value>)",
            muted: "hsl(var(--color-brand-dark) / <alpha-value>)",
            subtle: "hsl(var(--color-brand-light) / <alpha-value>)",
            DEFAULT: "hsl(var(--color-brand-primary) / <alpha-value>)",
            emphasis: "hsl(var(--color-brand-light) / <alpha-value>)",
            inverted: "hsl(var(--color-text-primary) / <alpha-value>)",
          },
          background: {
            muted: "hsl(var(--color-background-secondary) / <alpha-value>)",
            subtle: "hsl(var(--color-background-secondary) / 1)",
            DEFAULT: "hsl(var(--color-background-primary) / <alpha-value>)",
            emphasis: "hsl(var(--color-text-secondary) / <alpha-value>)",
          },
          border: {
            DEFAULT: "hsl(var(--color-border-primary) / <alpha-value>)",
          },
          ring: {
            DEFAULT: "hsl(var(--color-border-primary) / <alpha-value>)",
          },
          content: {
            subtle: "hsl(var(--color-text-disabled) / <alpha-value>)",
            DEFAULT: "hsl(var(--color-text-secondary) / <alpha-value>)",
            emphasis: "hsl(var(--color-text-primary) / <alpha-value>)",
            strong: "hsl(var(--color-text-primary) / <alpha-value>)",
            inverted: "hsl(var(--color-text-invert-primary) / <alpha-value>)",
          },
        },
      },
      keyframes: {
        "spin-around": {
          "0%": {
            transform: "translateZ(0) rotate(0)",
          },
          "15%, 35%": {
            transform: "translateZ(0) rotate(90deg)",
          },
          "65%, 85%": {
            transform: "translateZ(0) rotate(270deg)",
          },
          "100%": {
            transform: "translateZ(0) rotate(360deg)",
          },
        },
        slide: {
          to: {
            transform: "translate(calc(100cqw - 100%), 0)",
          },
        },
        "border-beam": {
          "100%": {
            "offset-distance": "100%",
          },
        },
        hide: {
          from: { opacity: "1" },
          to: { opacity: "0" },
        },
        slideDownAndFade: {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideLeftAndFade: {
          from: { opacity: "0", transform: "translateX(6px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideUpAndFade: {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideRightAndFade: {
          from: { opacity: "0", transform: "translateX(-6px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        accordionOpen: {
          from: { height: "0px" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        accordionClose: {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: { height: "0px" },
        },
        dialogOverlayShow: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        dialogContentShow: {
          from: {
            opacity: "0",
            transform: "translate(-50%, -45%) scale(0.95)",
          },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
        "slide-up-fade": {
          from: {
            opacity: "0",
            transform: "translateY(12px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        "slide-down-fade": {
          from: {
            opacity: "0",
            transform: "translateY(-26px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0px)",
          },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        addedAnimation: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        drawerSlideLeftAndFade: {
          from: { opacity: "0", transform: "translateX(100%)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        drawerSlideRightAndFade: {
          from: { opacity: "1", transform: "translateX(0)" },
          to: { opacity: "0", transform: "translateX(100%)" },
        },
      },
      animation: {
        "spin-around": "spin-around calc(var(--speed) * 2) infinite linear",
        slide: "slide var(--speed) ease-in-out infinite alternate",
        "border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
        hide: "hide 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideDownAndFade:
          "slideDownAndFade 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideLeftAndFade:
          "slideLeftAndFade 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideUpAndFade: "slideUpAndFade 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        slideRightAndFade:
          "slideRightAndFade 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        accordionOpen: "accordionOpen 150ms cubic-bezier(0.87, 0, 0.13, 1)",
        accordionClose: "accordionClose 150ms cubic-bezier(0.87, 0, 0.13, 1)",
        dialogOverlayShow:
          "dialogOverlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        dialogContentShow:
          "dialogContentShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-down-fade": "slide-down-fade ease-in-out",
        "slide-up-fade": "slide-up-fade ease-in-out",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        addedAnimation: "addedAnimation 0.3s ease-in-out",
        drawerSlideLeftAndFade:
          "drawerSlideLeftAndFade 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        drawerSlideRightAndFade: "drawerSlideRightAndFade 150ms ease-in",
      },
      boxShadow: {
        "tremor-input": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "tremor-card":
          "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "tremor-dropdown":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "dark-tremor-input": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "dark-tremor-card":
          "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "dark-tremor-dropdown":
          "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
      },
      borderRadius: {
        "tremor-small": "0.375rem",
        "tremor-default": "0.5rem",
        "tremor-full": "9999px",
      },
      fontSize: {
        "tremor-label": ["0.75rem", { lineHeight: "1rem" }],
        "tremor-default": ["0.875rem", { lineHeight: "1.25rem" }],
        "tremor-title": ["1.125rem", { lineHeight: "1.75rem" }],
        "tremor-metric": ["1.875rem", { lineHeight: "2.25rem" }],
      },
    },
  },
  safelist: [
    {
      pattern:
        /^((dark:)?bg-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
    {
      pattern:
        /^((dark:)?text-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
    {
      pattern:
        /^((dark:)?border-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
    {
      pattern:
        /^((dark:)?ring-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
    {
      pattern:
        /^((dark:)?stroke-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
    {
      pattern:
        /^((dark:)?fill-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950))$/,
      variants: ["hover", "ui-selected", "dark", "dark:hover"],
    },
  ],
  plugins: [tailwindcss, forms, animate],
} satisfies Config;
