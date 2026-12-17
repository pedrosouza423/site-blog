"use client";

import { useState } from "react";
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

  const copy = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
        {copied ? "Link copiado" : ""}
      </span>
    </div>
  );
}
