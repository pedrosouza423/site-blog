import Image from "next/image";

const testimonials = [
  {
    quote:
      "Criar minha loja com o site.set foi a melhor decisão para o meu negócio. A plataforma é super intuitiva, e consegui colocar meus produtos à venda em poucos minutos.",
    name: "Annette Bones",
    role: "CEO na Anne Corp",
    avatar: "/images/authors/annette-bones.svg",
  },
  {
    quote:
      "Transformar minha ideia em uma loja online foi fácil e rápido. Adorei as opções de personalização e a simplicidade para gerenciar os pedidos. Já vejo meus produtos alcançando mais pessoas!",
    name: "Jacob Jones",
    role: "CEO na JJ Org",
    avatar: "/images/authors/jacob-jones.svg",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pt-24">
      <h2 className="text-heading-lg text-center text-gray-100">Quem utiliza, aprova!</h2>

      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col justify-between gap-8 rounded-2xl border border-gray-500 bg-gray-600 p-8"
          >
            <blockquote className="text-body-md text-gray-200 italic">{t.quote}</blockquote>
            <figcaption className="flex items-center gap-3">
              <Image src={t.avatar} alt="" width={40} height={40} className="size-10 rounded-full" />
              <div>
                <p className="text-body-sm text-gray-100">{t.name}</p>
                <p className="text-body-xs text-gray-300">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
