import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Figma > Componentes > Button. `variant` define o tamanho (primary = maior,
// secondary = compacto) e `tone` define a cor; o hover está em cada tone.
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-200 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-500 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "h-12 px-6 text-action-md",
        secondary: "h-9 px-4 text-action-sm",
      },
      tone: {
        blue: "bg-blue-200 text-white hover:bg-blue-100 hover:text-gray-500",
        deep: "bg-blue-300 text-white hover:bg-gray-100 hover:text-gray-500",
        light: "bg-gray-100 text-gray-500 hover:bg-blue-100",
      },
    },
    defaultVariants: { variant: "primary", tone: "blue" },
  },
);

export function Button({
  className,
  variant,
  tone,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, tone }), className)}
      {...props}
    />
  );
}
