// Pedacinhos: dados do jogo de sufixos.
// Regra: só formas que aparecem nos livros em Ticuna do Brasil (Seja Feliz, Histórias da Bíblia, apostilas das reuniões)
// ou no material do Junior (Manual de sobrevivência, Aulas). Nada inventado.
// fonte: LIV = livros jw · MAN = Manual de sobrevivência · A5 = Aula 5 · REU = apostilas das reuniões
// Nas frases, {xx} marca o pedacinho que o aluno encaixa.
window.PEDACINHOS = {
  ordem: ["-gü", "-wa", "-maã", "-arü", "-ca'", "-tchiga"],
  pecas: {
    "-gü": {
      nome: "vários", cor: "#1F9D6B", fundo: "#E3F6EE", efeito: "varios", icone: "👥",
      sentido: "mais de um (plural)",
      dica: "Vai no fim da coisa: weri é um pássaro, werigü são vários. No verbo também: napuracü (ele trabalha), napuracüe (eles trabalham).",
      encaixe: [
        { base: "weri", foto: "img/b0/weri.jpg", pt0: "pássaro", forma: "werigü", pt: "pássaros", fonte: "LIV" },
        { base: "yatü", foto: "img/b0/yatu.jpg", pt0: "homem", forma: "yatügü", pt: "homens", fonte: "LIV" },
        { base: "ngutaque'e", foto: "img/b0/ngutaque.jpg", pt0: "reunião", forma: "ngutaque'egü", pt: "reuniões", fonte: "LIV" },
        { base: "carneru", foto: "img/b0/carneru.jpg", pt0: "ovelha", forma: "carnerugü", pt: "ovelhas", fonte: "REU" },
        { base: "popera", emoji: "📘", pt0: "livro, publicação", forma: "poperagü", pt: "publicações", fonte: "MAN" },
        { base: "natü", foto: "img/b0/natu.jpg", pt0: "rio", forma: "natügü", pt: "rios", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Nhaã popera{gü} Tupanaarü Oretchiga yau i tagawa.", pt: "Essas publicações falam sobre a Bíblia em Ticuna.", onde: "Na porta", fonte: "MAN" },
        { tcn: "Düca penangugü i weri{gü}!", pt: "Vejam só os pássaros!", onde: "Conversa", fonte: "LIV" },
        { tcn: "Pa Yatü{gü}, peporaeẽẽ!", pt: "Homens, coragem!", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-wa": {
      nome: "lugar", cor: "#1E6FD9", fundo: "#E4EFFD", efeito: "lugar", icone: "📍",
      sentido: "em, no, na (onde está)",
      dica: "Funciona até com palavra do português: internetwa (na internet), Whatsappwa (no WhatsApp). Você já pode usar hoje.",
      encaixe: [
        { base: "ĩpata", foto: "img/b0/ipata.jpg", pt0: "casa", forma: "ĩpatawa", pt: "em casa", fonte: "LIV" },
        { base: "ngutaque'e", foto: "img/b0/ngutaque.jpg", pt0: "reunião", forma: "ngutaque'ewa", pt: "na reunião", fonte: "LIV" },
        { base: "naane", foto: "img/b0/naane.jpg", pt0: "terra, mundo", forma: "naanewa", pt: "na terra, no mundo", fonte: "LIV" },
        { base: "daũ", foto: "img/b0/dau.jpg", pt0: "céu", forma: "daũwa", pt: "no céu", fonte: "LIV" },
        { base: "Tupanaarü Ore", foto: "img/b0/tupanaaruore.jpg", pt0: "a Bíblia", forma: "Tupanaarü Orewa", pt: "na Bíblia", fonte: "LIV" },
        { base: "internet", emoji: "🌐", pt0: "internet", forma: "internetwa", pt: "na internet", fonte: "MAN" }
      ],
      frases: [
        { tcn: "Ta'acü nangupetüü̃ i ngẽma ngutaque'e{wa}?", pt: "O que acontece nessas reuniões?", onde: "Convite", fonte: "LIV" },
        { tcn: "Yeuwa nanawa'e i cuma rü meẽtchiü̃ i naane{wa} cumaü̃.", pt: "Jeová quer que você viva no Paraíso (na terra)!", onde: "Estudo", fonte: "LIV" },
        { tcn: "Cuü̃ nangẽma wüi Biblía cupata{wa}?", pt: "Você tem uma Bíblia na sua casa?", onde: "Na porta", fonte: "MAN" },
        { tcn: "Tchi cunawa'egu cuü̃ tchanamu i curü Whatsapp{wa}.", pt: "Se você quiser, eu te envio no seu WhatsApp.", onde: "Na porta", fonte: "MAN" },
        { tcn: "Tupanaarü Ore{wa} nangẽma meẽtchi ucu'ẽgü.", pt: "A Bíblia tem bons conselhos.", onde: "Estudo", fonte: "MAN" }
      ]
    },
    "-maã": {
      nome: "com", cor: "#E2701A", fundo: "#FDEBDD", efeito: "com", icone: "🤝",
      sentido: "com (junto de alguém ou usando algo)",
      dica: "Com pessoas: cumaã (com você), tchamaã (comigo), tamaã (com a gente). E com coisas: ta'acümaã? (com o quê?).",
      encaixe: [
        { base: "cu-", emoji: "👉", pt0: "você", forma: "cumaã", pt: "com você", fonte: "MAN" },
        { base: "tcha-", emoji: "🙋", pt0: "eu", forma: "tchamaã", pt: "comigo", fonte: "LIV" },
        { base: "ta-", emoji: "👨‍👩‍👧", pt0: "nós", forma: "tamaã", pt: "com a gente", fonte: "LIV" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwamaã", pt: "com Jeová", fonte: "LIV" },
        { base: "duü̃ü̃gü", emoji: "👥", pt0: "pessoas", forma: "duü̃ü̃gümaã", pt: "com as pessoas", fonte: "MAN" }
      ],
      frases: [
        { tcn: "Paatchica cu{maã} tchideatchaü̃!", pt: "Gostaria de falar com você rapidamente!", onde: "Na porta", fonte: "MAN" },
        { tcn: "Nhu'ma rü duü̃ü̃gü{maã} tideagü i Tupanaarü Oretchiga!", pt: "Hoje estamos falando com as pessoas sobre a Bíblia!", onde: "Na porta", fonte: "MAN" },
        { tcn: "Moẽ i curü dea. Tchoü̃ nameü̃ cu{maã} tchidea!", pt: "Obrigado pela conversa. Gostei de conversar com você!", onde: "Despedida", fonte: "MAN" },
        { tcn: "Nhuãcü Yeuwa{maã} tideagü?", pt: "Como podemos conversar com Jeová?", onde: "Estudo", fonte: "LIV" },
        { tcn: "Rü name togü{maã} peü i ngẽmatama penawa'e na pemaã naüü̃.", pt: "Tratem os outros como vocês querem ser tratados (lit. façam com os outros...).", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-arü": {
      nome: "de quem", cor: "#8A4FD8", fundo: "#F0E8FC", efeito: "dono", icone: "🏷️",
      sentido: "de (de quem é)",
      dica: "A ordem é ao contrário do português: primeiro o dono, depois a coisa. Tupanaarü Ore = de Deus a Palavra = a Bíblia.",
      encaixe: [
        { base: "Tupana", nome: true, pt0: "Deus", forma: "Tupanaarü", pt: "de Deus", fonte: "LIV", junto: "Tupanaarü Ore = a Palavra de Deus" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwaarü", pt: "de Jeová", fonte: "LIV" },
        { base: "yatü", foto: "img/b0/yatu.jpg", pt0: "homem", forma: "yatüarü", pt: "do homem", fonte: "LIV" },
        { base: "naane", foto: "img/b0/naane.jpg", pt0: "terra", forma: "naanearü", pt: "da terra", fonte: "REU" },
        { base: "carnéru", foto: "img/b0/carneru.jpg", pt0: "ovelha", forma: "carnéruarü", pt: "das ovelhas", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Ngetchutchu{arü} yutchiga", pt: "A morte de Jesus", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Abé rü carnéru{arü} dauruü̃ niĩ.", pt: "Abel cuidava de ovelhas (lit. das ovelhas o cuidador).", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Tupana{arü} Ore nanangãü̃ torü cagü i maü̃tchiga.", pt: "A Bíblia responde nossas perguntas sobre a vida.", onde: "Na porta", fonte: "MAN" }
      ]
    },
    "-ca'": {
      nome: "para", cor: "#D2384B", fundo: "#FBE3E6", efeito: "para", icone: "🎯",
      sentido: "para (para quem, para onde, em busca de)",
      dica: "Com pessoa é para quem: cuca' (para você). Com coisa é ir em busca: tchonica' (atrás de um peixe).",
      encaixe: [
        { base: "cu-", emoji: "👉", pt0: "você", forma: "cuca'", pt: "para você", fonte: "MAN" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwaca'", pt: "para Jeová", fonte: "LIV" },
        { base: "ngutaque'e", foto: "img/b0/ngutaque.jpg", pt0: "reunião", forma: "ngutaque'eca'", pt: "para a reunião", fonte: "MAN" },
        { base: "tchoni", foto: "img/b0/tchoni.jpg", pt0: "peixe", forma: "tchonica'", pt: "um peixe (pedir, buscar)", fonte: "LIV" },
        { base: "deá", foto: "img/b0/dea.jpg", pt0: "água", forma: "deáca'", pt: "atrás de água", fonte: "REU" }
      ],
      frases: [
        { tcn: "Amare niĩ cu{ca'}.", pt: "É um presente para você.", onde: "Na porta", fonte: "MAN" },
        { tcn: "Cuna tchau i torü Ngutaque'e{ca'}.", pt: "Convido você para a nossa reunião.", onde: "Convite", fonte: "MAN" },
        { tcn: "Cu{ca'} tchapeme!", pt: "Parabéns! (para você)", onde: "Conversa", fonte: "MAN" },
        { tcn: "Yeuwa{ca'} cumeẽtchi.", pt: "Você é especial para Jeová.", onde: "Estudo", fonte: "LIV" }
      ]
    },
    "-tchiga": {
      nome: "sobre", cor: "#B7860B", fundo: "#FBF1D6", efeito: "sobre", icone: "💬",
      sentido: "sobre, a respeito de (o assunto)",
      dica: "É o pedacinho do assunto da conversa. ngẽmatchiga (sobre isso) aparece o tempo todo na pregação.",
      encaixe: [
        { base: "ngẽma", emoji: "👆", pt0: "isso", forma: "ngẽmatchiga", pt: "sobre isso", fonte: "MAN" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwatchiga", pt: "sobre Jeová", fonte: "LIV" },
        { base: "Tupanaarü Ore", foto: "img/b0/tupanaaruore.jpg", pt0: "a Bíblia", forma: "Tupanaarü Oretchiga", pt: "sobre a Bíblia", fonte: "MAN" },
        { base: "ta'acü", emoji: "❓", pt0: "o quê", forma: "ta'acütchiga", pt: "sobre o quê?", fonte: "LIV" },
        { base: "naane", foto: "img/b0/naane.jpg", pt0: "terra", forma: "naanetchiga", pt: "sobre a terra", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Yeera ngẽma{tchiga} cumaã tchideatchaü̃.", pt: "Quero falar mais sobre isso com você.", onde: "Revisita", fonte: "MAN" },
        { tcn: "Cuma rü nüü̃ cucua'tchaü̃ yeera i ngẽma{tchiga}?", pt: "Você gostaria de aprender mais sobre isso?", onde: "Na porta", fonte: "MAN" },
        { tcn: "Cuü̃ name rü ta nüü̃ icua' i Yeuwa{tchiga}?", pt: "Você também gosta de aprender sobre Jeová?", onde: "Estudo", fonte: "LIV" }
      ]
    }
  },
  // Raio-X: palavras longas dos livros para desmontar. partes = pedaços na ordem; o 1º é a raiz.
  raiox: [
    { forma: "ngutaque'egüwa", partes: ["ngutaque'e", "gü", "wa"], pt: "nas reuniões", fonte: "LIV" },
    { forma: "duü̃ü̃gümaã", partes: ["duü̃ü̃", "gü", "maã"], pt: "com as pessoas", fonte: "MAN" },
    { forma: "poperagüwa", partes: ["popera", "gü", "wa"], pt: "nas publicações", fonte: "REU" },
    { forma: "yumüẽgüwa", partes: ["yumüẽ", "gü", "wa"], pt: "nas orações", fonte: "LIV" },
    { forma: "namücügümaã", partes: ["namücü", "gü", "maã"], pt: "com os amigos dele", fonte: "LIV" },
    { forma: "cupatawa", partes: ["cu", "pata", "wa"], pt: "na sua casa", fonte: "MAN", nota: "cu- = seu (de você), pata = casa" },
    { forma: "Tupanaarü", partes: ["Tupana", "arü"], pt: "de Deus", fonte: "LIV" },
    { forma: "ngẽmatchiga", partes: ["ngẽma", "tchiga"], pt: "sobre isso", fonte: "MAN" }
  ],
  // Ache o verbo: frase real -> tocar no verbo -> desmontar (quem + ação + pedacinhos). g = tradução palavra por palavra.
  verbos: [
    { tcn: "Paatchica cumaã tchideatchaü̃!", pt: "Gostaria de falar com você rapidamente!", fonte: "MAN",
      g: ["por favor", "com você", "eu quero falar"], v: 2, partes: [["tchi", "eu", "quem"], ["dea", "falar", "acao"], ["tchaü̃", "querer", "suf"]] },
    { tcn: "Nhu'ma rü duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga!", pt: "Hoje estamos falando com as pessoas sobre a Bíblia!", fonte: "MAN",
      g: ["hoje", "(tópico)", "com as pessoas", "nós falamos", "a", "de Deus", "sobre a Palavra"], v: 3, partes: [["ti", "nós", "quem"], ["dea", "falar", "acao"], ["gü", "vários", "suf"]] },
    { tcn: "Tupana tchamaã nidea norü orewa.", pt: "Deus fala comigo pela sua palavra.", fonte: "A5",
      g: ["Deus", "comigo", "ele fala", "dele", "na palavra"], v: 2, partes: [["ni", "ele", "quem"], ["dea", "falar", "acao"]] },
    { tcn: "Cuma rü nüü̃ cucua'tchaü̃ yeera i ngẽmatchiga?", pt: "Você gostaria de aprender mais sobre isso?", fonte: "MAN",
      g: ["você", "(tópico)", "(isso)", "você quer saber", "mais", "a", "sobre isso"], v: 3, partes: [["cu", "você", "quem"], ["cua'", "saber", "acao"], ["tchaü̃", "querer", "suf"]] },
    { tcn: "Nhu'ma rü televisãowa rü internetwa nüü̃ tadaugü muũtchi gutchaü̃gü.", pt: "Hoje na televisão e na internet vemos muitos problemas.", fonte: "MAN",
      g: ["hoje", "(tópico)", "na televisão", "e", "na internet", "(isso)", "nós vemos", "muitos", "problemas"], v: 6, partes: [["ta", "nós", "quem"], ["dau", "ver", "acao"], ["gü", "vários", "suf"]] }
  ],
  // Gêmeas: palavras parecidas que confundem. Todas reais (Aulas 1 e 2, Manual, livros).
  gemeas: [
    { grupo: "tcha (eu)", itens: [["tchama", "eu"], ["tchamaã", "comigo"], ["tchoü̃", "me, a mim"], ["tchorü", "meu, minha"]] },
    { grupo: "cu (você)", itens: [["cuma", "você"], ["cumaã", "com você"], ["cuca'", "para você"], ["cuü̃", "a você, te"], ["curü", "seu, sua"]] },
    { grupo: "Yeuwa", itens: [["Yeuwaarü", "de Jeová"], ["Yeuwamaã", "com Jeová"], ["Yeuwaca'", "para Jeová"], ["Yeuwatchiga", "sobre Jeová"]] },
    { grupo: "ngutaque'e (reunião)", itens: [["ngutaque'e", "reunião"], ["ngutaque'egü", "reuniões"], ["ngutaque'ewa", "na reunião"], ["ngutaque'egüwa", "nas reuniões"]] }
  ],
  // A frase-chefe: 4 pedacinhos numa frase real que se usa na porta.
  chefe: { tcn: "Nhu'ma rü duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga.", pt: "Hoje estamos falando com as pessoas sobre a Bíblia.", fonte: "MAN" },
  pedacoPt: { "gü": "vários", "wa": "em, no, na", "maã": "com", "arü": "de", "tchiga": "sobre", "ca'": "para", "pata": "casa", "cu": "seu (você)" }
};
