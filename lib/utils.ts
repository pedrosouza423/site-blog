import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";
import { textStyles } from "@/lib/design/typography";

// Os estilos de texto do design (text-heading-lg, text-body-sm...) entram no mesmo
// grupo de `font-size`, para não serem confundidos com cores `text-*`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: Object.keys(textStyles) }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
