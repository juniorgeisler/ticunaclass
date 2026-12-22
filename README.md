# Ticuna · Aprender pregando

Curso novo de Ticuna baseado nos vídeos de ministério do jw.org (série de conversas 2021-2023).

- `index.html`: o curso novo (blocos Vídeos, Gramática e Arquivo).
- `dados.js`: o conteúdo das lições (Etapa 1, temas e a unidade "Governo de Deus").
- `firebase-config.js`: configuração do login com Google (projeto Firebase "TicunaClass"). As lições de vídeo pedem login.
- `firestore.rules`: cópia das regras publicadas no Firebase (qualquer conta Google com e-mail verificado entra; cada uma só lê e grava o próprio progresso, em `curso/{uid}`).
- `trilha/index.html`: a Trilha antiga (arquivo). É gerada; não edite à mão.

O vídeo é carregado direto do jw.org na hora (não fica guardado aqui). O progresso fica no aparelho e, com login ligado, também na conta.
