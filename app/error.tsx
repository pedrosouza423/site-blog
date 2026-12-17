"use client"; // Error Boundaries precisam ser Client Components.

import { useEffect } from "react";
import { StatusPage } from "@/components/status-page";
import { Button } from "@/components/ui/button";

// Captura erros de renderização de qualquer página abaixo do layout raiz.
// Nesta versão do Next a função de nova tentativa se chama `retry` (não `reset`).
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error); // aqui entraria um serviço de monitoramento
  }, [error]);

  return (
    <StatusPage
      tag="Erro"
      title="Algo deu errado"
      description="Não foi possível carregar esta página. Tente novamente em instantes."
    >
      <Button onClick={() => retry()}>Tentar novamente</Button>
    </StatusPage>
  );
}
