import Link from "next/link";
import { StatusPage } from "@/components/status-page";
import { buttonVariants } from "@/components/ui/button";

// Server Component. Renderizado quando nenhuma rota casa com a URL (404 global)
// ou quando alguém chama notFound() fora de um segmento com not-found próprio.
export default function NotFound() {
  return (
    <StatusPage
      tag="404"
      title="Página não encontrada"
      description="O endereço que você tentou acessar não existe ou foi movido."
    >
      <Link href="/" className={buttonVariants()}>
        Voltar para o início
      </Link>
    </StatusPage>
  );
}
