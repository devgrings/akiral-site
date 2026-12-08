# Akiral · site institucional

Site da [Akiral](https://akiral.com), estúdio de software de Santa Catarina que cria sites que agendam sozinhos e automação de atendimento (WhatsApp, agenda e leads) para pequenos negócios.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)

## Destaques

- **Bilíngue (PT/EN)** com rotas próprias por idioma (`app/(pt)` e `app/(en)`) e textos centralizados em `content/dictionary.ts`
- **Capa em vídeo** com tema claro e escuro, legendas WebVTT e fallback em imagem
- **Aki**, assistente do site, via Server Action que chama a API da OpenAI só no servidor, com limite de uso
- **Projetos (cases)** gerados a partir de `content/cases.ts`, com páginas e Open Graph próprios
- **SEO**: sitemap, robots, dados estruturados (schema.org), imagem Open Graph dinâmica e `llms.txt`
- **Design system** próprio em CSS Modules e tokens (`app/styles/tokens.css`), sem framework de UI

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # opcional: formulário (Resend) e assistente (OpenAI)
npm run dev
```

Sem as variáveis de ambiente o site funciona normalmente: o formulário orienta o visitante para o e-mail e o assistente aparece como indisponível.

Antes de abrir um pull request:

```bash
npx tsc --noEmit
```

## Estrutura

```
app/            rotas (App Router), actions, SEO e estilos globais
components/     componentes do site e primitivas de UI
content/        textos, configuração e cases
lib/            i18n, SEO e utilitários
docs/brand/     decisões de marca, identidade e design system
explorations/   estudos visuais da identidade
public/         logos, imagens dos cases e vídeos da capa
```

## Licença

Código disponibilizado para consulta. Marca, logotipos, vídeos, textos e imagens são da Akiral e não podem ser reutilizados sem autorização.
