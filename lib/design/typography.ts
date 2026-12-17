// Estilos de texto do design system (Figma > Estilos > Tipografia).
// Famílias: PT Sans Caption (títulos) e Inter (corpo e ações).
// Viram utilitários Tailwind `text-<nome>` em tailwind.config.ts.

type TextStyle = {
  family: "heading" | "body";
  size: string;
  lineHeight?: string;
  weight: number;
  uppercase?: boolean;
};

export const textStyles = {
  "heading-hg": { family: "heading", size: "48px", lineHeight: "120%", weight: 700 },
  "heading-xl": { family: "heading", size: "32px", lineHeight: "120%", weight: 700 },
  "heading-lg": { family: "heading", size: "28px", lineHeight: "120%", weight: 700 },
  "heading-md": { family: "heading", size: "24px", lineHeight: "120%", weight: 700 },
  "heading-sm": { family: "heading", size: "20px", lineHeight: "120%", weight: 700 },
  "heading-xs": { family: "heading", size: "16px", lineHeight: "120%", weight: 700 },
  "body-md": { family: "body", size: "16px", lineHeight: "150%", weight: 400 },
  "body-sm": { family: "body", size: "14px", lineHeight: "150%", weight: 400 },
  "body-xs": { family: "body", size: "12px", lineHeight: "150%", weight: 400 },
  "body-tag": { family: "body", size: "12px", weight: 500, uppercase: true },
  "action-md": { family: "body", size: "16px", weight: 500 },
  "action-sm": { family: "body", size: "14px", weight: 500 },
} as const satisfies Record<string, TextStyle>;

export type TextStyleName = keyof typeof textStyles;
