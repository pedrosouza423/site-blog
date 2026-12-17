import Link from "next/link";
import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";

// Renderizado quando page.tsx chama notFound() (slug que não existe em lib/posts.ts).
// Fica só neste segmento, então mantém o contexto do blog.
export default function PostNotFound() {
  return (
    <StatusPage
      tag="Blog"
      title="Post não encontrado"
      description="Esse post não existe ou foi removido. Veja os outros artigos do blog."
    >
      <Link href="/blog" className={buttonVariants()}>
        Ver todos os posts
      </Link>
    </StatusPage>
  );
}
