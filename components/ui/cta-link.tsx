import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Botão "Criar loja grátis →" usado na Home e na seção final.
export function CtaLink({
  className,
  children = "Criar loja grátis",
  href = "/comecar",
  ...props
}: Partial<React.ComponentProps<typeof Link>>) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ tone: "deep" }), "gap-2", className)}
      {...props}
    >
      {children}
      <ArrowRightIcon size={20} aria-hidden />
    </Link>
  );
}
