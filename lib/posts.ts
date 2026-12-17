export type PostBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: { title: string; text: string }[] };

export type Author = { name: string; avatar: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // dd/mm/aa
  image: string;
  author: Author;
  content: PostBlock[];
};

const authors = {
  aspen: { name: "Aspen Dokidis", avatar: "/images/authors/aspen-dokidis.svg" },
  dulce: { name: "Dulce Westervelt", avatar: "/images/authors/dulce-westervelt.svg" },
  cristofer: { name: "Cristofer Carder", avatar: "/images/authors/cristofer-carder.svg" },
  martin: { name: "Martin Geidt", avatar: "/images/authors/martin-geidt.svg" },
} satisfies Record<string, Author>;

const closing: PostBlock = {
  type: "p",
  text: "Está pronto para colocar seus produtos no mundo? Com o Site.Set, criar sua loja online é rápido, simples e acessível. Desde a configuração do site até a finalização da compra, oferecemos todas as ferramentas necessárias para você vender com sucesso.",
};

// Conteúdo provisório: troque pelas imagens e textos reais quando estiverem disponíveis.
export const posts: Post[] = [
  {
    slug: "transformando-seu-negocio-em-uma-loja-virtual",
    title: "Transformando seu negócio em uma loja virtual",
    excerpt:
      "Se você está buscando uma maneira simples e eficaz de vender seus produtos online, o Site.Set é a solução perfeita para você.",
    date: "20/12/24",
    image: "/images/posts/post-1.svg",
    author: authors.aspen,
    content: [
      {
        type: "p",
        text: "Se você está buscando uma maneira simples e eficaz de vender seus produtos online, o Site.Set é a solução perfeita para você. Criar uma loja virtual de sucesso nunca foi tão fácil. Com nossa plataforma intuitiva, você pode criar um site profissional para sua loja em minutos, sem precisar de conhecimentos técnicos.",
      },
      { type: "p", text: "Veja o que nossa plataforma oferece:" },
      {
        type: "list",
        items: [
          { title: "Loja responsiva", text: "Sua loja estará otimizada para todos os dispositivos, garantindo uma experiência de compra perfeita em qualquer tela." },
          { title: "Gestão de inventário", text: "Organize seus produtos com facilidade e mantenha o controle sobre o estoque de sua loja." },
          { title: "Formas de pagamento", text: "Aceite pagamentos de forma rápida e segura com várias opções de gateways de pagamento." },
          { title: "SEO e Marketing", text: "Nossa plataforma já vem com ferramentas de SEO integradas para ajudar sua loja a ser encontrada mais facilmente nos motores de busca." },
          { title: "Suporte especializado", text: "Nossa equipe de suporte está sempre disponível para ajudar você com qualquer dúvida ou desafio." },
        ],
      },
      closing,
    ],
  },
  {
    slug: "5-motivos-para-escolher-o-site-set",
    title: "5 motivos para escolher o Site.Set",
    excerpt:
      "O Site.Set oferece tudo o que você precisa para criar uma loja online eficiente e personalizada. Desde a integração com sistemas de pagamento até a criação de páginas otimizadas.",
    date: "16/11/24",
    image: "/images/posts/post-2.svg",
    author: authors.dulce,
    content: [
      { type: "p", text: "O Site.Set oferece tudo o que você precisa para criar uma loja online eficiente e personalizada. Desde a integração com sistemas de pagamento até a criação de páginas otimizadas." },
      closing,
    ],
  },
  {
    slug: "como-atrair-consumidores",
    title: "Como atrair consumidores",
    excerpt:
      "Atrair consumidores para sua loja online é uma das chaves para o sucesso no e-commerce. Para conquistar novos clientes, é essencial adotar estratégias eficazes.",
    date: "24/09/24",
    image: "/images/posts/post-3.svg",
    author: authors.aspen,
    content: [
      { type: "p", text: "Atrair consumidores para sua loja online é uma das chaves para o sucesso no e-commerce. Para conquistar novos clientes, é essencial adotar estratégias eficazes." },
      closing,
    ],
  },
  {
    slug: "crie-sua-loja-e-comece-a-vender",
    title: "Crie sua loja e comece a vender",
    excerpt:
      "A criação de um e-commerce não precisa ser difícil. Desde o cadastro de produtos até o design da sua página, nossa plataforma oferece tudo o que você precisa para vender.",
    date: "05/11/24",
    image: "/images/posts/post-4.svg",
    author: authors.aspen,
    content: [
      { type: "p", text: "A criação de um e-commerce não precisa ser difícil. Desde o cadastro de produtos até o design da sua página, nossa plataforma oferece tudo o que você precisa para vender." },
      closing,
    ],
  },
  {
    slug: "as-vantagens-de-ter-uma-loja-online",
    title: "As vantagens de ter uma loja online",
    excerpt:
      "Com a evolução digital, mais consumidores preferem fazer compras pela internet, o que torna fundamental para qualquer empreendedor ter uma presença online.",
    date: "02/10/24",
    image: "/images/posts/post-5.svg",
    author: authors.cristofer,
    content: [
      { type: "p", text: "Com a evolução digital, mais consumidores preferem fazer compras pela internet, o que torna fundamental para qualquer empreendedor ter uma presença online." },
      closing,
    ],
  },
  {
    slug: "a-jornada-do-empreendedorismo",
    title: "A jornada do empreendedorismo",
    excerpt:
      "Empreendedores de todos os tamanhos confiam no Site.Set para lançar e gerenciar suas lojas online com facilidade. Descubra como nossa plataforma simplifica a jornada.",
    date: "01/12/24",
    image: "/images/posts/post-6.svg",
    author: authors.martin,
    content: [
      { type: "p", text: "Empreendedores de todos os tamanhos confiam no Site.Set para lançar e gerenciar suas lojas online com facilidade. Descubra como nossa plataforma simplifica a jornada." },
      closing,
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
