# Assistente de IA do site (Aki): passagem de bastão

Escrito em 01/12/2026, para o Arthur e o Claude dele terminarem a integração. O Luiz pediu para deixar tudo preparado. **Nenhuma linha de código do assistente foi alterada ainda.**

## O que o Luiz quer
- Trocar o chatbot de perguntas frequentes (a raposinha no canto da página) por um assistente de IA que realmente ajude o visitante.
- Usar a OpenAI. O Luiz falou em um modelo "mini" (família 4) ou um mais avançado. **Confirme com o Arthur qual modelo usar e o confira na documentação atual da OpenAI antes de gravar o nome**, porque os nomes mudam.
- O Arthur tem créditos na OpenAI e faz a integração no dia 02/12/2026.

## Como está hoje (já funciona, é básico)
- `app/actions/aki.ts`: Server Action `askAki(question, locale)`. Chama `POST https://api.openai.com/v1/responses` com `store: false`, `max_output_tokens: 360`, timeout de 15 s.
- Modelo vem de `AKI_MODEL` (padrão `gpt-4.1-mini`). A chave vem de `OPENAI_API_KEY`. Sem chave, responde `offline` e o widget mostra mensagem de indisponível.
- O prompt do sistema usa só o FAQ do site (`content/dictionary.ts`, `faq.items`) como fonte de fatos da Akiral. Responde em texto simples, sem Markdown.
- Limite de uso: 8 perguntas por visitante e 60 no total a cada 10 minutos, **guardado em memória**. Em hospedagem serverless cada instância tem o seu contador, então o limite não é confiável.
- Cada pergunta é independente: não há histórico de conversa e não há streaming.
- Interface: `components/site/AkiHelp.tsx`, montada em `components/site/PageShell.tsx`. Mostra o aviso "A pergunta é processada pela OpenAI".

## O que fazer
1. Configurar `OPENAI_API_KEY` e `AKI_MODEL` nas variáveis de ambiente da hospedagem. Só no servidor, **nunca** com prefixo `NEXT_PUBLIC_`, e nunca no Git. `.env.example` já lista as duas.
2. Reescrever o prompt do sistema para o assistente ajudar de verdade. A oferta atual da Akiral é "site que agenda por você" para lava-rápidos e estética automotiva (o topo do site foi reescrito assim). O texto atual do prompt ainda fala do FAQ de software sob medida, então precisa ser revisto.
3. Decidir com o Luiz o que o assistente deve poder fazer: só responder dúvidas, ou também levar o visitante para agendar uma conversa (cal.com) e pedir orçamento. Hoje ele não executa ações nem acessa dados.
4. Considerar histórico de conversa, resposta em streaming e um limite de uso que valha entre instâncias (por exemplo um armazenamento externo). Definir também um teto de gasto na conta da OpenAI.
5. Manter o aviso de privacidade em `AkiHelp.tsx` e a página de privacidade em sincronia com o que de fato é enviado à OpenAI.
6. Rodar `npx tsc --noEmit` e abrir um pull request. Não publicar direto na `main`.

## Pendências do site (não são do assistente)
- O pull request #3 (topo mais cheio) estava aguardando merge na data deste texto.
- O vídeo do topo ainda mostra cenas que não combinam com lava-rápido (motorista de caminhão, atendente com fone).

## Perguntas para o Arthur
- Qual modelo e qual conta/projeto da OpenAI vão ser usados?
- Onde ficam as variáveis de ambiente (Vercel ou outra hospedagem)?
- Existe um limite de gasto mensal combinado?
