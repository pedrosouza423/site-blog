# Spec: fluxo padrão de subida, PR e review

Este é o processo padrão para qualquer mudança neste repositório. Vale para pessoas e para agentes (Claude Code).

## 1. Princípios

- Nunca fazer push direto na `main`. Toda mudança entra via Pull Request.
- Um PR = um assunto. PRs pequenos e focados.
- O PR só é considerado pronto quando os checks locais passam.
- Nunca fazer merge sem aprovação humana. Agentes não fazem merge.

## 2. Subida (branch + commit + push)

1. Atualizar a base: `git fetch origin && git switch main && git pull --ff-only`.
2. Criar branch a partir da `main`, com prefixo por tipo:
   `feat/`, `fix/`, `docs/`, `chore/`, `refactor/` (ex.: `feat/pagina-inicial`).
3. Antes de commitar, rodar os checks (seção 5).
4. Commits pequenos, no padrão Conventional Commits:
   `tipo(escopo): resumo no imperativo` (ex.: `feat(home): adiciona lista de posts`).
5. Não commitar: `.env*` (exceto `.env.example`), `node_modules/`, `.next/`, segredos, chaves.
6. Subir: `git push -u origin <branch>`.

## 3. Abertura do PR

- Abrir com `gh pr create --base main`, usando o template em `.github/pull_request_template.md`.
- Título no mesmo padrão dos commits.
- A descrição deve conter: o que mudou, por quê, como testar e o resultado dos checks.
- Mudanças visuais: incluir screenshot ou descrição do antes/depois.
- Se o PR ainda não está pronto, abrir como draft (`--draft`).

## 4. Review

O autor:
- Revisa o próprio diff antes de pedir review (`git diff main...HEAD`).
- Responde todos os comentários e resolve as threads após corrigir.
- Empurra correções como novos commits no mesmo branch (sem force-push depois de iniciado o review, salvo combinado).

O revisor verifica:
- **Correção:** a mudança faz o que a descrição diz, sem bugs ou regressões óbvias.
- **Escopo:** nada além do assunto do PR.
- **Next.js:** este projeto usa uma versão do Next.js com breaking changes. Conferir o uso de APIs contra `node_modules/next/dist/docs/`.
- **Qualidade:** tipos, acessibilidade básica, nomes claros, sem código morto.
- **Segurança:** sem segredos, sem dados pessoais, sem dependências desnecessárias.

Revisão por agente: usar `/code-review` no diff atual ou no PR. Os achados são sugestões e passam pelo autor humano.

## 5. Checks obrigatórios (Definition of Done)

```bash
npm run lint
npm run build
```

- Ambos devem terminar sem erro.
- Lockfile: o projeto tem `package-lock.json` e `pnpm-lock.yaml`. Usar um só gerenciador por PR e não alterar o outro lockfile sem motivo.

## 6. Merge

- Somente após: checks verdes, pelo menos 1 aprovação e nenhuma thread aberta.
- Preferir **squash merge** com título no padrão Conventional Commits.
- Apagar o branch após o merge.

## 7. Instruções para agentes

Quando o usuário pedir "subir / abrir PR / revisar":
1. Criar branch (nunca usar `main`), rodar os checks, commitar e fazer push.
2. Abrir o PR com o template, informando o resultado dos checks.
3. Rodar a revisão do diff e reportar os achados no PR ou ao usuário.
4. Não fazer merge, não fazer force-push na `main` e não pular checks sem avisar.
