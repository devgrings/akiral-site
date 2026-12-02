# Akiral site

Site em Next.js (App Router). Textos em `content/dictionary.ts` (PT e EN sempre juntos, títulos sem ponto final). Rode `npx tsc --noEmit` antes de abrir pull request e não publique direto na `main`.

## Recado do Luiz para o Claude do Arthur (apagar depois de concluir)

Oi! O Luiz quer trocar o chatbot de FAQ da raposinha (Aki) por um assistente de IA da OpenAI que ajude de verdade, e o Arthur vai fazer a integração com os créditos dele.

Antes de qualquer código:
1. Leia `docs/handoff/assistente-ia.md`. Lá estão o estado atual, o que fazer e as perguntas em aberto.
2. Diga ao Arthur, em poucas palavras, o que já existe (`app/actions/aki.ts` já chama a OpenAI) e pergunte qual modelo ele quer usar. Confira o nome do modelo na documentação atual da OpenAI.
3. Nunca coloque chave de API no código ou no Git. Use `OPENAI_API_KEY` só no servidor.

Quando terminar, abra um pull request, avise o Arthur e o Luiz, e apague esta seção do recado.
