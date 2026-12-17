import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";
import { colors } from "./lib/design/colors";
import { textStyles } from "./lib/design/typography";

const fontVar = {
  heading: "var(--font-heading), sans-serif",
  body: "var(--font-body), sans-serif",
} as const;

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // A paleta do design system substitui a padrão do Tailwind.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ...colors,
      background: "var(--background)",
      foreground: "var(--foreground)",
      border: "var(--border)",
      ring: "var(--ring)",
    },
    extend: {
      fontFamily: {
        sans: [fontVar.body],
        heading: [fontVar.heading],
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities(
        Object.fromEntries(
          Object.entries(textStyles).map(([name, s]) => [
            `.text-${name}`,
            {
              fontFamily: fontVar[s.family],
              fontSize: s.size,
              fontWeight: String(s.weight),
              ...("lineHeight" in s ? { lineHeight: s.lineHeight } : {}),
              ...("uppercase" in s ? { textTransform: "uppercase" } : {}),
            },
          ]),
        ),
      );
    }),
  ],
} satisfies Config;
