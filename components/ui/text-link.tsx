import Link from "next/link";
import { cn } from "@/lib/utils";

// Figma > Navegação > Link (default: blue-100, hover: blue-200)
export function TextLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "text-body-sm text-blue-100 transition-colors hover:text-blue-200",
        className,
      )}
      {...props}
    />
  );
}
