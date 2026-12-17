import { cn } from "@/lib/utils";

const tones = {
  blue: "bg-blue-400 text-blue-200",
  cyan: "bg-cyan-300 text-cyan-100",
} as const;

export function Tag({
  tone = "blue",
  className,
  ...props
}: React.ComponentProps<"span"> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn("text-body-tag inline-block rounded px-2 py-1", tones[tone], className)}
      {...props}
    />
  );
}
