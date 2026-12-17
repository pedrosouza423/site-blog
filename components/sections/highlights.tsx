import {
  HeartHandshakeIcon,
  ShoppingBagIcon,
  StoreIcon,
} from "@/components/icons";
import { CtaLink } from "@/components/ui/cta-link";
import { Tag } from "@/components/ui/tag";

const card = "rounded-2xl bg-gray-500 p-8 md:p-10";

function Skeleton({ className }: { className: string }) {
  return <div className={`rounded-full bg-gray-400 ${className}`} />;
}

// Ilustração do card "Personalizável": cards laterais + prévia da loja.
function StorePreview() {
  return (
    <div aria-hidden className="grid grid-cols-[110px_1fr] gap-4 md:gap-6">
      <div className="flex flex-col gap-3">
        {[StoreIcon, HeartHandshakeIcon].map((Icon, i) => (
          <div key={i} className="flex flex-col gap-2 rounded-md bg-gray-400/60 p-4">
            <Icon size={20} className="text-cyan-100" />
            <Skeleton className="h-2 w-10" />
            <Skeleton className="h-2 w-14" />
          </div>
        ))}
      </div>
      <div className="mt-6 overflow-hidden rounded-md bg-gray-400/60">
        <div className="flex h-36 items-center justify-center bg-gray-400/60">
          <div className="flex size-16 items-center justify-center rounded-full bg-cyan-200 text-cyan-100">
            <ShoppingBagIcon size={32} />
          </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-2 w-1/2" />
          <Skeleton className="h-2 w-1/3" />
        </div>
      </div>
    </div>
  );
}

export function Highlights() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-5 px-6 md:grid-cols-2">
      <article className={card}>
        <Tag>Simples</Tag>
        <h2 className="text-heading-md mt-4 text-gray-100">
          Crie um catálogo de produtos online em poucos minutos
        </h2>
      </article>

      <article className={card}>
        <Tag>Prático</Tag>
        <h2 className="text-heading-md mt-4 text-gray-100">
          Venda para seu público através de uma plataforma única
        </h2>
      </article>

      <article className={`${card} grid gap-8 md:col-span-2 md:grid-cols-2`}>
        <div className="flex flex-col items-start gap-8 md:justify-between">
          <div>
            <Tag>Personalizável</Tag>
            <h2 className="text-heading-md mt-4 max-w-sm text-gray-100">
              Tenha uma loja online personalizada com a cara da sua marca
            </h2>
          </div>
          <CtaLink className="order-last w-full md:order-none md:w-auto" />
        </div>
        <StorePreview />
      </article>
    </section>
  );
}
