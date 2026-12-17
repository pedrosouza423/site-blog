import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { LinkIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

// Figma > Componentes > Share Button
export function ShareButton({
  className,
  children,
  ...props
}: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="share-button"
      className={cn(
        "text-action-sm inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-400 bg-gray-700 px-4 text-gray-100 transition-colors outline-none hover:border-blue-200 hover:text-blue-200 focus-visible:border-blue-200 focus-visible:text-blue-200",
        className,
      )}
      {...props}
    >
      <LinkIcon size={16} aria-hidden />
      {children}
    </ButtonPrimitive>
  );
}
