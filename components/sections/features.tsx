import {
  HeartHandshakeIcon,
  PaintbrushVerticalIcon,
  StoreIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: PaintbrushVerticalIcon,
    title: "Personalize seu site",
    text: "Adicione sua logo, favicon, cores no seu catalago e tenha tudo com a sua cara.",
    card: "bg-blue-400",
    tile: "bg-blue-300 text-blue-100",
  },
  {
    icon: StoreIcon,
    title: "Venda de qualquer loja",
    text: "Não importa a loja, o Site.Set permite que você insera qualquer link de afiliado.",
    card: "bg-cyan-300",
    tile: "bg-cyan-200 text-cyan-100",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Receba suporte amigável",
    text: "Nossa equipe estará sempre pronta para te atender para ajudar no que for preciso.",
    card: "bg-blue-400",
    tile: "bg-blue-300 text-blue-100",
  },
] as const;

export function Features() {
  return (
    <section className="mt-24 bg-gray-600 bg-[url('/assets/background-features.svg')] bg-cover bg-center py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <h2 className="text-heading-lg md:text-heading-xl mx-auto max-w-xl text-center text-gray-100">
          Sua loja de afiliados, simples, do jeito que deveria ser
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text, card, tile }) => (
            <article key={title} className={cn("flex flex-col gap-3 rounded-lg p-5", card)}>
              <div className={cn("flex size-8 items-center justify-center rounded-md", tile)}>
                <Icon size={18} aria-hidden />
              </div>
              <h3 className="text-heading-sm text-gray-100">{title}</h3>
              <p className="text-body-sm text-gray-200">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
