import { ClockIcon, StoreIcon } from "@/components/icons";
import { CtaLink } from "@/components/ui/cta-link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 right-0 hidden h-[491px] w-[471px] bg-[url('/assets/background-hero.svg')] bg-contain bg-right-top bg-no-repeat md:block"
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 pt-12 pb-24 text-center md:items-start md:pt-20 md:pb-32 md:text-left">
        <h1 className="text-heading-xl md:text-heading-hg max-w-[640px] text-gray-100">
          Venda seus produtos como afiliado em um único lugar
        </h1>

        <ul className="text-body-md flex flex-col gap-2 text-gray-200">
          <li className="flex items-center gap-3">
            <ClockIcon size={20} className="text-cyan-100" aria-hidden />
            Crie o seu site em menos de 5 minutos
          </li>
          <li className="flex items-center gap-3">
            <StoreIcon size={20} className="text-cyan-100" aria-hidden />
            Acompanhe e otimize seu negócio online
          </li>
        </ul>

        <div className="flex flex-col items-center gap-4 md:items-start">
          <CtaLink />
          <p className="text-body-xs text-gray-300">Não precisa de cartão de crédito</p>
        </div>
      </div>
    </section>
  );
}
