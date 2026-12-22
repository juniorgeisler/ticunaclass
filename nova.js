/* Unidade modelo do caminho novo: "Você quer…?" (oferecer e convidar).
   Frases dos livros têm som (sons.js, corte automático alinhado ao MP3 do jw.org).
   Frases do Manual não têm som. Palavras já ensinadas voltam como revisão, não como novas. */
window.NOVAS = {
  querer: {
    n: "Oferecer e convidar",
    // frases usadas na unidade (k = chave; s = livro:lição de onde vem o som)
    fr: {
      amigo: { tcn: "Yeuwa nanawa'e na namücü quiĩü̃.", pt: "Ele (Jeová) quer ser seu amigo.", s: "lff:8", foto: "img/b0/amucu.jpg" },
      presente: { tcn: "Yumüẽ rü tüü̃ wüi ãmare nĩĩ", pt: "A oração é um presente de Deus para nós.", s: "lff:9", foto: "img/u/amare.svg" },
      naoquero: { tcn: "— Pa Ãẽ'gacü, tama tchanawa'e i ngẽma ãmaregü.", pt: "— Senhor, não quero esses presentes.", s: "lfb:63", foto: "img/u/amare.svg" },
      tama: { tcn: "Tama tchanawa'e!", pt: "Não quero! (Não posso!)", s: "lfb:14", foto: "img/b0/tama.jpg" },
      cumucu: { tcn: "Cunawa'e i wüi i aicumaü̃ cumücü nhama Yonatáü̃rüü̃?", pt: "Você quer um amigo de verdade como Jônatas?", s: "lfb:42", foto: "img/b0/amucu.jpg" },
      rei: { tcn: "— Tanawa'egü ya wüi ya ãẽ'gacü, nhanagürügü.", pt: "— Nós queremos um rei!, eles disseram.", s: "lfb:39" },
      voces: { tcn: "Rü name togümaã peü i ngẽmatama penawa'e na pemaã naüü̃.", pt: "Tratem os outros do jeito que vocês querem ser tratados.", s: "lfb:81" },
      paraiso: { tcn: "Yeuwa nanawa'e i cuma rü meẽtchiü̃ i naanewa cumaü̃.", pt: "Jeová quer que você viva bem na terra (no Paraíso).", s: "lfb:103", foto: "img/b0/naane.jpg" },
      quem: { tcn: "Teé cunawa'e wenaarü nüü̃ cudau ínarüdagu?", pt: "Quem você quer ver de novo na ressurreição?", s: "lff:30" },
      livro: { tcn: "Rü yeguma nayawãnagu ga popera rü duü̃ü̃gü inatchigü.", pt: "Quando ele abriu o livro, o povo ficou de pé.", s: "lfb:66", foto: "img/u/popera.svg" },
      reuniao: { tcn: "Ta'acü nangupetüü̃ i ngẽma ngutaque'ewa?", pt: "O que acontece nessas reuniões?", s: "lff:10", foto: "img/b0/ngutaque.jpg" },
      // Manual de sobrevivência (sem som)
      m_popera: { tcn: "Cunawa'e wüi popera?", pt: "Você quer uma publicação?", fonte: "MAN", foto: "img/u/popera.svg" },
      m_amare: { tcn: "Ãmare niĩ cuca'.", pt: "É um presente para você.", fonte: "MAN", foto: "img/u/amare.svg" },
      m_gratis: { tcn: "Nangetanüü̃ niĩ.", pt: "É de graça.", fonte: "MAN" },
      m_zap: { tcn: "Tchi cunawa'egu cuü̃ tchanamu i curü Whatsappwa.", pt: "Se você quiser, eu te mando no seu WhatsApp.", fonte: "MAN" },
      m_convite: { tcn: "Cuna tchau i torü Ngutaque'eca'.", pt: "Convido você para a nossa reunião.", fonte: "MAN", foto: "img/b0/ngutaque.jpg" }
    },
    palavras: {
      ãmare: { pt: "presente", foto: "img/u/amare.svg", fr: "presente" },
      popera: { pt: "publicação; livro; carta (papel escrito)", foto: "img/u/popera.svg", fr: "livro" }
    },
    // palavras de unidades anteriores que voltam aqui (revisão)
    volta: ["amücü", "ngutaque'e", "ĩpata", "ngü̃", "tama", "wüi"],
    // o verbo: prefixo de quem + nawa'e
    verbo: { raiz: "nawa'e", pt: "querer; precisar", formas: [
      ["tcha", "eu", "tama", "Tama tchanawa'e!"],
      ["cu", "você", "cumucu", "Cunawa'e i wüi i aicumaü̃ cumücü…?"],
      ["na", "ele", "amigo", "Yeuwa nanawa'e na namücü quiĩü̃."],
      ["ta", "nós", "rei", "Tanawa'egü ya wüi ya ãẽ'gacü"],
      ["pe", "vocês", "voces", "…ngẽmatama penawa'e…"]
    ] },
    licoes: [
      { t: "Ouvir: quem quer o quê?", tipo: "OUVIR E PALAVRAS", min: 6, passos: [
        { k: "intro", txt: "Primeiro só ouvir. Ouça cada frase algumas vezes olhando o desenho. Não precisa entender tudo." },
        { k: "ouvir", fr: "amigo" },
        { k: "ouvir", fr: "presente" },
        { k: "palavra", w: "ãmare" },
        { k: "ouvir", fr: "naoquero" },
        { k: "palavra", w: "popera" },
        { k: "ouvir", fr: "reuniao" },
        { k: "qualimg", n: 5 },
        { k: "ouvirimg", frs: ["amigo", "naoquero", "reuniao", "livro"] }
      ] },
      { t: "O verbo querer", tipo: "UM VERBO", min: 7, passos: [
        { k: "achar", fr: "cumucu" },
        { k: "achar", fr: "amigo" },
        { k: "achar", fr: "rei" },
        { k: "achar", fr: "tama" },
        { k: "padrao" },
        { k: "quem", n: 5 },
        { k: "forma", n: 4 }
      ] },
      { t: "Pedacinho -wa e palavras parecidas", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
        { k: "wa" },
        { k: "pedacinho", suf: "-wa", palavras: ["ngutaque'e", "ĩpata", "naane"] },
        { k: "gemeas", frs: ["tama", "cumucu", "amigo", "quem", "naoquero"] }
      ] },
      { t: "Oferecer e convidar", tipo: "MONTAR E CONVERSAR", min: 7, passos: [
        { k: "montar", ideia: [["voce"], ["?"], ["foto", "img/u/popera.svg"]], fr: "m_popera", tiles: ["Cunawa'e", "wüi", "popera?"], extra: ["Tchanawa'e", "ĩpata"] },
        { k: "montar", ideia: [["foto", "img/u/amare.svg"], ["seta"], ["voce"]], fr: "m_amare", tiles: ["Ãmare", "niĩ", "cuca'."], extra: ["popera", "tama"] },
        { k: "montar", ideia: [["eu"], ["nao"]], fr: "tama", tiles: ["Tama", "tchanawa'e!"], extra: ["cunawa'e", "ngü̃"] },
        { k: "montar", ideia: [["eu"], ["seta"], ["voce"], ["foto", "img/b0/ngutaque.jpg"]], fr: "m_convite", tiles: ["Cuna", "tchau", "i", "torü", "Ngutaque'eca'."], extra: ["ĩpata", "tchanawa'e"] },
        { k: "conversa", falas: [
          ["P", "Numaẽ!", "Olá!"],
          ["M", "Numaẽ.", "Olá."],
          ["P", "Cunawa'e wüi popera?", "Você quer uma publicação?"],
          ["M", "Ngü̃.", "Sim."],
          ["P", "Ãmare niĩ cuca'.", "É um presente para você."],
          ["M", "Moẽtchi.", "Obrigado."],
          ["P", "Cuna tchau i torü Ngutaque'eca'.", "Convido você para a nossa reunião."],
          ["P", "Wenaguarü!", "Até a próxima!"]
        ] },
        { k: "levar", frs: ["m_popera", "m_amare", "m_convite"] }
      ] }
    ]
  }
};
