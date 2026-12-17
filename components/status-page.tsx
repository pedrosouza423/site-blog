import { Tag } from "@/components/ui/tag";

// Layout compartilhado por not-found.tsx e error.tsx.
export function StatusPage({
  tag,
  title,
  description,
  children,
}: {
  tag: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <Tag tone="cyan">{tag}</Tag>
      <h1 className="text-heading-lg md:text-heading-xl text-gray-100">{title}</h1>
      <p className="text-body-md text-gray-300">{description}</p>
      {children}
    </main>
  );
}
