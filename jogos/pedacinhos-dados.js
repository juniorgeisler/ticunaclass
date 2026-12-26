// Pedacinhos: dados do jogo de sufixos.
// Regra: só formas que aparecem nos livros em Ticuna do Brasil (Seja Feliz, Histórias da Bíblia, apostilas das reuniões)
// ou no material do Junior (Manual de sobrevivência, Aulas). Nada inventado.
// fonte: LIV = livros jw · MAN = Manual de sobrevivência · A5 = Aula 5 · REU = apostilas das reuniões
// Nas frases, {xx} marca o pedacinho que o aluno encaixa.
window.PEDACINHOS = {
  ordem: ["-gü", "-wa", "-maã", "-arü", "-ca'", "-tchiga", "-tchaü̃", "-gu", "-wena", "-gagu", "-cüã'", "-rüü̃", "-ruü̃", "-ãcü", "-mare", "-icatama", "-tama", "-etcha", "-yane", "-tchi", "-ẽẽ"],
  // Grupos pelo que cada pedacinho ajuda a dizer; dentro de cada grupo, os mais usados nos livros primeiro.
  grupos: [
    { nome: "O básico", desc: "Onde, com quem, de quem, para quem, sobre o quê e vários", pecas: ["-gü", "-wa", "-maã", "-arü", "-ca'", "-tchiga"] },
    { nome: "Querer, quando e por quê", desc: "Pedir e oferecer, marcar o dia, contar o que veio depois e a causa", pecas: ["-tchaü̃", "-gu", "-wena", "-gagu"] },
    { nome: "Gente e palavras novas", desc: "De onde a pessoa é, igual a quem, quem faz e o filhote", pecas: ["-cüã'", "-rüü̃", "-ruü̃", "-ãcü"] },
    { nome: "Só, mesmo, sempre e durante", desc: "Para ser exato: só isso, ele mesmo, sem parar, por quanto tempo", pecas: ["-mare", "-icatama", "-tama", "-etcha", "-yane"] },
    { nome: "Muito e fazer ficar", desc: "Deixar a palavra mais forte e fazer alguém ficar de um jeito", pecas: ["-tchi", "-ẽẽ"] }
  ],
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
    },
    "-cüã'": {
      nome: "de onde", cor: "#0E7490", fundo: "#DDF1F6", efeito: "badge", fx: "🏡", icone: "🏡",
      sentido: "de (lugar de onde a pessoa é), morador de",
      dica: "Junte com o nome do lugar e o verbo ser: Tchamáriaanecüã' tchiĩü̃ = eu sou de Samaria. Na porta: Ngetá cüã' quiĩ? = De onde você é?",
      encaixe: [
        { base: "naane", foto: "img/b0/naane.jpg", pt0: "terra, mundo", forma: "naanecüã'", pt: "do mundo", fonte: "LIV" },
        { base: "Tchamáriaane", emoji: "🗺️", pt0: "Samaria", forma: "Tchamáriaanecüã'", pt: "samaritano (de Samaria)", fonte: "LIV" },
        { base: "Gariréaane", emoji: "🗺️", pt0: "Galileia", forma: "Gariréaanecüã'", pt: "da Galileia", fonte: "LIV" },
        { base: "Iraéane", emoji: "🗺️", pt0: "Israel", forma: "Iraéanecüã'", pt: "israelita", fonte: "LIV" },
        { base: "Betánia", emoji: "🏘️", pt0: "Betânia", forma: "Betániacüã'", pt: "de Betânia", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Ngetá {cüã'} quiĩ?", pt: "De onde você é?", onde: "Na porta", fonte: "MAN" },
        { tcn: "Tchamáriaane{cüã'} tchiĩü̃.", pt: "Eu sou samaritana.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Ngẽgumarüü̃ ga Ngetchutchu muũtchi ga norü ngúeü̃gü rü Gariréaane{cüã'} niĩgü.", pt: "Assim como Jesus, muitos apóstolos eram da Galileia.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-rüü̃": {
      nome: "igual a", cor: "#6D4C41", fundo: "#EFE7E3", efeito: "badge", fx: "🪞", icone: "🪞",
      sentido: "como, igual a, do jeito de",
      dica: "Para dizer imite, seja como: Ngetchutchurüü̃ = como Jesus. ngẽgumarüü̃ = assim também, do mesmo jeito.",
      encaixe: [
        { base: "Ngetchutchu", nome: true, pt0: "Jesus", forma: "Ngetchutchurüü̃", pt: "como Jesus", fonte: "LIV" },
        { base: "Dawí", nome: true, pt0: "Davi", forma: "Dawírüü̃", pt: "como Davi", fonte: "LIV" },
        { base: "Yeremía", nome: true, pt0: "Jeremias", forma: "Yeremíarüü̃", pt: "como Jeremias", fonte: "LIV" },
        { base: "ngẽguma", emoji: "🔁", pt0: "quando, assim", forma: "ngẽgumarüü̃", pt: "assim também, do mesmo jeito", fonte: "LIV" },
        { base: "naeü̃gü", emoji: "🐾", pt0: "animais", forma: "naeü̃gürüü̃", pt: "como os animais", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Rü Ngetchutchu{rüü̃} naü", pt: "Imite a Jesus (faça como Jesus)", onde: "Estudo", fonte: "LIV" },
        { tcn: "Rü cuma? Yeremía{rüü̃} quiĩtchaü̃?", pt: "E você? Quer ser como Jeremias?", onde: "Estudo", fonte: "LIV" },
        { tcn: "Ngẽguma{rüü̃} ta nagu curüĩnü?", pt: "Você também pensa assim?", onde: "Revisita", fonte: "LIV" }
      ]
    },
    "-ruü̃": {
      nome: "quem faz", cor: "#C2185B", fundo: "#FBE4EE", efeito: "badge", fx: "🧑‍🔧", icone: "🧑‍🔧",
      sentido: "quem faz a ação, ou a coisa que serve para ela",
      dica: "Transforma ação em gente ou coisa: dau (cuidar) vira dauruü̃ (quem cuida, guarda). we' (mostrar) vira we'ruü̃ (demonstração).",
      encaixe: [
        { base: "dau", emoji: "👀", pt0: "cuidar, vigiar", forma: "dauruü̃", pt: "quem cuida, guarda", fonte: "LIV" },
        { base: "ngü̃ẽẽ", emoji: "🤝", pt0: "ajudar", forma: "ngü̃ẽẽruü̃", pt: "ajudante", fonte: "LIV" },
        { base: "we'", emoji: "🎭", pt0: "mostrar", forma: "we'ruü̃", pt: "demonstração", fonte: "MAN" },
        { base: "taãẽẽẽ", emoji: "😄", pt0: "alegrar", forma: "taãẽẽẽruü̃", pt: "diversão", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Tüü̃ nameẽtchi perü we'{ruü̃}.", pt: "Gostamos muito da demonstração de vocês.", onde: "Na reunião", fonte: "MAN" },
        { tcn: "Abé rü carnéruarü dau{ruü̃} niĩ.", pt: "Abel cuidava de ovelhas (lit. das ovelhas o cuidador).", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Meã nüü̃ cuuneta i curü taãẽẽẽ{ruü̃}", pt: "Escolha sua diversão com cuidado", onde: "Estudo", fonte: "LIV" }
      ]
    },
    "-ãcü": {
      nome: "filhote", cor: "#E0457B", fundo: "#FDE6EE", efeito: "pequeno", icone: "🐣",
      sentido: "filhote, pequeno",
      dica: "O filhote do bicho: weri (pássaro) vira weriãcü (passarinho, filhote). Nos livros aparece também escrito -acü: Tupanaarü Carnéruacü = o Cordeiro de Deus.",
      encaixe: [
        { base: "weri", foto: "img/b0/weri.jpg", foto2: "img/b0/weriacu.jpg", pt0: "pássaro", forma: "weriãcü", pt: "passarinho, filhote de pássaro", fonte: "MAN" },
        { base: "carneru", foto: "img/b0/carneru.jpg", foto2: "img/b0/carneruacu.jpg", pt0: "ovelha", forma: "carneruãcü", pt: "cordeiro, filhote de ovelha", fonte: "MAN" }
      ],
      frases: [
        { tcn: "Tupanaarü Carnéru{acü}", pt: "O Cordeiro de Deus", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-tchaü̃": {
      nome: "querer", cor: "#3949AB", fundo: "#E6E9F8", efeito: "badge", fx: "💭", icone: "💭",
      sentido: "querer fazer (vai no fim do verbo)",
      dica: "O jeito mais fácil de pedir e oferecer: tchidea (eu falo) vira tchideatchaü̃ (eu quero falar). Serve para qualquer verbo.",
      encaixe: [
        { base: "tchidea", emoji: "🗣️", pt0: "eu falo", forma: "tchideatchaü̃", pt: "eu quero falar", fonte: "MAN" },
        { base: "tchanaã", emoji: "🎁", pt0: "eu dou", forma: "tchanaãtchaü̃", pt: "eu quero dar", fonte: "MAN" },
        { base: "tchanawe'", emoji: "📱", pt0: "eu mostro", forma: "tchanawe'tchaü̃", pt: "eu quero mostrar", fonte: "MAN" },
        { base: "cucua'", emoji: "🤔", pt0: "você sabe", forma: "cucua'tchaü̃", pt: "você quer saber", fonte: "MAN" }
      ],
      frases: [
        { tcn: "Cuü̃ tchanawe'{tchaü̃} wüi vídeo.", pt: "Eu quero mostrar um vídeo para você.", onde: "Na porta", fonte: "MAN" },
        { tcn: "Cuna tchanaã{tchaü̃} wüi popera.", pt: "Quero dar uma publicação a você.", onde: "Na porta", fonte: "MAN" },
        { tcn: "Paatchica cumaã tchidea{tchaü̃}!", pt: "Gostaria de falar com você rapidamente!", onde: "Na porta", fonte: "MAN" },
        { tcn: "Rü cuma? Yeremíarüü̃ quiĩ{tchaü̃}?", pt: "E você? Quer ser como Jeremias?", onde: "Estudo", fonte: "LIV" }
      ]
    },
    "-wena": {
      nome: "depois", cor: "#546E7A", fundo: "#E7EDF0", efeito: "badge", fx: "⏭️", icone: "⏭️",
      sentido: "depois de",
      dica: "Para contar histórias e o que vem depois: ngẽmawena (depois disso), yemawena (depois daquilo, aí).",
      encaixe: [
        { base: "ngẽma", emoji: "👆", pt0: "isso", forma: "ngẽmawena", pt: "depois disso", fonte: "LIV" },
        { base: "yema", emoji: "👉", pt0: "aquilo", forma: "yemawena", pt: "depois daquilo, aí", fonte: "LIV" },
        { base: "ngutaque'e", foto: "img/b0/ngutaque.jpg", pt0: "reunião", forma: "ngutaque'ewena", pt: "depois da reunião", fonte: "LIV" },
        { base: "yumüẽ", emoji: "🙏", pt0: "orar, oração", forma: "yumüẽwena", pt: "depois da oração", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Ngutaque'eü̃pa rü ngutaque'e{wena}", pt: "Antes e depois de uma reunião", onde: "Na reunião", fonte: "LIV" },
        { tcn: "Rü ngẽma{wena} ta'acü nangupetüü̃?", pt: "E depois, o que aconteceu?", onde: "Estudo", fonte: "LIV" },
        { tcn: "Yema{wena} ínatchibüeü̃.", pt: "Então, ele e os discípulos começaram a comer.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-gu": {
      nome: "em (tempo, crer)", cor: "#00796B", fundo: "#DFF2EF", efeito: "badge", fx: "📅", icone: "📅",
      sentido: "em: no dia, na semana; crer em, confiar em",
      dica: "Tempo: nguneü̃gu (no dia), yüügu (na semana). Crer: Yeuwagu nayaõ (confia em Jeová). Atenção: depois de tchi, ega, ngẽguma e yeguma o -gu vai no verbo e é outra coisa (regra T.E.N.Y).",
      encaixe: [
        { base: "nguneü̃", foto: "img/b0/nguneu.jpg", pt0: "dia", forma: "nguneü̃gu", pt: "no dia", fonte: "LIV" },
        { base: "yüü", emoji: "🗓️", pt0: "semana", forma: "yüügu", pt: "na semana", fonte: "A5" },
        { base: "daũ", foto: "img/b0/dau.jpg", pt0: "céu", forma: "daũgu", pt: "no céu, para o céu", fonte: "LIV" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwagu", pt: "em Jeová (confiar em)", fonte: "LIV" },
        { base: "Bíblia", foto: "img/b0/tupanaaruore.jpg", pt0: "Bíblia", forma: "Bíbliagu", pt: "na Bíblia (crer em)", fonte: "MAN" }
      ],
      frases: [
        { tcn: "To nguneü̃{gu} tchataegu tá.", pt: "Eu volto outro dia.", onde: "Despedida", fonte: "MAN" },
        { tcn: "Bíblia{gu} cuyaõ?", pt: "Você acredita na Bíblia?", onde: "Na porta", fonte: "MAN" },
        { tcn: "Naĩ yüü{gu}.", pt: "Na próxima semana.", onde: "Revisita", fonte: "A5" },
        { tcn: "Erü poraãcü Yeuwa{gu} nayaõ.", pt: "Porque ele confiava muito em Jeová.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-gagu": {
      nome: "por causa", cor: "#8A8A12", fundo: "#F3F3DA", efeito: "badge", fx: "👈", icone: "👈",
      sentido: "por causa de, por culpa de",
      dica: "ngẽmagagu = por isso. Boa para a pregação: E'na Tupanagagu...? = Será que a culpa é de Deus...?",
      encaixe: [
        { base: "ngẽma", emoji: "👆", pt0: "isso", forma: "ngẽmagagu", pt: "por isso", fonte: "LIV" },
        { base: "ãtape", foto: "img/b0/atape.jpg", pt0: "cobra", forma: "ãtapegagu", pt: "por culpa da cobra", fonte: "LIV" },
        { base: "tchau", emoji: "🙋", pt0: "eu, meu", forma: "tchaugagu", pt: "por minha culpa", fonte: "LIV" },
        { base: "Tupana", nome: true, pt0: "Deus", forma: "Tupanagagu", pt: "por causa de Deus", fonte: "LIV" }
      ],
      frases: [
        { tcn: "E'na Tupana{gagu} yiĩü̃ nangẽmaü̃ i tchieü̃gü rü oẽgü?", pt: "Será que Deus é culpado pela maldade e o sofrimento?", onde: "Na porta", fonte: "LIV" },
        { tcn: "Tchau{gagu} niĩ i ngẽma.", pt: "A culpa é minha.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Ewa rü inangãü̃ ga ãtape{gagu} na yiĩü̃.", pt: "Eva jogou a culpa na cobra.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-mare": {
      nome: "só", cor: "#689F38", fundo: "#EEF5E4", efeito: "badge", fx: "☝️", icone: "☝️",
      sentido: "só, apenas, nada mais",
      dica: "Diminui: deá (água) vira deámare (só água). Na pregação: Paatchica (paãtchimare) = rapidinho, só um pouco.",
      encaixe: [
        { base: "deá", foto: "img/b0/dea.jpg", pt0: "água", forma: "deámare", pt: "só água", fonte: "LIV" },
        { base: "tchiĩ", emoji: "🙋", pt0: "eu sou", forma: "tchiĩmare", pt: "eu sou apenas", fonte: "LIV" },
        { base: "duü̃ü̃gü", emoji: "👥", pt0: "pessoas", forma: "duü̃ü̃gümare", pt: "apenas pessoas (gente comum)", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Ngẽma pacü rü ipe{mare}.", pt: "Ela só está dormindo.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "— Pa Yeuwa, tchama rü wüi ngetü'ücü tchiĩ{mare}.", pt: "Jeová, eu sou apenas um jovem.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Toma rü perüü̃ duü̃ü̃gü{mare} tiĩgü.", pt: "Nós somos apenas homens (como vocês).", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-icatama": {
      nome: "sozinho", cor: "#5C6BC0", fundo: "#E9EBF8", efeito: "badge", fx: "1️⃣", icone: "1️⃣",
      sentido: "só, somente, sozinho (ninguém mais)",
      dica: "Mais forte que -mare: é só esse e nenhum outro. Yeuwaü̃icatama = só a Jeová.",
      encaixe: [
        { base: "Yeuwaü̃", nome: true, pt0: "a Jeová", forma: "Yeuwaü̃icatama", pt: "só a Jeová", fonte: "LIV" },
        { base: "tcha-", emoji: "🙋", pt0: "eu", forma: "tchaicatama", pt: "só eu", fonte: "LIV" },
        { base: "cu-", emoji: "👉", pt0: "você", forma: "cuicatama", pt: "você sozinho", fonte: "LIV" },
        { base: "duü̃ü̃gü", emoji: "👥", pt0: "pessoas", forma: "duü̃ü̃güicatama", pt: "só (aquelas) pessoas", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Name Yeuwaü̃{icatama} ticua'üü̃gü.", pt: "Só devemos adorar a Jeová.", onde: "Estudo", fonte: "LIV" },
        { tcn: "— Rü düca, tama cu{icatama}.", pt: "Não, você não está sozinho.", onde: "Conversa", fonte: "LIV" },
        { tcn: "Nüma rü Yeuwaü̃{icatama} nicua'üü̃.", pt: "Ele adorava só a Jeová.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-tama": {
      nome: "mesmo", cor: "#8D6E63", fundo: "#F1EBE8", efeito: "badge", fx: "🎯", icone: "🎯",
      sentido: "mesmo, próprio (aquele mesmo)",
      dica: "Aponta exatamente aquele: ngẽmatama = isso mesmo, o mesmo. tchamatama = eu mesmo.",
      encaixe: [
        { base: "ngẽma", emoji: "👆", pt0: "isso", forma: "ngẽmatama", pt: "isso mesmo, o mesmo", fonte: "LIV" },
        { base: "tchama", emoji: "🙋", pt0: "eu", forma: "tchamatama", pt: "eu mesmo", fonte: "LIV" },
        { base: "Yeuwa", nome: true, pt0: "Jeová", forma: "Yeuwatama", pt: "o próprio Jeová", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Erü ngẽma{tama} niĩ ya Yeuwa nanamuü̃.", pt: "Pois foi isso mesmo o que Jeová tinha mandado.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Rü name togümaã peü i ngẽma{tama} penawa'e na pemaã naüü̃.", pt: "Tratem os outros do mesmo jeito que vocês querem ser tratados.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-etcha": {
      nome: "sempre", cor: "#00897B", fundo: "#DDF2EF", efeito: "badge", fx: "🔁", icone: "🔁",
      sentido: "sempre, sem parar, continuamente",
      dica: "A ação que não para: napu (chove) vira napuetcha (chovia sem parar).",
      encaixe: [
        { base: "napu", emoji: "🌧️", pt0: "chove", forma: "napuetcha", pt: "chove sem parar", fonte: "LIV" },
        { base: "naugütaegü", foto: "img/b0/tupanaaruore.jpg", pt0: "eles leem", forma: "naugütaegüetcha", pt: "leem sempre", fonte: "LIV" },
        { base: "tchangema", emoji: "🧍", pt0: "eu estou", forma: "tchangemaetcha", pt: "eu estou sempre", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Rü guü̃gutáma peü̃tawa tchangema{etcha}.", pt: "Eu prometo que sempre estarei com vocês.", onde: "Estudo", fonte: "LIV" },
        { tcn: "Rü 40 ga nguneü̃ rü 40 ga tchütaü̃ napu{etcha}, yicama nangupetü.", pt: "Choveu por 40 dias e 40 noites, e depois parou.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Ta'acü ngetü'üü̃güü̃ rü paü̃güü̃ narüngü̃ẽẽ i Tupanaarü Orewa naugütaegü{etcha}?", pt: "O que ajudou esses jovens a não desistir de ler a Bíblia todo dia?", onde: "Estudo", fonte: "LIV" }
      ]
    },
    "-yane": {
      nome: "durante", cor: "#EF6C00", fundo: "#FDEBDC", efeito: "badge", fx: "⏳", icone: "⏳",
      sentido: "durante, enquanto",
      dica: "Dá o tempo que algo durou: taunecügüyane = durante anos. No verbo: naĩyane = enquanto iam.",
      encaixe: [
        { base: "taunecügü", emoji: "📆", pt0: "anos", forma: "taunecügüyane", pt: "durante anos", fonte: "LIV" },
        { base: "nguneü̃gu", foto: "img/b0/nguneu.jpg", pt0: "no dia", forma: "nguneü̃guyane", pt: "durante dias", fonte: "LIV" },
        { base: "naĩ", emoji: "🚶", pt0: "eles vão", forma: "naĩyane", pt: "enquanto iam", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Muũtchi taunecügü{yane} Iraétanüü̃ nioeẽgü.", pt: "Por muitos anos, os israelitas só se deram mal.", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Rü yeguma namagu naĩ{yane}, rü naca' nitaanetanü.", pt: "No caminho (enquanto iam), eles ficaram curados.", onde: "História da Bíblia", fonte: "LIV" }
      ]
    },
    "-tchi": {
      nome: "muito", cor: "#6A1B9A", fundo: "#F1E4F8", efeito: "badge", fx: "💪", icone: "💪",
      sentido: "muito, de verdade (deixa mais forte)",
      dica: "Vai no fim e aumenta: napora (é forte) vira naporaütchi (é muito forte). Repare que um ü entra antes do pedacinho: napora → naporaütchi, nangetchaü̃ → nangetchaü̃ü̃tchi (ama muito).",
      encaixe: [
        { base: "napora", emoji: "💪", pt0: "é forte", forma: "naporaütchi", pt: "é muito forte", fonte: "LIV" },
        { base: "nangetchaü̃", emoji: "❤️", pt0: "ama", forma: "nangetchaü̃ü̃tchi", pt: "ama muito", fonte: "LIV" },
        { base: "aicumaü̃", emoji: "✔️", pt0: "verdade, honesto", forma: "aicumaü̃tchi", pt: "verdadeiro de verdade", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Tü'cüü̃ Tchantchóü̃ naporaü{tchi}?", pt: "Por que Sansão era tão forte?", onde: "História da Bíblia", fonte: "LIV" },
        { tcn: "Yeuwa duü̃ü̃güü̃ nangetchaü̃ü̃{tchi}.", pt: "Jeová ama (muito) as pessoas.", onde: "Estudo", fonte: "LIV" },
        { tcn: "Ta'acü i puracü i aicumaü̃{tchi} õgütanüü̃gü naügüü̃?", pt: "Que obra os cristãos verdadeiros fazem?", onde: "Estudo", fonte: "LIV" }
      ]
    },
    "-ẽẽ": {
      nome: "fazer ficar", cor: "#AD1457", fundo: "#FBE3EE", efeito: "badge", fx: "👉", icone: "👉",
      sentido: "fazer alguém ficar assim, fazer acontecer",
      dica: "Pega um verbo de estado e faz alguém causar: nataãẽ (fica feliz) vira nataãẽẽẽ (deixa feliz). nacua' (sabe) vira nacua'ẽẽ (faz saber, ensina).",
      encaixe: [
        { base: "nataãẽ", emoji: "😊", pt0: "fica feliz", forma: "nataãẽẽẽ", pt: "deixa feliz, anima", fonte: "LIV" },
        { base: "nacua'", emoji: "💡", pt0: "sabe", forma: "nacua'ẽẽ", pt: "faz saber, ensina", fonte: "LIV" },
        { base: "napora", emoji: "💪", pt0: "é forte", forma: "naporaẽẽ", pt: "dá força, anima a lutar", fonte: "LIV" },
        { base: "nagutcha", emoji: "🧱", pt0: "é difícil", forma: "nagutchaẽẽ", pt: "atrapalha, estraga", fonte: "LIV" }
      ],
      frases: [
        { tcn: "Ngẽma puracü tchoü̃ nataãẽ{ẽẽ}", pt: "Estou feliz na carreira que escolhi (esse trabalho me deixa feliz).", onde: "Experiência", fonte: "LIV" },
        { tcn: "Ta'acü nawa tüü̃ nacua'{ẽẽ}?", pt: "O que podemos aprender disso?", onde: "Estudo", fonte: "LIV" },
        { tcn: "E'na ya Yeuwa rü tá ta cuü̃ napora{ẽẽ}?", pt: "Será que Jeová pode ajudar você a ser corajoso também?", onde: "Estudo", fonte: "LIV" },
        { tcn: "Rü nügümaã naname{ẽẽ}.", pt: "E ficaram de bem.", onde: "História da Bíblia", fonte: "LIV" }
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
    { grupo: "ngutaque'e (reunião)", itens: [["ngutaque'e", "reunião"], ["ngutaque'egü", "reuniões"], ["ngutaque'ewa", "na reunião"], ["ngutaque'egüwa", "nas reuniões"]] },
    { grupo: "na (ele)", itens: [["nüma", "ele"], ["namaã", "com ele"], ["naca'", "para ele"], ["nüü̃", "a ele, lhe"], ["norü", "dele, dela"], ["natchiga", "sobre isso, o assunto"]] },
    { grupo: "Yeuwa (mais)", itens: [["Yeuwa", "Jeová"], ["Yeuwaü̃", "a Jeová"], ["Yeuwagu", "em Jeová"], ["Yeuwamaã", "com Jeová"]] },
    { grupo: "Ngetchutchu (Jesus)", itens: [["Ngetchutchu", "Jesus"], ["Ngetchutchuarü", "de Jesus"], ["Ngetchutchumaã", "com Jesus"], ["Ngetchutchuca'", "para Jesus"], ["Ngetchutchurüü̃", "igual a Jesus"], ["Ngetchutchuü̃", "a Jesus"]] },
    { grupo: "ngẽma (isso)", itens: [["ngẽma", "isso"], ["ngẽmatchiga", "sobre isso"], ["ngẽmaca'", "para isso"], ["ngẽmagagu", "por causa disso"], ["ngẽmawena", "depois disso"], ["ngẽmatama", "isso mesmo"]] },
    { grupo: "duü̃ü̃gü (pessoas)", itens: [["duü̃ü̃gü", "pessoas"], ["duü̃ü̃gümaã", "com as pessoas"], ["duü̃ü̃güca'", "para as pessoas"], ["duü̃ü̃güarü", "das pessoas"], ["duü̃ü̃güü̃", "as pessoas (quem recebe)"]] },
    { grupo: "ore (palavra)", itens: [["ore", "palavra, mensagem"], ["orearü", "da palavra"], ["oretchiga", "sobre a palavra"], ["orewa", "na palavra"]] },
    { grupo: "nguneü̃ (dia)", itens: [["nguneü̃", "dia"], ["nguneü̃gu", "no dia"], ["nguneü̃gü", "dias"]] },
    { grupo: "ta'acü (o quê)", itens: [["ta'acü", "o quê"], ["ta'acütchiga", "sobre o quê"], ["ta'acüca'", "para quê"], ["ta'acümaã", "com quê"]] }
  ],
  // A frase-chefe: 4 pedacinhos numa frase real que se usa na porta.
  chefe: { tcn: "Nhu'ma rü duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga.", pt: "Hoje estamos falando com as pessoas sobre a Bíblia.", fonte: "MAN" },
  pedacoPt: { "mare": "só", "icatama": "só, sozinho", "tama": "mesmo", "etcha": "sempre", "yane": "durante", "tchaü̃": "querer", "gu": "em", "wena": "depois", "gagu": "por causa", "cüã'": "de onde", "rüü̃": "igual a", "ruü̃": "quem faz", "ãcü": "filhote", "dea": "falar", "dau": "ver", "gü": "vários", "wa": "em, no, na", "maã": "com", "arü": "de", "tchiga": "sobre", "ca'": "para", "pata": "casa", "cu": "seu (você)" }
};
