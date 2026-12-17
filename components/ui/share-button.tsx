import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { LinkIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type ShareButtonProps = ButtonPrimitive.Props & {
  /** Ícone exibido antes do texto. Sem `children`, vira um botão quadrado só com ícone. */
  icon?: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
};

// Figma > Componentes > Share Button
export function ShareButton({
  className,
  children,
  icon: Icon = LinkIcon,
  ...props
}: ShareButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="share-button"
      className={cn(
        "text-action-sm inline-flex items-center justify-center gap-2 rounded-lg border border-gray-400 bg-gray-700 text-gray-100 transition-colors outline-none hover:border-blue-200 hover:text-blue-200 focus-visible:border-blue-200 focus-visible:text-blue-200",
        children ? "h-10 px-4" : "size-10 md:size-12",
        className,
      )}
      {...props}
    >
      <Icon size={children ? 16 : 20} aria-hidden />
      {children}
    </ButtonPrimitive>
  );
}
