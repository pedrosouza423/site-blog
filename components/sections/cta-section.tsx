import { StoreIcon } from "@/components/icons";
import { CtaLink } from "@/components/ui/cta-link";

// Seção final presente em todas as páginas, acima do Footer.
export function CtaSection() {
  return (
    <section className="mt-24 flex flex-col items-center">
      <div className="relative z-10 -mb-10 flex size-20 items-center justify-center rounded-full bg-cyan-300 text-cyan-100">
        <StoreIcon size={40} aria-hidden />
      </div>
      <div className="flex w-full flex-col items-center gap-8 bg-gray-600 bg-[url('/assets/background-footer.svg')] bg-cover bg-center px-6 pt-20 pb-24 text-center">
        <h2 className="text-heading-lg md:text-heading-xl max-w-xl text-gray-100">
          Crie uma loja online e inicie suas vendas ainda hoje
        </h2>
        <CtaLink />
      </div>
    </section>
  );
}
