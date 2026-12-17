"use client";

import { useEffect, useState } from "react";
import {
  FacebookIcon,
  LinkedinIcon,
  LinkIcon,
  SlackIcon,
} from "@/components/icons";
import { ShareButton } from "@/components/ui/share-button";

// O Slack não tem URL pública de compartilhamento: o botão copia o link para colar lá.
export function ShareActions() {
  const [copied, setCopied] = useState(false);

  const open = (base: string) =>
    window.open(`${base}${encodeURIComponent(window.location.href)}`, "_blank", "noopener,noreferrer");

  const [failed, setFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setFailed(false);
      setCopied(true);
    } catch {
      // Sem permissão ou origem insegura (http): avisa em vez de falhar em silêncio.
      setCopied(false);
      setFailed(true);
    }
  };

  useEffect(() => {
    if (!copied && !failed) return;
    const t = setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2000);
    return () => clearTimeout(t);
  }, [copied, failed]);

  return (
    <div className="flex gap-2">
      <ShareButton
        icon={LinkedinIcon}
        aria-label="Compartilhar no LinkedIn"
        onClick={() => open("https://www.linkedin.com/sharing/share-offsite/?url=")}
      />
      <ShareButton
        icon={FacebookIcon}
        aria-label="Compartilhar no Facebook"
        onClick={() => open("https://www.facebook.com/sharer/sharer.php?u=")}
      />
      <ShareButton icon={SlackIcon} aria-label="Copiar link para compartilhar no Slack" onClick={copy} />
      <ShareButton icon={LinkIcon} aria-label="Copiar link" onClick={copy} />
      <span role="status" className="sr-only">
        {copied ? "Link copiado" : failed ? "Não foi possível copiar o link" : ""}
      </span>
    </div>
  );
}
