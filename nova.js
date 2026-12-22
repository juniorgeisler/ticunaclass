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
    verbo: { raiz: "nawa'e", nome: "querer", ordemCurta: "Lembre: o verbo vem antes da coisa.",
      dica: `Em Ticuna o "quem" vem <b>grudado no começo</b> do verbo. E o verbo costuma vir <b>antes</b> da coisa querida: <span lang="tca"><b>Cunawa'e</b> wüi popera?</span>`,
      formas: [
        { f: "tchanawa'e", pre: "tcha", quem: "eu", pt: "eu quero", fr: "tama" },
        { f: "cunawa'e", pre: "cu", quem: "voce", pt: "você quer", fr: "cumucu" },
        { f: "nanawa'e", pre: "na", quem: "ele", pt: "ele quer", fr: "amigo" },
        { f: "tanawa'e", pre: "ta", quem: "nos", pt: "nós queremos", fr: "rei" },
        { f: "penawa'e", pre: "pe", quem: "voces", pt: "vocês querem", fr: "voces" }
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
        { k: "sufixo", suf: "-wa", cor: "#1E6FD9", regra: "-wa = em, no, na (lugar)", exReg: "ngutaque'e reunião → ngutaque'e<b>wa</b> na reunião · naane terra → naane<b>wa</b> na terra",
          ex: [["reuniao", "ngutaque'ewa"], ["paraiso", "naanewa"], ["m_zap", "Whatsappwa"]] },
        { k: "pedacinho", suf: "-wa", palavras: ["ngutaque'e", "ĩpata", "naane"] },
        { k: "gemeas", frs: ["tama", "cumucu", "amigo", "quem", "naoquero"] }
      ] },
      { t: "Oferecer e convidar", tipo: "MONTAR E CONVERSAR", min: 7, passos: [
        { k: "intro", txt: "Antes de montar, leia as frases e toque em cada palavra. Os pedaços novos: cu + -ca' = para você (Ãmare niĩ cuca' = é um presente para você). Cuna tchau = eu convido você. torü = nosso. Ngutaque'e + -ca' = para a reunião.", btn: "Ler as frases" },
        { k: "frases", frs: ["m_popera", "m_amare", "m_convite"] },
        { k: "montar", ideia: [["voce"], ["?"], ["foto", "img/u/popera.svg"]], fr: "m_popera", tarefa: "Ofereça uma publicação à pessoa.", tiles: ["Cunawa'e", "wüi", "popera?"], extra: ["Tchanawa'e", "ĩpata"] },
        { k: "montar", ideia: [["foto", "img/u/amare.svg"], ["seta"], ["voce"]], fr: "m_amare", tarefa: "Diga que é um presente para ela.", tiles: ["Ãmare", "niĩ", "cuca'."], extra: ["popera", "tama"] },
        { k: "montar", ideia: [["eu"], ["nao"]], fr: "tama", tarefa: "Diga que você não quer.", tiles: ["Tama", "tchanawa'e!"], extra: ["cunawa'e", "ngü̃"] },
        { k: "montar", ideia: [["eu"], ["seta"], ["voce"], ["foto", "img/b0/ngutaque.jpg"]], fr: "m_convite", tarefa: "Convide a pessoa para a nossa reunião.", tiles: ["Cuna", "tchau", "i", "torü", "Ngutaque'eca'."], extra: ["ĩpata", "tchanawa'e"] },
        { k: "conversa", quem: "Morador", cena: "Na porta de uma casa, com uma publicação na mão.", obj: "oferecer a publicação e convidar para a reunião.", abre: "cumprimente a pessoa.", falas: [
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

window.NOVAS.cumprimentar = {
  n: "Cumprimentar",
  fr: {
    greet: { tcn: "Numae, Pa María!", pt: "Bom dia, Maria! (Oi, Maria!)", s: "lfb:69", foto: "img/b0/numae.jpg" },
    eusou: { tcn: "Tchama rü Yútche tchiĩ.", pt: "Eu sou José!", s: "lfb:15" },
    soueu: { tcn: "Tchama tchiĩ.", pt: "Sou eu.", s: "lfb:88" },
    quem_voce: { tcn: "Teé quiĩ, Pa Cori?", pt: "Quem é o senhor?", s: "lfb:96" },
    quem_ele: { tcn: "Teé niĩ ya Yeuwa?", pt: "Quem é Jeová?", s: "lfb:1" },
    nos: { tcn: "Toma rü perüü̃ duü̃ü̃gümare tiĩgü.", pt: "Nós somos apenas homens.", s: "lfb:98" },
    amigos: { tcn: "Pema rü tchamücügü piĩgü.", pt: "Vocês são meus amigos.", s: "lfb:87", foto: "img/b0/amucu.jpg" },
    familia: { tcn: "Adáü̃ rü Ewa niĩ ga nüíraü̃ü̃ ga natanüü̃.", pt: "Adão e Eva foram a primeira família.", s: "lfb:2", foto: "img/b0/natanuu.jpg" },
    anjos: { tcn: "Yema yatügü rü ãĩyugü niĩgü.", pt: "Aqueles homens eram anjos!", s: "lfb:9", foto: "img/b0/yatu.jpg" },
    m_quem: { tcn: "Teé quiĩ?", pt: "Quem é você?", fonte: "LIV" },
    m_oi: { tcn: "Numangüe!", pt: "Oi, pessoal! (para várias pessoas)", fonte: "LIV", foto: "img/b0/numangue.jpg" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "iĩ", nome: "ser", ordemCurta: "Lembre: o verbo ser vem no fim da frase.",
    dica: `O verbo <b>ser</b> vem no <b>fim</b> da frase: <span lang="tca">Tchama rü Yútche <b>tchiĩ</b></span> = eu, José, sou. Quem fala costuma vir antes, com <b>rü</b>: <span lang="tca">Tchama</span> eu · <span lang="tca">Cuma</span> você · <span lang="tca">Nüma</span> ele · <span lang="tca">Toma</span> nós · <span lang="tca">Pema</span> vocês.`,
    formas: [
      { f: "tchiĩ", pre: "tch", quem: "eu", pt: "eu sou", fr: "eusou" },
      { f: "quiĩ", pre: "qu", quem: "voce", pt: "você é", fr: "quem_voce" },
      { f: "niĩ", pre: "n", quem: "ele", pt: "ele é", fr: "quem_ele" },
      { f: "tiĩgü", pre: "t", quem: "nos", pt: "nós somos", fr: "nos" },
      { f: "piĩgü", pre: "p", quem: "voces", pt: "vocês são", fr: "amigos" }
    ] },
  licoes: [
    { t: "Oi! As primeiras palavras", tipo: "OUVIR E PALAVRAS", min: 5, passos: [
      { k: "intro", txt: "Primeiro só ouvir. Ouça a frase olhando o desenho. Não precisa entender tudo." },
      { k: "ouvir", fr: "greet" },
      { k: "palavras", ws: ["Numaẽ", "Numangüe", "ngü̃", "tama", "moẽtchi", "Wenaguarü"] },
      { k: "qualimg", n: 5, ws: ["Numaẽ", "Numangüe", "ngü̃", "tama", "moẽtchi", "Wenaguarü"] }
    ] },
    { t: "Pessoas e lugares", tipo: "OUVIR E PALAVRAS", min: 6, passos: [
      { k: "ouvir", fr: "familia" },
      { k: "ouvir", fr: "amigos" },
      { k: "palavras", ws: ["amücü", "natanüü̃", "yatü", "nge", "buü̃", "ĩpata", "ngutaque'e"] },
      { k: "qualimg", n: 6, ws: ["amücü", "natanüü̃", "yatü", "nge", "buü̃", "ĩpata", "ngutaque'e", "Numaẽ", "moẽtchi"] },
      { k: "ouvirimg", frs: ["greet", "amigos", "familia", "anjos"] }
    ] },
    { t: "O verbo ser: eu sou, você é…", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "eusou" },
      { k: "achar", fr: "quem_voce" },
      { k: "achar", fr: "quem_ele" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "amigos" },
      { k: "padrao" },
      { k: "quem", n: 5 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -gü e palavras parecidas", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-gü", cor: "#1F9D6B", regra: "-gü = mais de um", exReg: "yatü homem → yatü<b>gü</b> homens · amücü amigo → tchamücü<b>gü</b> meus amigos · tiĩ → tiĩ<b>gü</b> (nós somos)",
        ex: [["amigos", "tchamücügü"], ["anjos", "yatügü"], ["nos", "tiĩgü"]] },
      { k: "pedacinho", suf: "-gü", palavras: ["yatü", "ngutaque'e"] },
      { k: "gemeas", frs: ["eusou", "soueu", "quem_voce", "quem_ele"] }
    ] },
    { t: "Cumprimentar e se apresentar", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["eu"], ["seta"], ["voces"]], fr: "m_oi", tarefa: "Cumprimente um grupo de pessoas.", tiles: ["Numangüe!"], extra: ["Numaẽ!", "Wenaguarü!"], dica: "Para várias pessoas o oi é outro." },
      { k: "montar", ideia: [["?"], ["voce"]], fr: "m_quem", tarefa: "Pergunte quem a pessoa é.", tiles: ["Teé", "quiĩ?"], extra: ["niĩ", "tchiĩ"] },
      { k: "montar", ideia: [["eu"], ["txt", "= José"]], fr: "eusou", tarefa: "Diga que você é o José.", tiles: ["Tchama", "rü", "Yútche", "tchiĩ."], extra: ["quiĩ", "Pema"] },
      { k: "montar", ideia: [["voces"], ["txt", "="], ["foto", "img/b0/amucu.jpg"]], fr: "amigos", tarefa: "Diga a eles que são seus amigos.", tiles: ["Pema", "rü", "tchamücügü", "piĩgü."], extra: ["tchiĩ", "amücü"] },
      { k: "conversa", quem: "Amigo", cena: "Chegando num grupo de amigos.", obj: "cumprimentar e se apresentar.", abre: "cumprimente o grupo.", falas: [
        ["P", "Numangüe!", "Oi, pessoal!"],
        ["M", "Numaẽ!", "Oi!"],
        ["M", "Teé quiĩ?", "Quem é você?"],
        ["P", "Tchama rü Yútche tchiĩ.", "Eu sou José."],
        ["P", "Pema rü tchamücügü piĩgü.", "Vocês são meus amigos."],
        ["M", "Moẽtchi!", "Obrigado!"],
        ["P", "Wenaguarü!", "Até a próxima!"],
        ["M", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["m_quem", "eusou", "amigos"] }
    ] }
  ]
};

window.NOVAS.conversa = {
  n: "Puxar conversa",
  fr: {
    memare: { tcn: "Mémaré?", pt: "Tudo bem? (ao pé da letra: só coisa boa?)", fonte: "pdf" },
    guumeu: { tcn: "Guü̃ meü̃?", pt: "Tudo bem?", fonte: "pdf", foto: "img/b0/meu.jpg" },
    meucupe: { tcn: "Meü̃ cupé?", pt: "Dormiu bem?", fonte: "pdf", foto: "img/b0/tchutacu.jpg" },
    cudue: { tcn: "Marü cudue?", pt: "Já comeu? (de manhã)", fonte: "pdf", foto: "img/b0/pamama.jpg" },
    ngeta: { tcn: "Ngetá cuũ?", pt: "Onde você está indo?", fonte: "pdf" },
    ianewa: { tcn: "Ĩanewa cuũ?", pt: "Está indo para a cidade?", fonte: "pdf" },
    chover: { tcn: "Naputchaü̃!", pt: "Está querendo chover!", fonte: "pdf", foto: "img/b0/napuu.jpg" },
    chegou: { tcn: "Pucü inangu!", pt: "A chuva chegou!", fonte: "pdf", foto: "img/b0/napuu.jpg" },
    vento: { tcn: "Ngetchutchu rü ta namaã nacuá ga buanecü rü pucü.", pt: "Jesus também mandava no vento e na chuva.", s: "lfb:84", foto: "img/b0/buanecu.jpg" },
    agua: { tcn: "Pa Cori, tchona naã i ngẽma deá.", pt: "Senhor, me dê dessa água.", s: "lfb:77", foto: "img/b0/dea.jpg" },
    cobra: { tcn: "Ãtape rü taucürüwama namaã nidea.", pt: "(Mas) cobra não fala com ninguém!", s: "lfb:3", foto: "img/b0/atape.jpg" },
    eufalo: { tcn: "Tama nüü̃ tchacua' na duü̃ü̃gümaã tchidea, nhanagürü.", pt: "Não sei como falar com o povo, ele disse.", s: "lfb:57" },
    rei: { tcn: "Rü nüma ga ãẽ'gacü rü namaã nidea.", pt: "E o rei conversou com eles.", s: "lfb:59" },
    nos: { tcn: "Ngẽguma tayumüẽgügu rü Yeuwamaã tideagü.", pt: "Quando oramos, nós falamos com Jeová.", s: "lff:8" },
    eles: { tcn: "Yudéugü tama Tchamáriaanecüã'gümaã nideagü.", pt: "Os judeus não falam com os samaritanos.", s: "lfb:77" },
    m_quidea: { tcn: "Namaã quidea na nuã tchaũü̃.", pt: "Fala com ele que eu vim aqui.", fonte: "MAN" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "dea", nome: "falar", ordemCurta: "Lembre: com quem (-maã) vem antes do verbo.",
    dica: `Os começos são os mesmos do verbo ser: <b>tchi</b> eu · <b>qui</b> você · <b>ni</b> ele · <b>ti</b> nós. E <b>com quem</b> se fala vem <b>antes</b> do verbo, com o pedacinho -maã: <span lang="tca">Yeuwa<b>maã</b> tideagü</span> = com Jeová nós falamos.`,
    formas: [
      { f: "tchidea", pre: "tchi", quem: "eu", pt: "eu falo", fr: "eufalo" },
      { f: "quidea", pre: "qui", quem: "voce", pt: "você fala", fr: "m_quidea" },
      { f: "nidea", pre: "ni", quem: "ele", pt: "ele fala", fr: "rei" },
      { f: "tideagü", pre: "ti", quem: "nos", pt: "nós falamos", fr: "nos" }
    ] },
  licoes: [
    { t: "Como vai? Dia e noite", tipo: "FRASES E PALAVRAS", min: 6, passos: [
      { k: "intro", txt: "Depois do oi, uma pergunta curta puxa a conversa. Leia em voz alta e toque nas palavras para ver o que querem dizer." },
      { k: "frases", frs: ["memare", "guumeu", "meucupe", "cudue"] },
      { k: "palavras", ws: ["meü̃", "nguneü̃", "pa'mama", "yauanecü", "tchütacü", "nhu'ma"] },
      { k: "qualimg", n: 5, ws: ["meü̃", "nguneü̃", "pa'mama", "yauanecü", "tchütacü", "nhu'ma", "Numaẽ", "amücü"] }
    ] },
    { t: "O tempo e a natureza", tipo: "OUVIR E PALAVRAS", min: 6, passos: [
      { k: "ouvir", fr: "vento" },
      { k: "ouvir", fr: "agua" },
      { k: "palavras", ws: ["üacü", "pucü", "buanecü", "deá", "natü", "ãtape"] },
      { k: "frases", frs: ["chover", "chegou", "ngeta", "ianewa"] },
      { k: "qualimg", n: 6, ws: ["üacü", "pucü", "buanecü", "deá", "natü", "ãtape", "tchütacü", "ĩpata"] },
      { k: "ouvirimg", frs: ["vento", "agua", "cobra"] }
    ] },
    { t: "O verbo falar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "rei" },
      { k: "achar", fr: "cobra" },
      { k: "achar", fr: "eufalo" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "eles" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
      ,{ k: "trecho", v: "jesus", i: 0, cena: "Uma irmã puxa conversa na rua." }
    ] },
    { t: "Pedacinho -maã e palavras parecidas", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-maã", cor: "#E2701A", regra: "-maã = com (com alguém, ou usando algo)", exReg: "na → na<b>maã</b> nidea: fala com ele · Yeuwa → Yeuwa<b>maã</b> tideagü: falamos com Jeová · duü̃ü̃gü → duü̃ü̃gü<b>maã</b> tchidea: falo com o povo",
        ex: [["rei", "namaã"], ["nos", "Yeuwamaã"], ["eufalo", "duü̃ü̃gümaã"]] },
      { k: "pedacinho", suf: "-maã", palavras: ["Yeuwa", "duü̃ü̃gü"] },
      { k: "gemeas", frs: ["rei", "eufalo", "cobra"] }
    ] },
    { t: "Puxar conversa", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["foto", "img/b0/meu.jpg"]], fr: "guumeu", tarefa: "Pergunte se está tudo bem.", tiles: ["Guü̃", "meü̃?"], extra: ["tama", "Ngetá"] },
      { k: "montar", ideia: [["?"], ["voce"], ["seta"]], fr: "ngeta", tarefa: "Pergunte aonde a pessoa está indo.", tiles: ["Ngetá", "cuũ?"], extra: ["Guü̃", "meü̃?"] },
      { k: "montar", ideia: [["foto", "img/b0/napuu.jpg"], ["txt", "!"]], fr: "chegou", tarefa: "Avise que a chuva chegou.", tiles: ["Pucü", "inangu!"], extra: ["deá", "Naputchaü̃!"] },
      { k: "montar", ideia: [["ele"], ["seta"], ["foto", "img/b0/natanuu.jpg"]], fr: "rei", tarefa: "Conte que o rei conversou com eles.", tiles: ["Rü", "nüma", "ga", "ãẽ'gacü", "rü", "namaã", "nidea."], extra: ["tchidea", "Yeuwamaã"], dica: "Com quem (namaã) vem antes do verbo." },
      { k: "conversa", quem: "Vizinho", cena: "Encontrando um vizinho no caminho.", obj: "puxar uma conversa curta.", abre: "cumprimente o vizinho.", falas: [
        ["P", "Numaẽ!", "Oi!"],
        ["M", "Numaẽ.", "Oi."],
        ["P", "Guü̃ meü̃?", "Tudo bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Ĩanewa cuũ?", "Está indo para a cidade?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Naputchaü̃!", "Está querendo chover!"],
        ["M", "Ngü̃. Wenaguarü!", "É. Até a próxima!"],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["guumeu", "ngeta", "chover"] }
    ] }
  ]
};

window.NOVAS.conhecer = {
  n: "Conhecer a pessoa",
  fr: {
    nome: { tcn: "Ta'acü niĩ i cuéga?", pt: "Qual é o seu nome?", fonte: "A5" },
    meunome: { tcn: "Tchauega rü João.", pt: "Meu nome é João.", fonte: "A5" },
    prazer: { tcn: "Nameẽtchi cuü̃ tchacuá'!", pt: "Prazer em conhecer você!", fonte: "MAN" },
    deonde: { tcn: "Ngetá cüã' quiĩ?", pt: "De onde você é?", fonte: "MAN" },
    cordeirinho: { tcn: "Cordeirinhocüã'.", pt: "Sou de Cordeirinho.", fonte: "A5" },
    mora: { tcn: "Ngetá cupé?", pt: "Onde você mora? (onde você dorme?)", fonte: "MAN" },
    familia: { tcn: "Nhunhaü̃ cutanüü̃?", pt: "Como está sua família?", fonte: "MAN", foto: "img/b0/natanuu.jpg" },
    filhas: { tcn: "Nhure cuacügü cuü̃ nangẽma?", pt: "Quantas filhas você tem?", fonte: "MAN" },
    filhos: { tcn: "Nhure cunegü cuü̃ nangẽma?", pt: "Quantos filhos você tem?", fonte: "MAN", foto: "img/b0/buu.jpg" },
    anos: { tcn: "Nhure taunecügü cuü̃ nangẽma?", pt: "Quantos anos você tem?", fonte: "MAN" },
    naosei: { tcn: "Tama nüü̃ tchacua'.", pt: "Eu não sei.", fonte: "A5" },
    pedro: { tcn: "Tchama rü tama nüü̃ tchacua' ya yimá.", pt: "Eu nem conheço esse homem! (Pedro falando de Jesus)", s: "lfb:89" },
    sabia: { tcn: "Marü nüü̃ cucua'?", pt: "Você sabe? (já sabe?)", s: "lfb:69" },
    nome1: { tcn: "Marü nüü̃ cucua' i nüíraü̃ yatüéga?", pt: "Você sabe o nome do primeiro homem?", s: "lfb:1" },
    nos: { tcn: "Nhuãcü nüü̃ tacua'gü na Ngetchutchu rü Metchía nĩĩ?", pt: "Como sabemos que Jesus é o Messias?", s: "lff:15" },
    eles: { tcn: "Notürü tama nüü̃ nacua'gü ga ta'acütchiga yiĩü̃.", pt: "Mas eles não sabiam o que aquilo queria dizer.", s: "lfb:62" },
    samaritana: { tcn: "Tchamáriaanecüã' tchiĩü̃.", pt: "Eu sou samaritana (de Samaria).", s: "lfb:77" },
    canaa: { tcn: "Tama niĩ! Toma rü Canaáü̃anecüã'gü tiĩgü.", pt: "Não! Nós somos de Canaã.", s: "lfb:15" },
    ninive: { tcn: "Nínibecüã'gü rü poraãcü tchieü̃ naügüü̃.", pt: "O povo de Nínive fazia muita maldade.", s: "lfb:54" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "cua'", nome: "saber, conhecer", ordemCurta: "Lembre: nüü̃ (o que se sabe) e tama (não) vêm antes do verbo.",
    dica: `Saber e conhecer são o mesmo verbo: <b>cua'</b>. Os começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele · <b>ta</b> nós (e -gü no fim quando são vários). Antes do verbo vem <b>o que</b> se sabe: <span lang="tca"><b>nüü̃</b> tchacua'</span> = eu sei (isso). Para gente, troque: <span lang="tca"><b>cuü̃</b> tchacuá'</span> = conheço você.`,
    formas: [
      { f: "tchacua'", pre: "tcha", quem: "eu", pt: "eu sei, eu conheço", fr: "pedro" },
      { f: "cucua'", pre: "cu", quem: "voce", pt: "você sabe", fr: "sabia" },
      { f: "tacua'gü", pre: "ta", quem: "nos", pt: "nós sabemos", fr: "nos" },
      { f: "nacua'gü", pre: "na", quem: "eles", pt: "eles sabem", fr: "eles" }
    ] },
  licoes: [
    { t: "Nome e de onde", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Para conhecer alguém: o nome, de onde a pessoa é e onde mora. Leia em voz alta e toque nas palavras para ver o que querem dizer." },
      { k: "frases", frs: ["nome", "meunome", "prazer"] },
      { k: "frases", frs: ["deonde", "cordeirinho", "mora"] },
      { k: "ouvir", fr: "samaritana" },
      { k: "qualimg", n: 4, ws: ["yatü", "nge", "buü̃", "amücü", "natanüü̃", "ĩpata"] }
    ] },
    { t: "Família e números", tipo: "PALAVRAS E FRASES", min: 6, passos: [
      { k: "palavras", ws: ["wüi", "tare", "tamaepü", "agümücü", "wüimepü"] },
      { k: "frases", frs: ["familia", "filhos", "filhas", "anos"] },
      { k: "qualimg", n: 6, ws: ["wüi", "tare", "tamaepü", "agümücü", "wüimepü", "natanüü̃", "buü̃"] }
    ] },
    { t: "O verbo saber, conhecer", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "sabia" },
      { k: "achar", fr: "pedro" },
      { k: "achar", fr: "nome1" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "eles" },
      { k: "padrao" },
      { k: "frases", frs: ["naosei", "prazer"] },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
      ,{ k: "trecho", v: "biblia1", i: 2, audio: 1, cena: "Uma moradora fala da Bíblia." }
    ] },
    { t: "Pedacinho -cüã' e palavras parecidas", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-cüã'", cor: "#0E7490", regra: "-cüã' = de lá, quem é de um lugar", exReg: "Tchamáriaane → Tchamáriaane<b>cüã'</b>: de Samaria · Canaá → Canaáü̃ane<b>cüã'</b>gü: os de Canaã · Ngetá <b>cüã'</b> quiĩ? = De onde você é?",
        ex: [["samaritana", "Tchamáriaanecüã'"], ["canaa", "Canaáü̃anecüã'gü"], ["ninive", "Nínibecüã'gü"]] },
      { k: "pedacinho", suf: "-cüã'", palavras: ["naane", "Tchamáriaane", "Iraéane"] },
      { k: "gemeas", frs: ["pedro", "sabia", "nos"] }
    ] },
    { t: "Conhecer a pessoa", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["foto", "img/b0/naane.jpg"]], fr: "deonde", tarefa: "Pergunte de onde a pessoa é.", tiles: ["Ngetá", "cüã'", "quiĩ?"], extra: ["cuũ?", "Ta'acü"] },
      { k: "montar", ideia: [["eu"], ["nao"], ["txt", "?"]], fr: "naosei", tarefa: "Diga que você não sabe.", tiles: ["Tama", "nüü̃", "tchacua'."], extra: ["cucua'", "quiĩ?"] },
      { k: "montar", ideia: [["voce"], ["?"]], fr: "sabia", tarefa: "Pergunte se a pessoa já sabe.", tiles: ["Marü", "nüü̃", "cucua'?"], extra: ["tchacua'", "Tama"] },
      { k: "montar", ideia: [["eu"], ["seta"], ["txt", "Samaria"]], fr: "samaritana", tarefa: "Diga que você é de Samaria.", tiles: ["Tchamáriaanecüã'", "tchiĩü̃."], extra: ["quiĩ?", "Ngetá"], dica: "De onde a pessoa é vem primeiro, com -cüã'. O verbo ser fica no fim." },
      { k: "conversa", quem: "Morador", cena: "Conhecendo uma pessoa nova na porta.", obj: "saber o nome e de onde a pessoa é.", abre: "cumprimente a pessoa.", falas: [
        ["P", "Numaẽ! Guü̃ meü̃?", "Oi! Tudo bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Ta'acü niĩ i cuéga?", "Qual é o seu nome?"],
        ["M", "Tchauega rü João.", "Meu nome é João."],
        ["P", "Nameẽtchi cuü̃ tchacuá'!", "Prazer em conhecer você!"],
        ["P", "Ngetá cüã' quiĩ?", "De onde você é?"],
        ["M", "Cordeirinhocüã'.", "Sou de Cordeirinho."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["nome", "deonde", "naosei"] }
    ] }
  ]
};

window.NOVAS.biblia = {
  n: "Falar da Bíblia",
  fr: {
    m_jesus: { tcn: "Teé niĩ ya Ngetchutchu?", pt: "Quem é Jesus?", fonte: "A5" },
    m_oque: { tcn: "Ta'acü niĩ yumüẽ?", pt: "O que é a oração?", fonte: "A4" },
    m_acha: { tcn: "Ta'acü nagu curüĩnü?", pt: "O que você acha?", fonte: "A5" },
    m_sera: { tcn: "E'na ngẽma aicuma niĩ?", pt: "Será que isso é verdade?", fonte: "A5" },
    m_hoje: { tcn: "Nhu'ma rü duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga!", pt: "Hoje estamos falando com as pessoas sobre a Palavra de Deus!", fonte: "A5" },
    m_como: { tcn: "Ta'acü nagu curüĩnü, nhuãcü Tupana tamaã nidea?", pt: "O que você acha, como Deus fala com a gente?", fonte: "A5" },
    m_diz: { tcn: "Ta'acü Tupanaarü Ore nüü̃ niu ngẽmatchiga?", pt: "O que a Bíblia diz sobre isso?", fonte: "A5" },
    m_resp: { tcn: "Tupana tchamaã nidea norü orewa.", pt: "Deus fala comigo pela palavra dele.", fonte: "A5" },
    m_acredita: { tcn: "Bíbliagu cuyaõ?", pt: "Você acredita na Bíblia?", fonte: "A5" },
    vamosver: { tcn: "Ngĩã nüü̃ tadaugü!", pt: "Vamos ver!", s: "lfb:1", foto: "img/b0/tupanaaruore.jpg" },
    porque: { tcn: "Tü'cüü̃? Ngĩã nüü̃ tadaugü.", pt: "Por quê? Vamos descobrir.", s: "lfb:2" },
    ensina: { tcn: "Nüü̃ tadau i ta'acü i Tupanaarü Ore tüü̃ nangu'ẽẽ.", pt: "Vamos ver o que a Bíblia ensina.", s: "lff:14", foto: "img/b0/tupanaaruore.jpg" },
    viva: { tcn: "Erü Tupanaarü Ore rü namaü̃ rü naporaü̃tchi.", pt: "A palavra de Deus é viva e tem poder.", s: "lff:12" },
    tesouro: { tcn: "Rü Tupanaarü Ore i meü̃gü uiruruü̃ iĩü̃.", pt: "As verdades da Bíblia são como um tesouro.", s: "lff:12" },
    eu: { tcn: "Tchama tá namaã nüü̃ tchiu i ngẽma nanegü, nhanagürü.", pt: "Eu vou contar a ele o sonho, ele disse.", s: "lfb:60" },
    voce: { tcn: "Ta'acü nüü̃ quiu i ngẽmatchiga?", pt: "O que você diria sobre isso?", s: "lff:9" },
    ele: { tcn: "Ta'acü Yeuwa Eríamaã nüü̃ niu?", pt: "O que Jeová disse para Elias?", s: "lfb:47" },
    nos: { tcn: "Tü'cüü̃ togümaã nüü̃ tiugü i meü̃ i oretchiga?", pt: "Por que contamos a outros as boas notícias?", s: "lff:22" },
    eles: { tcn: "Nümagü nüü̃ niugü i aicuma i Tupanaarü Oretchiga", pt: "Eles contam a verdade da Bíblia.", s: "lff:18" },
    fogo: { tcn: "— Rü Yeuwaarü ore rü wüi üürüü̃ niĩ i tchawa ngẽmaü̃.", pt: "A mensagem de Jeová é como um fogo dentro de mim.", s: "lfb:57" },
    pregar: { tcn: "Yeremía nideaama Yeuwaarü oretchiga.", pt: "Jeremias continuou falando a mensagem de Jeová.", s: "lfb:57" },
    oracoes: { tcn: "Ta'acütchiga quiu i curü yumüẽgüwa?", pt: "Sobre que coisas você fala nas suas orações?", s: "lfb:82" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "iu", nome: "dizer, contar", ordemCurta: "Lembre: a palavra de pergunta vem primeiro, e nüü̃ vem antes do verbo.",
    dica: `Os começos são os do verbo ser: <b>tch</b> eu · <b>qu</b> você · <b>n</b> ele · <b>t</b> nós, e -gü quando são vários. Antes do verbo vem <b>nüü̃</b> (o que se conta): <span lang="tca">Ta'acü nüü̃ <b>quiu</b>?</span> = O que você diz? <span lang="tca">Tupanaarü Ore nüü̃ <b>niu</b></span> = a Bíblia diz.`,
    formas: [
      { f: "tchiu", pre: "tch", quem: "eu", pt: "eu digo, eu conto", fr: "eu" },
      { f: "quiu", pre: "qu", quem: "voce", pt: "você diz", fr: "voce" },
      { f: "niu", pre: "n", quem: "ele", pt: "ele diz", fr: "ele" },
      { f: "tiugü", pre: "t", quem: "nos", pt: "nós contamos", fr: "nos" },
      { f: "niugü", pre: "n", quem: "eles", pt: "eles contam", fr: "eles" }
    ] },
  licoes: [
    { t: "Perguntas sobre a Bíblia", tipo: "FRASES E OUVIR", min: 7, passos: [
      { k: "intro", txt: "A pergunta começa com a palavra de pergunta: Teé (quem), Ta'acü (o quê), Nhuãcü (como), Tü'cüü̃ (por quê). Depois de perguntar, abra a Bíblia: Ngĩã nüü̃ tadaugü! (Vamos ver!)" },
      { k: "frases", frs: ["m_jesus", "m_oque", "m_acha", "m_sera"] },
      { k: "ouvir", fr: "vamosver" },
      { k: "ouvir", fr: "porque" },
      { k: "ouvir", fr: "ensina" },
      { k: "frases", frs: ["m_hoje", "m_como", "m_acredita"] },
      { k: "ouvirimg", frs: ["vamosver", "ensina"] }
      ,{ k: "trecho", v: "jesus", i: 1, cena: "Na porta, falando de Jesus." }
    ] },
    { t: "O verbo dizer, contar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "voce" },
      { k: "achar", fr: "eu" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "eles" },
      { k: "padrao" },
      { k: "frases", frs: ["m_diz", "m_resp"] },
      { k: "quem", n: 5 },
      { k: "forma", n: 5 }
    ] },
    { t: "Pedacinho -arü: de quem é", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-arü", cor: "#8A4FD8", regra: "-arü = de (o dono vem primeiro)", exReg: "Tupana → Tupana<b>arü</b> Ore: a palavra de Deus · Yeuwa → Yeuwa<b>arü</b> ore: a mensagem de Jeová. Em português o dono vem no fim; em Ticuna, no começo.",
        ex: [["viva", "Tupanaarü"], ["fogo", "Yeuwaarü"], ["tesouro", "Tupanaarü"]] },
      { k: "pedacinho", suf: "-arü", palavras: ["Tupana", "Yeuwa", "naane"] },
      { k: "ouvir", fr: "viva" },
      { k: "gemeas", frs: ["ele", "voce", "nos"] }
      ,{ k: "trecho", v: "oracao", i: 2, audio: 1, cena: "Conversa sobre a oração." }
    ] },
    { t: "Pedacinho -tchiga: sobre o quê", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-tchiga", cor: "#B7860B", regra: "-tchiga = sobre (o assunto da conversa)", exReg: "ngẽma → ngẽma<b>tchiga</b>: sobre isso · ore → ore<b>tchiga</b>: sobre a mensagem · ta'acü → Ta'acü<b>tchiga</b>?: sobre o quê?",
        ex: [["voce", "ngẽmatchiga"], ["pregar", "oretchiga"], ["oracoes", "Ta'acütchiga"]] },
      { k: "pedacinho", suf: "-tchiga", palavras: ["ngẽma", "Yeuwa", "ta'acü"] },
      { k: "ouvir", fr: "eles" },
      { k: "ouvirimg", frs: ["vamosver", "ensina", "viva"] }
    ] },
    { t: "Falar da Bíblia", tipo: "MONTAR E CONVERSAR", min: 7, passos: [
      { k: "montar", ideia: [["?"], ["txt", "Jesus"]], fr: "m_jesus", tarefa: "Pergunte quem é Jesus.", tiles: ["Teé", "niĩ", "ya", "Ngetchutchu?"], extra: ["Ta'acü", "quiu"] },
      { k: "montar", ideia: [["?"], ["voce"]], fr: "m_acha", tarefa: "Pergunte o que a pessoa acha.", tiles: ["Ta'acü", "nagu", "curüĩnü?"], extra: ["niĩ", "tadaugü"] },
      { k: "montar", ideia: [["?"], ["foto", "img/b0/tupanaaruore.jpg"], ["seta"]], fr: "m_diz", tarefa: "Pergunte o que a Bíblia diz sobre isso.", tiles: ["Ta'acü", "Tupanaarü", "Ore", "nüü̃", "niu", "ngẽmatchiga?"], extra: ["quiu", "Yeuwaarü"], dica: "Pergunta primeiro (Ta'acü), depois quem diz (Tupanaarü Ore), nüü̃ e o verbo; o assunto com -tchiga no fim." },
      { k: "montar", ideia: [["nos"], ["foto", "img/b0/tupanaaruore.jpg"]], fr: "vamosver", tarefa: "Convide a pessoa: vamos ver na Bíblia!", tiles: ["Ngĩã", "nüü̃", "tadaugü!"], extra: ["niu", "Teé"] },
      { k: "conversa", quem: "Morador", cena: "Na porta, com a Bíblia na mão.", obj: "fazer uma pergunta e mostrar a resposta na Bíblia.", abre: "cumprimente a pessoa.", falas: [
        ["P", "Numaẽ! Guü̃ meü̃?", "Oi! Tudo bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Nhu'ma rü duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga!", "Hoje estamos falando com as pessoas sobre a Palavra de Deus!"],
        ["P", "Ta'acü nagu curüĩnü, nhuãcü Tupana tamaã nidea?", "O que você acha, como Deus fala com a gente?"],
        ["M", "Tama nüü̃ tchacua'.", "Eu não sei."],
        ["P", "Ta'acü Tupanaarü Ore nüü̃ niu ngẽmatchiga?", "O que a Bíblia diz sobre isso?"],
        ["P", "Ngĩã nüü̃ tadaugü!", "Vamos ver!"],
        ["M", "Tupana tchamaã nidea norü orewa.", "Deus fala comigo pela palavra dele."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["m_jesus", "m_diz", "vamosver"] }
    ] }
  ]
};

window.NOVAS.despedir = {
  n: "Despedir e voltar",
  fr: {
    m_obrigado: { tcn: "Moẽ i curü dea.", pt: "Obrigado pela conversa.", fonte: "A5" },
    m_gostei: { tcn: "Tchoü̃ nameü̃ cumaã tchidea!", pt: "Gostei de conversar com você!", fonte: "A5" },
    m_volto: { tcn: "To nguneü̃gu tchataegu tá.", pt: "Eu volto outro dia.", fonte: "MAN", foto: "img/b0/nguneu.jpg" },
    m_qualdia: { tcn: "Cuca' rü ngeü̃rüüü̃ nguneü̃gu nameü̃?", pt: "Para você, qual dia é bom?", fonte: "A5" },
    m_quando: { tcn: "Nhugu tá cutaegu i cupatawa?", pt: "Quando você volta para sua casa?", fonte: "MAN" },
    m_ele: { tcn: "Nhugu tá nataegu?", pt: "Quando ele volta?", fonte: "MAN" },
    m_mais: { tcn: "To nguneü̃gu tchataegu tá rü yeera ngẽmatchiga cumaã tchidea!", pt: "Outro dia eu volto e falo mais sobre isso com você!", fonte: "MAN" },
    m_tchau: { tcn: "Cunamaã!", pt: "Tchau! (para uma pessoa; para várias: Penamaã!)", fonte: "A5" },
    casa: { tcn: "Rü tá tchapataca' tchataegu.", pt: "Vou voltar para casa.", s: "lfb:28", foto: "img/b0/ipata.jpg" },
    esau: { tcn: "Yemawena Etchaú rü napataca' nataegu.", pt: "Depois disso, Esaú voltou para a casa dele.", s: "lfb:13", foto: "img/b0/ipata.jpg" },
    joao: { tcn: "Ngẽguma nataegugu Juã́ũtawa naũ.", pt: "Quando voltou, foi falar com João.", s: "lfb:74" },
    depois: { tcn: "Rü ngẽmawena ta'acü nangupetüü̃?", pt: "E depois, o que aconteceu?", s: "lfb:1" },
    depois2: { tcn: "Ta'acü nawena nangupetüü̃?", pt: "O que será que aconteceu depois?", s: "lfb:5" },
    umdia: { tcn: "Wüi ga nguneü̃gu nüica yema nayema ga Ewa.", pt: "Um dia, Eva estava sozinha.", s: "lfb:3", foto: "img/b0/nguneu.jpg" },
    todo: { tcn: "Cuma rü ta guü̃ i nguneü̃gu Yeuwaca' cuyumüẽü̃?", pt: "E você, também ora a Jeová todo dia?", s: "lfb:64" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "taegu", nome: "voltar", ordemCurta: "Lembre: quando (To nguneü̃gu) vem primeiro, o verbo depois e tá (vai) no fim.",
    dica: `Começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele · <b>ta</b> nós. Para dizer que <b>vai</b> acontecer, ponha <b>tá</b>: <span lang="tca">To nguneü̃gu <b>tchataegu</b> tá</span> = eu volto outro dia. Com <b>Ngẽguma</b> (quando), o verbo ganha -gu: <span lang="tca">Ngẽguma nataegu<b>gu</b></span> = quando ele voltou.`,
    formas: [
      { f: "tchataegu", pre: "tcha", quem: "eu", pt: "eu volto", fr: "casa" },
      { f: "cutaegu", pre: "cu", quem: "voce", pt: "você volta", fr: "m_quando" },
      { f: "nataegu", pre: "na", quem: "ele", pt: "ele volta", fr: "esau" }
    ] },
  licoes: [
    { t: "Despedir e marcar a volta", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "No fim da conversa: agradeça, diga que gostou e combine a volta. Leia em voz alta e toque nas palavras para ver o que querem dizer." },
      { k: "frases", frs: ["m_obrigado", "m_gostei", "m_volto", "m_qualdia"] },
      { k: "ouvir", fr: "casa" },
      { k: "frases", frs: ["m_mais", "m_tchau"] },
      { k: "qualimg", n: 5, ws: ["nguneü̃", "pa'mama", "tchütacü", "ĩpata", "ngutaque'e", "amücü", "nhu'ma"] }
    ] },
    { t: "O verbo voltar", tipo: "UM VERBO", min: 6, passos: [
      { k: "achar", fr: "casa" },
      { k: "achar", fr: "esau" },
      { k: "achar", fr: "joao" },
      { k: "padrao" },
      { k: "frases", frs: ["m_quando", "m_ele"] },
      { k: "quem", n: 3 },
      { k: "forma", n: 3 }
    ] },
    { t: "Pedacinho -gu: no dia, quando", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-gu", cor: "#00796B", regra: "-gu = no, em (no dia, na hora); e no verbo depois de Ngẽguma (quando)", exReg: "nguneü̃ → nguneü̃<b>gu</b>: no dia · To nguneü̃<b>gu</b> = outro dia · Ngẽguma nataegu<b>gu</b> = quando ele voltou",
        ex: [["umdia", "nguneü̃gu"], ["todo", "nguneü̃gu"], ["joao", "nataegugu"]] },
      { k: "pedacinho", suf: "-gu", palavras: ["nguneü̃", "yüü", "Yeuwa"] },
      { k: "ouvir", fr: "umdia" },
      { k: "gemeas", frs: ["casa", "esau", "m_quando"] }
    ] },
    { t: "Pedacinho -wena: depois", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-wena", cor: "#546E7A", regra: "-wena = depois (depois disso)", exReg: "ngẽma → ngẽma<b>wena</b>: depois disso · yema → Yema<b>wena</b>: depois daquilo (passado) · na → na<b>wena</b>: depois",
        ex: [["depois", "ngẽmawena"], ["esau", "Yemawena"], ["depois2", "nawena"]] },
      { k: "pedacinho", suf: "-wena", palavras: ["ngẽma", "yema", "ngutaque'e"] },
      { k: "ouvir", fr: "depois" },
      { k: "ouvirimg", frs: ["casa", "umdia"] }
    ] },
    { t: "Despedir e voltar", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["eu"], ["seta"], ["foto", "img/b0/nguneu.jpg"]], fr: "m_volto", tarefa: "Diga que você volta outro dia.", tiles: ["To", "nguneü̃gu", "tchataegu", "tá."], extra: ["cutaegu", "nguneü̃"] },
      { k: "montar", ideia: [["?"], ["voce"], ["foto", "img/b0/nguneu.jpg"]], fr: "m_qualdia", tarefa: "Pergunte qual dia é bom para a pessoa.", tiles: ["Cuca'", "rü", "ngeü̃rüüü̃", "nguneü̃gu", "nameü̃?"], extra: ["Nhugu", "tá"] },
      { k: "montar", ideia: [["eu"], ["txt", "♥"], ["voce"]], fr: "m_gostei", tarefa: "Diga que gostou de conversar com a pessoa.", tiles: ["Tchoü̃", "nameü̃", "cumaã", "tchidea!"], extra: ["quidea", "Cunamaã!"] },
      { k: "montar", ideia: [["eu"], ["seta"], ["voce"]], fr: "m_tchau", tarefa: "Dê tchau para uma pessoa.", tiles: ["Cunamaã!"], extra: ["Penamaã!", "Numaẽ!"] },
      { k: "trecho", v: "biblia1", i: 8, cena: "Fim de uma visita de verdade." },
      { k: "conversa", quem: "Morador", cena: "Fim da conversa na porta.", obj: "agradecer, combinar a volta e se despedir.", abre: "agradeça pela conversa.", falas: [
        ["P", "Moẽ i curü dea.", "Obrigado pela conversa."],
        ["P", "Tchoü̃ nameü̃ cumaã tchidea!", "Gostei de conversar com você!"],
        ["P", "To nguneü̃gu tchataegu tá rü yeera ngẽmatchiga cumaã tchidea!", "Outro dia eu volto e falo mais sobre isso com você!"],
        ["P", "Cuca' rü ngeü̃rüüü̃ nguneü̃gu nameü̃?", "Para você, qual dia é bom?"],
        ["M", "Moẽtchi. Wenaguarü!", "Obrigado. Até a próxima!"],
        ["P", "Cunamaã!", "Tchau!"]
      ] },
      { k: "levar", frs: ["m_volto", "m_qualdia", "m_gostei"] }
    ] }
  ]
};

window.NOVAS.ir = {
  n: "Ir e vir",
  fr: {
    ngeta: { tcn: "Ngetá cuũ?", pt: "Aonde você vai?", fonte: "pdf" },
    ngetane: { tcn: "Ngetá ne cuũ?", pt: "De onde você vem?", fonte: "pdf" },
    ianewa: { tcn: "Ĩanewa cuũ?", pt: "Está indo para a cidade?", fonte: "pdf" },
    comida: { tcn: "Õnaca' tchatae.", pt: "Vou comprar comida. (vou atrás de comida)", fonte: "A5" },
    vou: { tcn: "Marü niĩ, ngéma tá tchaũ.", pt: "Tá bom, eu vou.", s: "lfb:32" },
    vem: { tcn: "Düca! Ngéma ne naũ i ngẽma ãnegüetchaü̃.", pt: "Olha! Lá vem o sonhador. (os irmãos falando de José)", s: "lfb:14" },
    balaao: { tcn: "Balaáü̃ rü norü búrumaã ga Moáanewa naũ.", pt: "Balaão foi com a jumenta dele para Moabe.", s: "lfb:28" },
    naofoi: { tcn: "Nhu'ũtchi tama Moáanewa naũ ga Balaáü̃.", pt: "Por isso, Balaão não foi para Moabe.", s: "lfb:28" },
    fugiu: { tcn: "Yemaca' Equítuanewa naũ ga Yeruboáü̃.", pt: "Por isso, Jeroboão foi para o Egito.", s: "lfb:45" },
    longe: { tcn: "— Peca' nagutcha niĩ na Yerutcharéü̃wa peĩ.", pt: "Para vocês, é muito longe ir a Jerusalém.", s: "lfb:45" },
    venham: { tcn: "Moü̃gu rü Tupanapatawa peĩ.", pt: "Amanhã, venham à casa de Deus (o tabernáculo).", s: "lfb:27" },
    casa: { tcn: "Rü tá tchapataca' tchataegu.", pt: "Vou voltar para casa.", s: "lfb:28", foto: "img/b0/ipata.jpg" },
    convite: { tcn: "Cuna tchau i torü Ngutaque'eca'.", pt: "Convido você para a nossa reunião.", fonte: "MAN", foto: "img/b0/ngutaque.jpg" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "ũ", nome: "ir", ordemCurta: "Lembre: para onde (com -wa) vem antes do verbo.",
    dica: `Começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele. Para onde vem <b>antes</b>, com -wa: <span lang="tca">Moáane<b>wa</b> naũ</span> = foi para Moabe. Com <b>ne</b> antes, é vir: <span lang="tca">Ngetá <b>ne</b> cuũ?</span> = de onde você vem? Para nós e vocês o som muda: <b>taĩ</b>, <b>peĩ</b>.`,
    formas: [
      { f: "tchaũ", pre: "tcha", quem: "eu", pt: "eu vou", fr: "vou" },
      { f: "cuũ", pre: "cu", quem: "voce", pt: "você vai", fr: "ngeta" },
      { f: "naũ", pre: "na", quem: "ele", pt: "ele vai", fr: "balaao" }
    ] },
  licoes: [
    { t: "Aonde você vai?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "No caminho, a pergunta mais comum é: aonde você vai? Leia em voz alta e toque nas palavras para ver o que querem dizer." },
      { k: "frases", frs: ["ngeta", "ngetane", "ianewa", "comida"] },
      { k: "ouvir", fr: "vou" },
      { k: "ouvir", fr: "vem" },
      { k: "qualimg", n: 5, ws: ["ĩpata", "ngutaque'e", "natü", "naane", "amücü", "pucü"] }
    ] },
    { t: "O verbo ir", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "vou" },
      { k: "achar", fr: "balaao" },
      { k: "achar", fr: "naofoi" },
      { k: "achar", fr: "fugiu" },
      { k: "padrao" },
      { k: "frases", frs: ["venham", "longe"] },
      { k: "quem", n: 3 },
      { k: "forma", n: 3 },
      { k: "trecho", v: "governo", i: 7, cena: "Um versículo da oração do Pai Nosso." }
    ] },
    { t: "Pedacinho -ca': para", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-ca'", cor: "#D2384B", regra: "-ca' = para (para onde, para quem, para quê)", exReg: "ĩpata → tchapata<b>ca'</b>: para a minha casa · õna → Õna<b>ca'</b> tchatae: vou atrás de comida · pe → Pe<b>ca'</b>: para vocês",
        ex: [["casa", "tchapataca'"], ["comida", "Õnaca'"], ["longe", "Peca'"]] },
      { k: "pedacinho", suf: "-ca'", palavras: ["cu", "Yeuwa", "ngutaque'e"] },
      { k: "ouvir", fr: "fugiu" },
      { k: "gemeas", frs: ["vou", "balaao", "ngeta"] }
    ] },
    { t: "Lugares: -wa e ne", tipo: "OUVIR E ENTENDER", min: 5, passos: [
      { k: "intro", txt: "Para onde vai, com -wa: Moáanewa naũ (foi para Moabe). De onde vem, com ne: Ngéma ne naũ (lá vem ele). Ouça e repare." , btn: "Ouvir" },
      { k: "ouvir", fr: "venham" },
      { k: "ouvir", fr: "longe" },
      { k: "ouvirimg", frs: ["casa", "vou", "venham"] }
    ] },
    { t: "Ir e vir", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["seta"]], fr: "ngeta", tarefa: "Pergunte aonde a pessoa vai.", tiles: ["Ngetá", "cuũ?"], extra: ["ne", "naũ"] },
      { k: "montar", ideia: [["?"], ["seta"], ["voce"]], fr: "ngetane", tarefa: "Pergunte de onde a pessoa vem.", tiles: ["Ngetá", "ne", "cuũ?"], extra: ["tchaũ", "Õnaca'"] },
      { k: "montar", ideia: [["eu"], ["seta"], ["txt", "🍲"]], fr: "comida", tarefa: "Diga que vai comprar comida.", tiles: ["Õnaca'", "tchatae."], extra: ["cuũ?", "Ngetá"] },
      { k: "montar", ideia: [["eu"], ["txt", "👍"], ["seta"]], fr: "vou", tarefa: "Aceite o convite: tá bom, eu vou.", tiles: ["Marü", "niĩ,", "ngéma", "tá", "tchaũ."], extra: ["cuũ?", "naũ"] },
      { k: "conversa", quem: "Vizinha", cena: "Encontrando uma vizinha no caminho.", obj: "saber aonde ela vai e convidar para a reunião.", abre: "cumprimente a vizinha.", falas: [
        ["P", "Numaẽ! Guü̃ meü̃?", "Oi! Tudo bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Ngetá cuũ?", "Aonde você vai?"],
        ["M", "Õnaca' tchatae.", "Vou comprar comida."],
        ["P", "Cuna tchau i torü Ngutaque'eca'.", "Convido você para a nossa reunião."],
        ["M", "Marü niĩ, ngéma tá tchaũ.", "Tá bom, eu vou."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["ngeta", "ngetane", "vou"] }
    ] }
  ]
};

window.NOVAS.familia = {
  n: "Família",
  fr: {
    m_familia: { tcn: "Nhunhaü̃ cutanüü̃?", pt: "Como está sua família?", fonte: "MAN", foto: "img/b0/natanuu.jpg" },
    m_mae: { tcn: "Cueca' naca.", pt: "Chama a sua mãe.", fonte: "MAN" },
    m_pai: { tcn: "Cunatüca' naca.", pt: "Chama o seu pai.", fonte: "MAN" },
    papa: { tcn: "Namaü̃ü̃ ta e'na ya papa?", pt: "Meu pai ainda está vivo?", s: "lfb:15" },
    adao: { tcn: "Adáü̃ rü Ewa niĩ ga nüíraü̃ü̃ ga natanüü̃.", pt: "Adão e Eva foram a primeira família.", s: "lfb:2", foto: "img/b0/natanuu.jpg" },
    tchaune: { tcn: "Pa Tchaune, Yeuwa tá niĩ nanangẽmaẽẽãü̃.", pt: "Meu filho, Jeová vai cuidar disso.", s: "lfb:11" },
    tchauacu: { tcn: "Pa Tchauacü, rü taãẽãcü íiũ!", pt: "Minha filha, vá em paz!", s: "lfb:79" },
    cunatu: { tcn: "— Cunatü rü tchamucüütchi niĩ.", pt: "Seu pai foi um grande amigo meu.", s: "lfb:42" },
    cuene: { tcn: "Cuene rü wena tá namaü̃.", pt: "Seu irmão vai viver de novo.", s: "lfb:86" },
    ele: { tcn: "Notürü Yeuwa rü nüü̃ nadau ga norü tchieü̃gü.", pt: "Mas Jeová via as maldades deles.", s: "lfb:49" },
    cuida: { tcn: "Tchi guü̃guma Yeuwaga taĩnüegu, Yeuwa rü tüna nadau.", pt: "Se sempre obedecermos a Jeová, ele cuida de nós.", s: "lfb:47" },
    voce: { tcn: "Teé cunawa'e wenaarü nüü̃ cudau ínarüdagu?", pt: "Quem você quer ver de novo quando os mortos voltarem à vida?", s: "lff:30" },
    nos: { tcn: "Ngĩã nüü̃ tadaugü!", pt: "Vamos ver!", s: "lfb:1" },
    voces: { tcn: "Rü tá nüü̃ pedau i ta'acü tá tchanaü, nhanagürü.", pt: "Vocês vão ver o que eu vou fazer, ele disse.", s: "lfb:50" },
    convite: { tcn: "Cuna tchau i torü Ngutaque'eca'.", pt: "Convido você para a nossa reunião.", fonte: "MAN", foto: "img/b0/ngutaque.jpg" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "dau", nome: "ver, cuidar", ordemCurta: "Lembre: o que se vê (nüü̃) ou de quem se cuida (tüna, nüna) vem antes do verbo.",
    dica: `Começos: <b>cu</b> você · <b>na</b> ele · <b>ta</b> nós · <b>pe</b> vocês. O mesmo verbo serve para <b>ver</b> e para <b>cuidar</b>: <span lang="tca"><b>nüü̃</b> nadau</span> = ele vê (isso); <span lang="tca"><b>tüna</b> nadau</span> = ele cuida de nós.`,
    formas: [
      { f: "cudau", pre: "cu", quem: "voce", pt: "você vê", fr: "voce" },
      { f: "nadau", pre: "na", quem: "ele", pt: "ele vê, ele cuida", fr: "ele" },
      { f: "tadaugü", pre: "ta", quem: "nos", pt: "nós vemos", fr: "nos" },
      { f: "pedau", pre: "pe", quem: "voces", pt: "vocês veem", fr: "voces" }
    ] },
  licoes: [
    { t: "Minha família", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Perguntar pela família abre muitas conversas. Leia em voz alta e toque nas palavras para ver o que querem dizer." },
      { k: "frases", frs: ["m_familia", "m_mae", "m_pai"] },
      { k: "ouvir", fr: "papa" },
      { k: "ouvir", fr: "adao" },
      { k: "qualimg", n: 5, ws: ["natanüü̃", "buü̃", "yatü", "nge", "ĩpata", "amücü"] }
    ] },
    { t: "Meu, seu, dele", tipo: "PEDACINHOS DO COMEÇO", min: 7, passos: [
      { k: "sufixo", suf: "tchau-", cor: "#1F9D6B", regra: "tchau- = meu, minha", exReg: "ne (filho) → <b>Tchau</b>ne: meu filho · acü (filha) → <b>Tchau</b>acü: minha filha · natü (pai) → <b>Tchau</b>natü: meu pai",
        ex: [["tchaune", "Tchaune"], ["tchauacu", "Tchauacü"]] },
      { k: "sufixo", suf: "cu-", cor: "#1E6FD9", regra: "cu- = seu, sua (de você)", exReg: "natü (pai) → <b>Cu</b>natü: seu pai · ene (irmão) → <b>Cu</b>ene: seu irmão · tanüü̃ (família) → <b>cu</b>tanüü̃: sua família",
        ex: [["cunatu", "Cunatü"], ["cuene", "Cuene"], ["m_familia", "cutanüü̃"]] },
      { k: "sufixo", suf: "na-", cor: "#8A4FD8", regra: "na- = dele, dela", exReg: "tanüü̃ → <b>na</b>tanüü̃: a família dele · ne → <b>na</b>ne: o filho dele. Cuidado: natü (rio) parece com -natü (pai): Cunatü = seu pai.",
        ex: [["adao", "natanüü̃"]] },
      { k: "frases", frs: ["m_mae", "m_pai"] }
    ] },
    { t: "O verbo ver, cuidar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "cuida" },
      { k: "achar", fr: "voce" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "voces" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Ouvir a família", tipo: "OUVIDO E VÍDEO", min: 6, passos: [
      { k: "ouvir", fr: "cunatu" },
      { k: "ouvir", fr: "cuene" },
      { k: "trecho", v: "preocupa", i: 5, cena: "Na porta, perguntando pela família." },
      { k: "gemeas", frs: ["ele", "voce", "nos"] },
      { k: "ouvirimg", frs: ["adao", "m_familia"] }
    ] },
    { t: "Família", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["foto", "img/b0/natanuu.jpg"], ["voce"]], fr: "m_familia", tarefa: "Pergunte como está a família da pessoa.", tiles: ["Nhunhaü̃", "cutanüü̃?"], extra: ["natanüü̃", "Cunatü"] },
      { k: "montar", ideia: [["seta"], ["txt", "👨"], ["voce"]], fr: "m_pai", tarefa: "Peça para a criança chamar o pai dela.", tiles: ["Cunatüca'", "naca."], extra: ["Cueca'", "natü"] },
      { k: "montar", ideia: [["seta"], ["txt", "👩"], ["voce"]], fr: "m_mae", tarefa: "Peça para a criança chamar a mãe dela.", tiles: ["Cueca'", "naca."], extra: ["Cunatüca'", "nane"] },
      { k: "montar", ideia: [["nos"], ["txt", "👀"]], fr: "nos", tarefa: "Diga: vamos ver!", tiles: ["Ngĩã", "nüü̃", "tadaugü!"], extra: ["cudau", "nadau"] },
      { k: "conversa", quem: "Criança", cena: "Uma criança atende a porta.", obj: "pedir para chamar o pai e perguntar pela família.", abre: "cumprimente a criança.", falas: [
        ["P", "Numaẽ!", "Oi!"],
        ["M", "Numaẽ.", "Oi."],
        ["P", "Cunatüca' naca.", "Chama o seu pai."],
        ["M", "Ngü̃.", "Tá."],
        ["P", "Numaẽ! Guü̃ meü̃?", "Oi! Tudo bem? (agora com o pai)"],
        ["P", "Nhunhaü̃ cutanüü̃?", "Como está sua família?"],
        ["P", "Cuna tchau i torü Ngutaque'eca'.", "Convido você para a nossa reunião."],
        ["M", "Moẽtchi.", "Obrigado."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["m_familia", "m_pai", "m_mae"] }
    ] }
  ]
};

window.NOVAS.trabalho = {
  n: "O dia e o trabalho",
  fr: {
    onde: { tcn: "Ngetá niĩ cupuracüü̃ i nhu'ma?", pt: "Onde você trabalhou hoje?", s: "lfb:33" },
    caim: { tcn: "Caíü̃ rü naanewa napuracü, rü Abé rü carnéruarü dauruü̃ niĩ.", pt: "Caim trabalhava na terra, e Abel cuidava das ovelhas.", s: "lfb:4" },
    maos: { tcn: "Rü tame'ẽmaã tapuracüe.", pt: "Trabalhamos com as nossas mãos.", s: "lff:7" },
    eu: { tcn: "Rü nagutcha i Tupanaarü Ore nangu' erü tchapuracüü̃tchi rü tchipa'ü̃tchi.", pt: "Estudar a Bíblia é difícil, porque eu trabalho muito e fico muito cansado.", s: "lff:11" },
    jeova: { tcn: "Yeuwa napuracüütchi.", pt: "Jeová trabalha bastante.", fonte: "LIV" },
    importante: { tcn: "Rü puracü nameẽtchi niĩ.", pt: "O trabalho é muito importante.", fonte: "LIV" },
    alegria: { tcn: "Tupana nanawa'e na taãẽmaã tapuracüe.", pt: "Deus quer que a gente trabalhe com alegria.", fonte: "LIV" },
    notrabalho: { tcn: "Puracütchicawa rü ta ngúepataü̃wa.", pt: "No trabalho e também na escola.", fonte: "LIV" },
    naane: { tcn: "Naanewa.", pt: "Na terra (na roça).", fonte: "LIV" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "puracü", nome: "trabalhar", ordemCurta: "Lembre: onde (com -wa) vem antes do verbo.",
    dica: `<b>puracü</b> sozinho é <b>o trabalho</b>. Com o começo vira verbo: <b>tcha</b>puracü eu trabalho · <b>cu</b>puracü você · <b>na</b>puracü ele · <b>ta</b>puracü<b>e</b> nós (o -e no fim = vários).`,
    formas: [
      { f: "tchapuracü", pre: "tcha", quem: "eu", pt: "eu trabalho", fr: "eu" },
      { f: "cupuracü", pre: "cu", quem: "voce", pt: "você trabalha", fr: "onde" },
      { f: "napuracü", pre: "na", quem: "ele", pt: "ele trabalha", fr: "caim" },
      { f: "tapuracüe", pre: "ta", quem: "nos", pt: "nós trabalhamos", fr: "maos" }
    ] },
  licoes: [
    { t: "O dia de trabalho", tipo: "OUVIR E PALAVRAS", min: 6, passos: [
      { k: "intro", txt: "Perguntar do trabalho e do dia é jeito fácil de puxar conversa. Comece ouvindo." },
      { k: "ouvir", fr: "onde" },
      { k: "ouvir", fr: "caim" },
      { k: "frases", frs: ["importante", "alegria", "notrabalho"] },
      { k: "qualimg", n: 5, ws: ["pa'mama", "yauanecü", "tchütacü", "nhu'ma", "nguneü̃", "naane"] }
    ] },
    { t: "O verbo trabalhar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "onde" },
      { k: "achar", fr: "caim" },
      { k: "achar", fr: "maos" },
      { k: "achar", fr: "eu" },
      { k: "padrao" },
      { k: "frases", frs: ["jeova", "naane"] },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -tchi: muito", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-tchi", cor: "#6A1B9A", regra: "-tchi = muito, bastante (dá força à palavra)", exReg: "napuracü → napuracüü<b>tchi</b>: trabalha muito · name → nameẽ<b>tchi</b>: muito bom, importante · moẽ → Moẽ<b>tchi</b>: muito obrigado",
        ex: [["jeova", "napuracüütchi"], ["eu", "tchapuracüü̃tchi"], ["importante", "nameẽtchi"]] },
      { k: "pedacinho", suf: "-tchi", palavras: ["napora", "nangetchaü̃", "aicumaü̃"] },
      { k: "ouvir", fr: "eu" },
      { k: "gemeas", frs: ["onde", "caim", "maos"] }
    ] },
    { t: "Onde e quando", tipo: "OUVIR E ENTENDER", min: 5, passos: [
      { k: "intro", txt: "Onde, com -wa: naane → naanewa (na terra), puracütchica → puracütchicawa (no lugar de trabalho). Quando: nhu'ma (hoje, agora), pa'mama (de manhã), tchütacü (de noite).", btn: "Ouvir" },
      { k: "ouvir", fr: "onde" },
      { k: "ouvir", fr: "maos" },
      { k: "ouvirimg", frs: ["onde", "caim", "maos"] }
    ] },
    { t: "O dia e o trabalho", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["foto", "img/b0/nguneu.jpg"]], fr: "onde", tarefa: "Pergunte onde a pessoa trabalhou hoje.", tiles: ["Ngetá", "niĩ", "cupuracüü̃", "i", "nhu'ma?"], extra: ["napuracü", "tapuracüe"] },
      { k: "montar", ideia: [["txt", "Yeuwa"], ["txt", "💪"]], fr: "jeova", tarefa: "Diga que Jeová trabalha bastante.", tiles: ["Yeuwa", "napuracüütchi."], extra: ["cupuracü", "puracü"] },
      { k: "montar", ideia: [["nos"], ["txt", "🙌"]], fr: "maos", tarefa: "Diga que trabalhamos com as mãos.", tiles: ["Rü", "tame'ẽmaã", "tapuracüe."], extra: ["napuracü", "cupuracü"] },
      { k: "conversa", quem: "Vizinho", cena: "Fim de tarde, o vizinho voltando do trabalho.", obj: "perguntar do trabalho dele.", abre: "cumprimente o vizinho.", falas: [
        ["P", "Numaẽ! Guü̃ meü̃?", "Oi! Tudo bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Ngetá niĩ cupuracüü̃ i nhu'ma?", "Onde você trabalhou hoje?"],
        ["M", "Naanewa.", "Na roça."],
        ["P", "Rü puracü nameẽtchi niĩ.", "O trabalho é muito importante."],
        ["M", "Moẽtchi. Wenaguarü!", "Obrigado. Até a próxima!"],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["onde", "importante", "jeova"] }
    ] }
  ]
};

window.NOVAS.pensar = {
  n: "Pensar e dar opinião",
  fr: {
    acha: { tcn: "Ta'acügu curüĩnü?", pt: "O que você acha?", s: "lff:16" },
    achaisso: { tcn: "Ta'acü nagu curüĩnü i ngẽmatchiga?", pt: "O que você acha disso?", s: "lff:11" },
    assim: { tcn: "Ngẽgumarüü̃ ta nagu curüĩnü?", pt: "Você também pensa assim?", s: "lff:7" },
    porque: { tcn: "Tü'cüü̃ ngẽmaãcü nagu curüĩnü?", pt: "Por que você acha isso?", s: "lff:7" },
    eu: { tcn: "Tchaugügurica tcharüĩnü", pt: "Eu pensava só em mim mesmo.", s: "lff:16" },
    ele: { tcn: "Ta'acü Tupana nagu narüĩnü i ngẽmatchiga?", pt: "O que Deus pensa disso?", s: "lff:13" },
    eles: { tcn: "Ta'acü nagu narüĩnüe ga duü̃ü̃gü ga Juã́ũarü oretchiga?", pt: "O que as pessoas achavam da mensagem de João?", s: "lfb:73" },
    nos: { tcn: "Naca' tarüĩnüẽ.", pt: "Nós prestamos atenção.", fonte: "MAN" },
    opiniao: { tcn: "Ta'acü niĩ i curüĩnü i ngẽmatchiga?", pt: "Qual é a sua opinião sobre isso?", fonte: "MAN" },
    japensou: { tcn: "Cuma marü nagu rüĩnü ngẽmatchiga?", pt: "Você já pensou nisso?", fonte: "MAN" },
    verdade: { tcn: "Aicuma niĩ.", pt: "É verdade. Concordo.", fonte: "MAN" },
    sera: { tcn: "E'na ngẽma aicuma niĩ?", pt: "Será que isso é verdade?", fonte: "A5" },
    fogo: { tcn: "— Rü Yeuwaarü ore rü wüi üürüü̃ niĩ i tchawa ngẽmaü̃.", pt: "A mensagem de Jeová é como um fogo dentro de mim.", s: "lfb:57" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "rüĩnü", nome: "pensar, achar", ordemCurta: "Lembre: a pergunta (Ta'acü) e nagu (nisso) vêm antes do verbo.",
    dica: `Começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele · <b>ta</b> nós (e -e quando são vários). Quase sempre vem <b>nagu</b> antes: <span lang="tca">nagu curüĩnü</span> = você pensa nisso. <span lang="tca">Ta'acü<b>gu</b> curüĩnü?</span> = em que você pensa, o que você acha?`,
    formas: [
      { f: "tcharüĩnü", pre: "tcha", quem: "eu", pt: "eu penso", fr: "eu" },
      { f: "curüĩnü", pre: "cu", quem: "voce", pt: "você pensa, acha", fr: "acha" },
      { f: "narüĩnü", pre: "na", quem: "ele", pt: "ele pensa", fr: "ele" },
      { f: "narüĩnüe", pre: "na", quem: "eles", pt: "eles pensam", fr: "eles" }
    ] },
  licoes: [
    { t: "O que você acha?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Perguntar a opinião faz a conversa continuar. Depois de perguntar, escute. Comece ouvindo." },
      { k: "ouvir", fr: "acha" },
      { k: "ouvir", fr: "achaisso" },
      { k: "ouvir", fr: "assim" },
      { k: "frases", frs: ["opiniao", "japensou", "verdade", "sera"] },
      { k: "ouvirimg", frs: ["acha", "achaisso", "assim"] }
    ] },
    { t: "O verbo pensar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "acha" },
      { k: "achar", fr: "porque" },
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "eu" },
      { k: "achar", fr: "eles" },
      { k: "padrao" },
      { k: "frases", frs: ["nos"] },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -rüü̃: igual a, como", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-rüü̃", cor: "#6D4C41", regra: "-rüü̃ = igual a, como", exReg: "ngẽguma → Ngẽguma<b>rüü̃</b>: do mesmo jeito, assim · üü (fogo) → üü<b>rüü̃</b>: como um fogo",
        ex: [["assim", "Ngẽgumarüü̃"], ["fogo", "üürüü̃"]] },
      { k: "pedacinho", suf: "-rüü̃", palavras: ["Ngetchutchu", "Dawí", "ngẽguma"] },
      { k: "ouvir", fr: "fogo" },
      { k: "gemeas", frs: ["acha", "ele", "eles"] }
    ] },
    { t: "Concordar e perguntar de novo", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "sofrimento", i: 14, audio: 1, cena: "Uma pessoa concorda com o que ouviu." },
      { k: "trecho", v: "oracao", i: 4, cena: "Concordando na porta." },
      { k: "ouvir", fr: "porque" },
      { k: "ouvirimg", frs: ["porque", "ele", "eles"] }
    ] },
    { t: "Pensar e dar opinião", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"]], fr: "acha", tarefa: "Pergunte o que a pessoa acha.", tiles: ["Ta'acügu", "curüĩnü?"], extra: ["narüĩnü", "Ngetá"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "="]], fr: "assim", tarefa: "Pergunte se ela também pensa assim.", tiles: ["Ngẽgumarüü̃", "ta", "nagu", "curüĩnü?"], extra: ["tcharüĩnü", "Ta'acü"] },
      { k: "montar", ideia: [["txt", "✓"]], fr: "verdade", tarefa: "Concorde: é verdade.", tiles: ["Aicuma", "niĩ."], extra: ["Tama", "E'na"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "…"]], fr: "porque", tarefa: "Pergunte por que ela acha isso.", tiles: ["Tü'cüü̃", "ngẽmaãcü", "nagu", "curüĩnü?"], extra: ["Ta'acü", "narüĩnü"] },
      { k: "conversa", quem: "Moradora", cena: "Na porta, falando da oração.", obj: "pedir a opinião e mostrar o que a Bíblia diz.", abre: "pergunte o que ela acha.", falas: [
        ["P", "Ta'acü nagu curüĩnü i ngẽmatchiga?", "O que você acha disso?"],
        ["M", "Tama nüü̃ tchacua'.", "Eu não sei."],
        ["P", "Ta'acü Tupanaarü Ore nüü̃ niu ngẽmatchiga?", "O que a Bíblia diz sobre isso?"],
        ["P", "Ngĩã nüü̃ tadaugü!", "Vamos ver!"],
        ["M", "Aicuma niĩ.", "É verdade."],
        ["P", "Ngẽgumarüü̃ ta nagu curüĩnü?", "Você também pensa assim?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["acha", "assim", "verdade"] }
    ] }
  ]
};

window.NOVAS.sentir = {
  n: "Alegria, tristeza e medo",
  fr: {
    ele: { tcn: "Yeuwa rü namaã nataãẽ.", pt: "Jeová ficou feliz com eles.", s: "lfb:6" },
    eles: { tcn: "Rü poraãcü nataãẽgü ga duü̃ü̃gü.", pt: "As pessoas ficaram muito felizes.", s: "lfb:67" },
    nos: { tcn: "Nhuãcü tá tataãẽ i torü maü̃wa i nhu'ma?", pt: "Como podemos ter uma vida feliz agora?", s: "lff:25" },
    voce: { tcn: "Nhuãcü tá aicuma cutaãẽ i curü maü̃wa?", pt: "Como a sua vida pode ser feliz de verdade?", s: "lff:25" },
    quando: { tcn: "Yeuwa nataãẽ ega togümaã tideagu i ta'acütchiga nüü̃ tacua'gü", pt: "Jeová fica feliz quando contamos aos outros o que aprendemos.", s: "lff:14" },
    anima: { tcn: "Ngẽma puracü tchoü̃ nataãẽẽẽ", pt: "Esse trabalho me deixa feliz.", s: "lff:21" },
    texto: { tcn: "Nhaã werticurü tchoü̃ nataãẽẽẽ.", pt: "Esse texto me animou.", fonte: "MAN" },
    triste: { tcn: "Ngẽmaca' Acóbu rü poraãcü nangetchaü̃ rü naauama.", pt: "Por isso Jacó ficou muito triste e chorou.", s: "lfb:14" },
    pena: { tcn: "Nangetchaü̃ ngẽma.", pt: "Puxa, que pena.", fonte: "jw.org" },
    medo: { tcn: "Tauca'ma pemuü̃ẽ!", pt: "Não tenham medo!", s: "lfb:22" },
    mundo: { tcn: "Guü̃guma tchieü̃ nangupetü i naanewa.", pt: "Sempre tem coisa ruim acontecendo no mundo.", fonte: "jw.org" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "taãẽ", nome: "ficar feliz", ordemCurta: "Lembre: quem fica feliz vem primeiro, o verbo vem no fim.",
    dica: `Começos: <b>cu</b> você · <b>na</b> ele · <b>ta</b> nós · <b>na…gü</b> eles. <span lang="tca">tama</span> antes = não: <span lang="tca">tama namaã nataãẽ</span> = não ficou feliz com eles. <span lang="tca">poraãcü</span> antes = muito.`,
    formas: [
      { f: "cutaãẽ", pre: "cu", quem: "voce", pt: "você fica feliz", fr: "voce" },
      { f: "nataãẽ", pre: "na", quem: "ele", pt: "ele fica feliz", fr: "ele" },
      { f: "tataãẽ", pre: "ta", quem: "nos", pt: "nós ficamos felizes", fr: "nos" },
      { f: "nataãẽgü", pre: "na", quem: "eles", pt: "eles ficam felizes", fr: "eles" }
    ] },
  licoes: [
    { t: "Feliz, triste, com medo", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Falar do que a gente sente aproxima as pessoas. Aqui você ouve como se diz feliz, triste e com medo." },
      { k: "ouvir", fr: "ele" },
      { k: "ouvir", fr: "triste" },
      { k: "ouvir", fr: "medo" },
      { k: "frases", frs: ["mundo", "pena", "texto"] },
      { k: "ouvirimg", frs: ["ele", "triste", "medo"] }
    ] },
    { t: "O verbo ficar feliz", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "voce" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -ẽẽ: deixar feliz", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-ẽẽ", cor: "#AD1457", regra: "-ẽẽ = fazer ficar assim", exReg: "nataãẽ (fica feliz) → nataãẽ<b>ẽẽ</b> (deixa feliz, anima) · nacua' (sabe) → nacua'<b>ẽẽ</b> (ensina)",
        ex: [["anima", "nataãẽẽẽ"], ["texto", "nataãẽẽẽ"]] },
      { k: "pedacinho", suf: "-ẽẽ", palavras: ["nataãẽ", "nacua'", "napora"] },
      { k: "ouvir", fr: "anima" },
      { k: "gemeas", frs: ["ele", "anima", "eles"] }
    ] },
    { t: "Quando ele fica feliz", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "quando" },
      { k: "trecho", v: "preocupa", i: 4, cena: "A pessoa conta um problema. O que a publicadora responde?" },
      { k: "trecho", v: "mundo", i: 6, audio: 1, cena: "Uma promessa da Bíblia: o que vai ter na terra?" },
      { k: "ouvirimg", frs: ["quando", "nos", "voce"] }
    ] },
    { t: "Alegria, tristeza e medo", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["txt", "😟"]], fr: "pena", tarefa: "A pessoa contou um problema. Diga: puxa, que pena.", tiles: ["Nangetchaü̃", "ngẽma."], extra: ["nataãẽ", "Aicuma"] },
      { k: "montar", ideia: [["eu"], ["txt", "😊"]], fr: "texto", tarefa: "Diga que esse texto animou você.", tiles: ["Nhaã", "werticurü", "tchoü̃", "nataãẽẽẽ."], extra: ["cuü̃", "nataãẽ"] },
      { k: "montar", ideia: [["voces"], ["nao"], ["txt", "😨"]], fr: "medo", tarefa: "Diga às pessoas: não tenham medo!", tiles: ["Tauca'ma", "pemuü̃ẽ!"], extra: ["namuü̃ẽ", "Tama"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "😊"]], fr: "voce", tarefa: "Pergunte como a vida dela pode ser feliz de verdade.", tiles: ["Nhuãcü", "tá", "aicuma", "cutaãẽ", "i", "curü", "maü̃wa?"], extra: ["tataãẽ", "Ta'acü"] },
      { k: "conversa", quem: "Vizinho", cena: "O vizinho está preocupado com os problemas do mundo.", obj: "mostrar que se importa e animar com um texto.", abre: "o vizinho fala primeiro.", falas: [
        ["M", "Guü̃guma tchieü̃ nangupetü i naanewa.", "Sempre tem coisa ruim acontecendo no mundo."],
        ["P", "Nangetchaü̃ ngẽma.", "Puxa, que pena."],
        ["P", "Ta'acü Tupanaarü Ore nüü̃ niu ngẽmatchiga?", "O que a Bíblia diz sobre isso?"],
        ["M", "Tama nüü̃ tchacua'.", "Eu não sei."],
        ["P", "Nhuãcü tá aicuma cutaãẽ i curü maü̃wa?", "Como a sua vida pode ser feliz de verdade?"],
        ["M", "Nhaã werticurü tchoü̃ nataãẽẽẽ.", "Esse texto me animou."],
        ["P", "Wenaguarü!", "Até a próxima!"]
      ] },
      { k: "levar", frs: ["pena", "texto", "medo"] }
    ] }
  ]
};

window.NOVAS.orar = {
  n: "Orar",
  fr: {
    eu: { tcn: "Wiyaewena, tchayumüẽ.", pt: "Depois do cântico, eu faço a oração.", fonte: "MAN" },
    vamos: { tcn: "Ü̃pa, ngĩã tayumüẽ.", pt: "Antes, vamos orar.", fonte: "MAN" },
    ele: { tcn: "Cornériu rü Yeuwaü̃ nayaõ rü guü̃guma nayumüẽ.", pt: "Cornélio acreditava em Jeová e sempre orava.", s: "lfb:97" },
    nos: { tcn: "Ngẽguma tayumüẽgügu rü Yeuwamaã tideagü.", pt: "Quando oramos, falamos com Jeová.", s: "lff:8" },
    voces: { tcn: "Guü̃guma peyumüẽgü!", pt: "Nunca parem de orar!", s: "lfb:82" },
    eles: { tcn: "Nümagü rü guü̃guma ínangutaque'eẽẽgü rü nayumüẽgü.", pt: "Eles sempre se reuniam e oravam.", s: "lfb:93" },
    escuta: { tcn: "E'na guü̃ma i yumüẽgü naĩnüü̃ ya Tupana?", pt: "Será que Deus escuta todas as orações?", s: "lff:9" },
    quem: { tcn: "Teéca' tá iyumüẽgü rü ta'acütchiga?", pt: "Para quem devemos orar, e sobre o quê?", s: "lff:9" },
    tudo: { tcn: "Natchiga i guü̃ma i Yeuwamaã tayumüẽgü.", pt: "Podemos orar sobre qualquer assunto.", s: "lff:9" },
    quer: { tcn: "Ta'acütchiga i yumüẽgu quideatchaü̃?", pt: "Sobre que coisas você gostaria de orar?", s: "lff:9" },
    pedi: { tcn: "Tchorü yumüẽwa Yeuwaca' itchaca na tama tchamuü̃ca'", pt: "Na minha oração, pedi coragem a Jeová.", s: "lff:22" },
    sobre: { tcn: "Ta'acütchiga quiu i curü yumüẽgüwa?", pt: "Sobre que coisas você fala nas suas orações?", s: "lfb:82" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "yumüẽ", nome: "orar", ordemCurta: "Lembre: com quem e quando vêm antes; o verbo fica no fim.",
    dica: `Começos: <b>tcha</b> eu · <b>na</b> ele · <b>ta…gü</b> nós · <b>pe…gü</b> vocês · <b>na…gü</b> eles. <span lang="tca">yumüẽ</span> sozinho é a oração: <span lang="tca">tchorü yumüẽ</span> = minha oração. <span lang="tca">Ngĩã tayumüẽ</span> = vamos orar.`,
    formas: [
      { f: "tchayumüẽ", pre: "tcha", quem: "eu", pt: "eu oro", fr: "eu" },
      { f: "nayumüẽ", pre: "na", quem: "ele", pt: "ele ora", fr: "ele" },
      { f: "tayumüẽgü", pre: "ta", quem: "nos", pt: "nós oramos", fr: "nos" },
      { f: "peyumüẽgü", pre: "pe", quem: "voces", pt: "vocês oram", fr: "voces" },
      { f: "nayumüẽgü", pre: "na", quem: "eles", pt: "eles oram", fr: "eles" }
    ] },
  licoes: [
    { t: "Vamos orar", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Na reunião e no estudo a gente ora junto. Aqui você aprende a convidar para orar e a conversar sobre a oração." },
      { k: "frases", frs: ["vamos", "eu"] },
      { k: "ouvir", fr: "nos" },
      { k: "ouvir", fr: "escuta" },
      { k: "ouvir", fr: "voces" },
      { k: "ouvirimg", frs: ["nos", "escuta", "voces"] }
    ] },
    { t: "O verbo orar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "voces" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "eu" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -tchaü̃: querer", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-tchaü̃", cor: "#3949AB", regra: "-tchaü̃ = querer (fazer)", exReg: "quidea (você fala) → quidea<b>tchaü̃</b> (você quer falar) · tchidea → tchidea<b>tchaü̃</b> (eu quero falar)",
        ex: [["quer", "quideatchaü̃"]] },
      { k: "pedacinho", suf: "-tchaü̃", palavras: ["tchidea", "tchanaã", "cucua'"] },
      { k: "ouvir", fr: "quer" },
      { k: "gemeas", frs: ["nos", "voces", "eles"] }
    ] },
    { t: "Para quem e sobre o quê", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "oracao", i: 3, audio: 1, cena: "Um texto da Bíblia sobre a oração. Escute." },
      { k: "trecho", v: "oracao", i: 6, cena: "Na porta, a moradora pergunta sobre as línguas." },
      { k: "ouvir", fr: "quem" },
      { k: "ouvir", fr: "tudo" },
      { k: "frases", frs: ["pedi", "sobre"] },
      { k: "ouvirimg", frs: ["quem", "tudo", "quer"] }
    ] },
    { t: "Orar", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["nos"], ["txt", "🙏"]], fr: "vamos", tarefa: "Antes do estudo, convide: vamos orar.", tiles: ["Ü̃pa,", "ngĩã", "tayumüẽ."], extra: ["nayumüẽ", "Wiyaewena,"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🙏"]], fr: "quer", tarefa: "Pergunte sobre o que a pessoa gostaria de orar.", tiles: ["Ta'acütchiga", "i", "yumüẽgu", "quideatchaü̃?"], extra: ["Teéca'", "tchidea"] },
      { k: "montar", ideia: [["?"], ["txt", "👂"]], fr: "escuta", tarefa: "Pergunte: será que Deus escuta todas as orações?", tiles: ["E'na", "guü̃ma", "i", "yumüẽgü", "naĩnüü̃", "ya", "Tupana?"], extra: ["tayumüẽgü", "Ta'acü"] },
      { k: "montar", ideia: [["voces"], ["txt", "🙏"]], fr: "voces", tarefa: "Anime a família: nunca parem de orar!", tiles: ["Guü̃guma", "peyumüẽgü!"], extra: ["nayumüẽgü", "Tama"] },
      { k: "conversa", quem: "Estudante", cena: "No fim do estudo, você vai orar com a estudante.", obj: "convidar para orar e perguntar sobre o que ela quer orar.", abre: "convide para orar.", falas: [
        ["P", "Ü̃pa, ngĩã tayumüẽ.", "Antes, vamos orar."],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Ta'acütchiga i yumüẽgu quideatchaü̃?", "Sobre que coisas você gostaria de orar?"],
        ["M", "E'na guü̃ma i yumüẽgü naĩnüü̃ ya Tupana?", "Será que Deus escuta todas as orações?"],
        ["P", "Natchiga i guü̃ma i Yeuwamaã tayumüẽgü.", "Podemos orar sobre qualquer assunto."],
        ["P", "Ngẽguma tayumüẽgügu rü Yeuwamaã tideagü.", "Quando oramos, falamos com Jeová."],
        ["M", "Aicuma niĩ.", "É verdade."]
      ] },
      { k: "levar", frs: ["vamos", "quer", "nos"] }
    ] }
  ]
};

window.NOVAS.ouvir = {
  n: "Ouvir e obedecer",
  fr: {
    ele: { tcn: "Ngetchutchu guü̃guma Yeuwaga naĩnü.", pt: "Jesus obedeceu a Jeová em tudo.", s: "lff:16" },
    jovem: { tcn: "Yútche rü Tupanaga naĩnü", pt: "Um jovem que obedeceu a Deus (José)", s: "lfb:14" },
    eles: { tcn: "Abraáü̃ rü Tchára naga naĩnüe ya Yeuwa", pt: "Abraão e Sara obedeceram a Jeová", s: "lfb:8" },
    nao: { tcn: "Adáü̃ rü Ewa rü tama Tupanaga naĩnüe.", pt: "Adão e Eva não obedeceram a Deus.", s: "lfb:3" },
    voce: { tcn: "Pa Tchaunatü, nüü̃ tchacua' rü guü̃guma tchoü̃ cuĩnü.", pt: "Pai, eu sei que o senhor sempre me ouve.", s: "lfb:86" },
    ela: { tcn: "Notürü Tchára rü nüü̃ iĩnü ga norü dea.", pt: "Sara estava ouvindo a conversa deles.", s: "lfb:9" },
    ouviu: { tcn: "Curü yumüẽgü rü Tupana marü cuü̃́ nüü̃ naĩnü.", pt: "Deus ouviu as suas orações.", s: "lfb:97" },
    viu: { tcn: "Düca! Yeuwa aicuma nüü̃ naĩnü ga Daniéarü yumüẽ!", pt: "Viu só? Jeová ouviu mesmo a oração de Daniel!", s: "lfb:60" },
    entendeu: { tcn: "Marü meã nüü̃ cuĩnü?", pt: "Você entendeu bem? (Para você está certo isso?)", fonte: "MAN" },
    so: { tcn: "Nüma rü Yeuwaü̃icatama nicua'üü̃.", pt: "Ele adorava só a Jeová.", s: "lfb:8" },
    sozinho: { tcn: "— Rü düca, tama cuicatama.", pt: "— Veja, você não está sozinho.", s: "lfb:47" },
    soeu: { tcn: "— Erü tchaicatama cuü̃ tchicua'üü̃, nhanagürü.", pt: "— Só eu adoro o Senhor — disse ele.", s: "lfb:47" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "ĩnü", nome: "ouvir, obedecer", ordemCurta: "Lembre: a quem se obedece vem antes, com -ga (Tupana-ga); o verbo fica no fim.",
    dica: `Começos: <b>cu</b> você · <b>na</b> ele · <b>i</b> ela · <b>na…e</b> eles. <span lang="tca">nüü̃ naĩnü</span> = ele ouve. <span lang="tca">Tupana<b>ga</b> naĩnü</span> = ele ouve a voz de Deus, obedece. <span lang="tca">tama</span> antes = não obedece.`,
    formas: [
      { f: "cuĩnü", pre: "cu", quem: "voce", pt: "você ouve", fr: "voce" },
      { f: "naĩnü", pre: "na", quem: "ele", pt: "ele ouve, obedece", fr: "ele" },
      { f: "iĩnü", pre: "i", quem: "ela", pt: "ela ouve", fr: "ela" },
      { f: "naĩnüe", pre: "na", quem: "eles", pt: "eles ouvem, obedecem", fr: "eles" }
    ] },
  licoes: [
    { t: "Ouvir a voz de Deus", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Em Ticuna, ouvir e obedecer é o mesmo verbo: ouvir a voz de alguém é fazer o que ele diz. Comece ouvindo." },
      { k: "ouvir", fr: "ele" },
      { k: "ouvir", fr: "eles" },
      { k: "ouvir", fr: "nao" },
      { k: "frases", frs: ["entendeu"] },
      { k: "ouvirimg", frs: ["ele", "eles", "nao"] }
    ] },
    { t: "O verbo ouvir", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "jovem" },
      { k: "achar", fr: "voce" },
      { k: "achar", fr: "ela" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "ouviu" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -icatama: só", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-icatama", cor: "#5C6BC0", regra: "-icatama = só, somente, sozinho", exReg: "Yeuwaü̃ → Yeuwaü̃<b>icatama</b>: só a Jeová · tcha- → tcha<b>icatama</b>: só eu · cu- → cu<b>icatama</b>: só você",
        ex: [["so", "Yeuwaü̃icatama"], ["sozinho", "cuicatama"]] },
      { k: "pedacinho", suf: "-icatama", palavras: ["Yeuwaü̃", "duü̃ü̃gü"] },
      { k: "ouvir", fr: "soeu" },
      { k: "ouvir", fr: "sozinho" },
      { k: "gemeas", frs: ["ele", "eles", "voce"] }
    ] },
    { t: "Deus ouve a oração", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "oracao", i: 1, cena: "Na porta: será que Deus ouve as orações?" },
      { k: "ouvir", fr: "viu" },
      { k: "ouvir", fr: "ouviu" },
      { k: "ouvirimg", frs: ["viu", "ouviu", "voce"] }
    ] },
    { t: "Ouvir e obedecer", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "👂"]], fr: "entendeu", tarefa: "Depois de explicar, pergunte: você entendeu bem?", tiles: ["Marü", "meã", "nüü̃", "cuĩnü?"], extra: ["naĩnü", "Ta'acü"] },
      { k: "montar", ideia: [["ele"], ["txt", "👂"]], fr: "ele", tarefa: "Diga: Jesus obedeceu a Jeová em tudo.", tiles: ["Ngetchutchu", "guü̃guma", "Yeuwaga", "naĩnü."], extra: ["naĩnüe", "tama"] },
      { k: "montar", ideia: [["txt", "🙏"], ["txt", "👂"]], fr: "ouviu", tarefa: "Anime a pessoa: Deus ouviu as suas orações.", tiles: ["Curü", "yumüẽgü", "rü", "Tupana", "marü", "cuü̃́", "nüü̃", "naĩnü."], extra: ["tama", "naĩnüe"] },
      { k: "conversa", quem: "Estudante", cena: "No estudo, vocês leram sobre Jesus.", obj: "mostrar que Jesus obedecia e ver se a pessoa entendeu.", abre: "diga que Jesus obedeceu a Jeová em tudo.", falas: [
        ["P", "Ngetchutchu guü̃guma Yeuwaga naĩnü.", "Jesus obedeceu a Jeová em tudo."],
        ["P", "Marü meã nüü̃ cuĩnü?", "Você entendeu bem?"],
        ["M", "Ngü̃.", "Sim."],
        ["M", "E'na guü̃ma i yumüẽgü naĩnüü̃ ya Tupana?", "Será que Deus escuta todas as orações?"],
        ["P", "Curü yumüẽgü rü Tupana marü cuü̃́ nüü̃ naĩnü.", "Deus ouviu as suas orações."],
        ["M", "Aicuma niĩ.", "É verdade."]
      ] },
      { k: "levar", frs: ["entendeu", "ele", "ouviu"] }
    ] }
  ]
};

window.NOVAS.ajudar = {
  n: "Ajudar",
  fr: {
    pode: { tcn: "— Ta'acüwa i cuü̃ tcharüngü̃ẽẽü̃? — nhanagürü.", pt: "— Em que eu posso ajudar você? — perguntou ele.", s: "lfb:67" },
    ele: { tcn: "Ngẽmaãcü ta Yeuwa cuü̃ narüngü̃ẽẽ tá.", pt: "Jeová vai ajudar você também.", s: "lff:8" },
    me: { tcn: "Rü Dawí rü nanangãü̃: — Yeuwa rü tá tchoü̃ narüngü̃ẽẽ!", pt: "Davi respondeu: — Jeová vai me ajudar!", s: "lfb:40" },
    nos: { tcn: "Tanawa'e i Tupanaarü Ãẽ'gacüü̃ tarüngü̃ẽẽ", pt: "Queremos apoiar o Reino de Deus.", s: "lff:32" },
    eles: { tcn: "Rü guü̃ma wüigu nayumüẽgü naca' Yeuwa nüü̃ narüngü̃ẽẽgü.", pt: "Todos juntos oraram e pediram a ajuda de Jeová.", s: "lfb:95" },
    salve: { tcn: "Pa Cori, tchoü̃ rüngü̃ẽẽ!", pt: "Senhor, me salve! (me ajude!)", s: "lfb:84" },
    ajude: { tcn: "Pa Ngetchutchu, toü̃ rüngü̃ẽẽ!", pt: "Jesus, nos ajude!", s: "lfb:79" },
    amigos: { tcn: "Nhuãcü Yeuwa i namücügüü̃ narüngü̃ẽẽ?", pt: "Como Jeová ajuda os amigos dele?", s: "lff:8" },
    sempre: { tcn: "Düca, Yeuwa guü̃guma nüü̃ narüngü̃ẽẽ i norü duü̃ü̃gü.", pt: "Viu só? Jeová sempre ajuda o seu povo.", s: "lfb:50" },
    estudo: { tcn: "Nhuãcü tá Yeuwa cuü̃ narüngü̃ẽẽ i norü oreca' cungu'ama?", pt: "Como Jeová pode ajudar você a continuar seu estudo?", s: "lff:12" },
    ajudante: { tcn: "Tchanaü tá i wüi i namücü na norü ngü̃ẽẽruü̃ yiĩü̃ca'.", pt: "Vou fazer uma companheira para ser a ajudante dele.", s: "lfb:2" },
    coragem: { tcn: "Yeuwa cuü̃ tá narüngü̃ẽẽ na tama cumuü̃", pt: "Jeová vai ajudar você a ter coragem.", s: "lff:22" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "rüngü̃ẽẽ", nome: "ajudar", ordemCurta: "Lembre: quem recebe a ajuda (cuü̃, tchoü̃, toü̃) vem ANTES do verbo.",
    dica: `Começos: <b>tcha</b> eu · <b>na</b> ele · <b>ta</b> nós · <b>na…gü</b> eles. Quem é ajudado vem antes: <span lang="tca"><b>cuü̃</b> narüngü̃ẽẽ</span> = ajuda você · <span lang="tca"><b>tchoü̃</b> narüngü̃ẽẽ</span> = me ajuda · <span lang="tca"><b>toü̃</b> rüngü̃ẽẽ!</span> = nos ajude!`,
    formas: [
      { f: "tcharüngü̃ẽẽ", pre: "tcha", quem: "eu", pt: "eu ajudo", fr: "pode" },
      { f: "narüngü̃ẽẽ", pre: "na", quem: "ele", pt: "ele ajuda", fr: "ele" },
      { f: "tarüngü̃ẽẽ", pre: "ta", quem: "nos", pt: "nós ajudamos", fr: "nos" },
      { f: "narüngü̃ẽẽgü", pre: "na", quem: "eles", pt: "eles ajudam", fr: "eles" }
    ] },
  licoes: [
    { t: "Posso ajudar?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Oferecer ajuda abre portas. Repare na palavrinha antes do verbo: ela diz QUEM recebe a ajuda (cuü̃ você, tchoü̃ eu, toü̃ nós)." },
      { k: "ouvir", fr: "pode" },
      { k: "ouvir", fr: "ele" },
      { k: "ouvir", fr: "me" },
      { k: "frases", frs: ["salve", "ajude"] },
      { k: "ouvirimg", frs: ["pode", "ele", "me"] }
    ] },
    { t: "O verbo ajudar", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "ele" },
      { k: "achar", fr: "pode" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "amigos" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -ruü̃: quem faz", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-ruü̃", cor: "#C2185B", regra: "-ruü̃ = quem faz (ou o que serve para fazer)", exReg: "ngü̃ẽẽ (ajudar) → ngü̃ẽẽ<b>ruü̃</b>: ajudante · dau (cuidar) → dau<b>ruü̃</b>: quem cuida, pastor",
        ex: [["ajudante", "ngü̃ẽẽruü̃"]] },
      { k: "pedacinho", suf: "-ruü̃", palavras: ["dau", "ngü̃ẽẽ", "we'"] },
      { k: "ouvir", fr: "ajudante" },
      { k: "gemeas", frs: ["salve", "ajude", "ele"] }
    ] },
    { t: "Jeová ajuda", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "preocupa", i: 3, cena: "A moradora conta: pediu ajuda a Deus. O que ela sente?" },
      { k: "trecho", v: "preocupa", i: 12, audio: 1, cena: "A publicadora pergunta como Deus ajuda. Escute." },
      { k: "ouvir", fr: "sempre" },
      { k: "frases", frs: ["estudo", "coragem"] },
      { k: "ouvirimg", frs: ["sempre", "estudo", "coragem"] }
    ] },
    { t: "Ajudar", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["eu"], ["voce"]], fr: "pode", tarefa: "Ofereça ajuda: em que eu posso ajudar você?", tiles: ["Ta'acüwa", "i", "cuü̃", "tcharüngü̃ẽẽü̃?"], extra: ["narüngü̃ẽẽ", "tchoü̃"] },
      { k: "montar", ideia: [["ele"], ["txt", "🤝"], ["voce"]], fr: "ele", tarefa: "Anime a pessoa: Jeová vai ajudar você também.", tiles: ["Ngẽmaãcü", "ta", "Yeuwa", "cuü̃", "narüngü̃ẽẽ", "tá."], extra: ["tchoü̃", "tarüngü̃ẽẽ"] },
      { k: "montar", ideia: [["nos"], ["txt", "🙏"]], fr: "ajude", tarefa: "Ore pedindo: Jesus, nos ajude!", tiles: ["Pa", "Ngetchutchu,", "toü̃", "rüngü̃ẽẽ!"], extra: ["tchoü̃", "cuü̃"] },
      { k: "conversa", quem: "Vizinha", cena: "A vizinha está passando por um problema.", obj: "oferecer ajuda e mostrar que Jeová ajuda.", abre: "a vizinha fala primeiro.", falas: [
        ["M", "Notürü nüma rü tama tchoü̃ narüngü̃ẽẽ.", "Mas ele não fez muito por mim."],
        ["P", "Nangetchaü̃ ngẽma.", "Puxa, que pena."],
        ["P", "Ta'acüwa i cuü̃ tcharüngü̃ẽẽü̃?", "Em que eu posso ajudar você?"],
        ["P", "Düca, Yeuwa guü̃guma nüü̃ narüngü̃ẽẽ i norü duü̃ü̃gü.", "Veja: Jeová sempre ajuda o seu povo."],
        ["P", "Ngẽmaãcü ta Yeuwa cuü̃ narüngü̃ẽẽ tá.", "Jeová vai ajudar você também."],
        ["M", "Moẽtchi.", "Muito obrigada."]
      ] },
      { k: "levar", frs: ["pode", "ele", "ajude"] }
    ] }
  ]
};

window.NOVAS.ler = {
  n: "Ler e estudar",
  fr: {
    sabe: { tcn: "Nüü̃ cucua' cuugütae i tagawa?", pt: "Você sabe ler em Ticuna?", fonte: "MAN" },
    facil: { tcn: "Cuü̃ nataucha cuugütae i tagawa?", pt: "É fácil para você ler em Ticuna?", fonte: "MAN" },
    eu: { tcn: "Taũma natchie. Tchaugütae.", pt: "Não tem problema. Eu leio.", fonte: "MAN" },
    leia: { tcn: "Name naugütae i nüíratchimaü̃.", pt: "Por favor, leia o primeiro parágrafo.", fonte: "MAN" },
    quem: { tcn: "Teé nawa naugütaetchaü̃?", pt: "Quem gostaria de ler?", fonte: "MAN" },
    boa: { tcn: "Nameẽtchi curü ugütae!", pt: "Muito boa a sua leitura!", fonte: "MAN" },
    obrigado: { tcn: "Moẽtchima i curü ugütaeca'.", pt: "Obrigado pela sua leitura.", fonte: "MAN" },
    gostar: { tcn: "Nhuãcü tá cuü̃ name na Tupanaarü Orewa cuugütae?", pt: "Como gostar de ler a Bíblia?", s: "lff:11" },
    comeco: { tcn: "Ngetá tá tchanaügü na Tupanaarü Orewa tchaugütae?", pt: "Por onde eu começo a ler a Bíblia?", s: "lff:11" },
    sempre: { tcn: "Ta'acü ngetü'üü̃güü̃ rü paü̃güü̃ narüngü̃ẽẽ i Tupanaarü Orewa naugütaegüetcha?", pt: "O que ajudou esses jovens a ler a Bíblia todo dia, sem parar?", s: "lff:11" },
    ensina: { tcn: "Nüü̃ tadau i ta'acü i Tupanaarü Ore tüü̃ nangu'ẽẽ.", pt: "Vamos ver o que a Bíblia ensina.", s: "lff:14" },
    nosensina: { tcn: "Ta'acü tá ngẽma tchoü̃ nangu'ẽẽ i Yeuwatchiga?", pt: "O que isso me ensina sobre Jeová?", s: "lff:11" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "ugütae", nome: "ler", ordemCurta: "Lembre: onde se lê (Tupanaarü Ore-wa) vem antes do verbo.",
    dica: `Começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele · <b>na…gü</b> eles. <span lang="tca">ugütae</span> sozinho é a leitura: <span lang="tca">curü ugütae</span> = a sua leitura. <span lang="tca">naugütae<b>tchaü̃</b></span> = quer ler.`,
    formas: [
      { f: "tchaugütae", pre: "tcha", quem: "eu", pt: "eu leio", fr: "eu" },
      { f: "cuugütae", pre: "cu", quem: "voce", pt: "você lê", fr: "sabe" },
      { f: "naugütae", pre: "na", quem: "ele", pt: "ele lê", fr: "leia" },
      { f: "naugütaegü", pre: "na", quem: "eles", pt: "eles leem", fr: "sempre" }
    ] },
  licoes: [
    { t: "Na hora do estudo", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "No estudo e na reunião a gente lê junto. Aqui estão as frases para pedir a leitura, agradecer e elogiar." },
      { k: "frases", frs: ["sabe", "facil", "eu"] },
      { k: "frases", frs: ["leia", "quem", "boa", "obrigado"] },
      { k: "ouvir", fr: "gostar" },
      { k: "ouvir", fr: "comeco" },
      { k: "ouvirimg", frs: ["gostar", "comeco", "sempre"] }
    ] },
    { t: "O verbo ler", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "gostar" },
      { k: "achar", fr: "comeco" },
      { k: "achar", fr: "eu" },
      { k: "achar", fr: "leia" },
      { k: "achar", fr: "sempre" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -etcha: sempre, sem parar", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-etcha", cor: "#00897B", regra: "-etcha = sempre, sem parar", exReg: "naugütaegü (eles leem) → naugütaegü<b>etcha</b>: leem sem parar · napu (chove) → napu<b>etcha</b>: chove sem parar",
        ex: [["sempre", "naugütaegüetcha"]] },
      { k: "pedacinho", suf: "-etcha", palavras: ["napu", "naugütaegü", "tchangema"] },
      { k: "ouvir", fr: "sempre" },
      { k: "gemeas", frs: ["gostar", "comeco", "sabe"] }
    ] },
    { t: "O que a Bíblia ensina", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "ensina" },
      { k: "ouvir", fr: "nosensina" },
      { k: "trecho", v: "sofrimento", i: 16, audio: 1, cena: "A publicadora lê o que a Bíblia mostra. Escute." },
      { k: "ouvirimg", frs: ["ensina", "nosensina", "gostar"] }
    ] },
    { t: "Ler e estudar", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "📖"]], fr: "sabe", tarefa: "Pergunte se a pessoa sabe ler em Ticuna.", tiles: ["Nüü̃", "cucua'", "cuugütae", "i", "tagawa?"], extra: ["tchaugütae", "Teé"] },
      { k: "montar", ideia: [["?"], ["txt", "📖"]], fr: "quem", tarefa: "No estudo em grupo, pergunte: quem gostaria de ler?", tiles: ["Teé", "nawa", "naugütaetchaü̃?"], extra: ["cuugütae", "Ta'acü"] },
      { k: "montar", ideia: [["txt", "👍"], ["txt", "📖"]], fr: "boa", tarefa: "Elogie: muito boa a sua leitura!", tiles: ["Nameẽtchi", "curü", "ugütae!"], extra: ["tchorü", "naugütae"] },
      { k: "montar", ideia: [["nos"], ["txt", "👀"], ["txt", "📖"]], fr: "ensina", tarefa: "Convide: vamos ver o que a Bíblia ensina.", tiles: ["Nüü̃", "tadau", "i", "ta'acü", "i", "Tupanaarü", "Ore", "tüü̃", "nangu'ẽẽ."], extra: ["cudau", "tchoü̃"] },
      { k: "conversa", quem: "Estudante", cena: "Começando o estudo com uma pessoa nova.", obj: "ver se ela lê em Ticuna e pedir a leitura.", abre: "pergunte se ela sabe ler em Ticuna.", falas: [
        ["P", "Nüü̃ cucua' cuugütae i tagawa?", "Você sabe ler em Ticuna?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Name naugütae i nüíratchimaü̃.", "Por favor, leia o primeiro parágrafo."],
        ["P", "Nameẽtchi curü ugütae!", "Muito boa a sua leitura!"],
        ["P", "Nüü̃ tadau i ta'acü i Tupanaarü Ore tüü̃ nangu'ẽẽ.", "Vamos ver o que a Bíblia ensina."],
        ["M", "Aicuma niĩ.", "Está bem."]
      ] },
      { k: "levar", frs: ["sabe", "quem", "boa"] }
    ] }
  ]
};

window.NOVAS.historia = {
  n: "Contar uma história da Bíblia",
  fr: {
    maus: { tcn: "Nínibecüã'gü rü poraãcü tchieü̃ naügüü̃.", pt: "As pessoas de Nínive eram muito más.", s: "lfb:54" },
    medo: { tcn: "Rü wapurüarü puracütanüü̃ rü poraãcü namuü̃ẽ.", pt: "Os marinheiros ficaram com muito medo.", s: "lfb:54" },
    culpa: { tcn: "Rü Yoná rü nüü̃ nhanagürü: — Tchaugagu niĩ i ngẽma.", pt: "Então Jonas disse: — A culpa é minha.", s: "lfb:54" },
    parou: { tcn: "Rü márwa Yonáü̃ nataegu, rü ínayatchaãtchi ga buanecü.", pt: "Jogaram Jonas no mar, e a tempestade parou.", s: "lfb:54" },
    tres: { tcn: "Yoná rü tamaepü' ga nguneü̃ rü yema tchoniãnüwa nayema.", pt: "Jonas ficou três dias dentro do peixe.", s: "lfb:54" },
    prometo: { tcn: "— Pa Yeuwa, cumaã tchauneta i guü̃gutáma cuga tchaĩnü, nhanagürü.", pt: "— Jeová, prometo que vou sempre te obedecer — disse ele.", s: "lfb:54" },
    sera: { tcn: "E'na ga Yoná rü natchiü̃wa naũ?", pt: "Será que Jonas voltou para casa?", s: "lfb:54" },
    nao: { tcn: "Tama niĩ.", pt: "Não.", s: "lfb:54" },
    dias: { tcn: "— Rü 40 i nguneü̃wa nangugu rü Yeuwa tá nayanaoẽẽ ya daa ĩane ya Nínibe, nhanagürü.", pt: "— Em 40 dias, Jeová vai destruir Nínive — disse ele.", s: "lfb:54" },
    licao: { tcn: "Ta'acü ya Yeuwa rü Yonáü̃ nangu'ẽẽtchaü̃?", pt: "Que lição Jeová queria ensinar para Jonas?", s: "lfb:54" },
    eles: { tcn: "— Tanawa'egü ya wüi ya ãẽ'gacü, nhanagürügü.", pt: "— Nós queremos um rei! — disseram eles.", s: "lfb:39" },
    eles2: { tcn: "Nhu'ma cumaã tanauegu na cuga taĩnüe tá, nhanagürügü.", pt: "Agora prometemos que vamos te obedecer — disseram eles.", s: "lfb:66" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "gürü", nome: "disse (no fim da fala de alguém)", ordemCurta: "Lembre: primeiro vem a fala, depois nhanagürü (disse ele).",
    dica: `Nas histórias, a fala vem primeiro e depois quem disse: <span lang="tca">— Tama niĩ, <b>nhanagürü</b>.</span> = — Não — disse ele. <b>nhanagürü</b> ele disse · <b>nhanagürügü</b> eles disseram. E repare no <span lang="tca">ga</span>: marca o que já passou (<span lang="tca">ga buanecü</span> = a tempestade daquela vez).`,
    formas: [
      { f: "nhanagürü", pre: "nhana", quem: "ele", pt: "ele disse", fr: "prometo" },
      { f: "nhanagürügü", pre: "nhana", quem: "eles", pt: "eles disseram", fr: "eles" }
    ] },
  licoes: [
    { t: "A história de Jonas", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Contar uma história da Bíblia é um jeito ótimo de conversar, com adultos e crianças. Ouça a história de Jonas, frase por frase." },
      { k: "ouvir", fr: "maus" },
      { k: "ouvir", fr: "medo" },
      { k: "ouvir", fr: "culpa" },
      { k: "ouvir", fr: "parou" },
      { k: "ouvir", fr: "tres" },
      { k: "ouvirimg", frs: ["maus", "medo", "tres"] }
    ] },
    { t: "Quem disse o quê", tipo: "UM VERBO", min: 6, passos: [
      { k: "achar", fr: "prometo" },
      { k: "achar", fr: "dias" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "eles2" },
      { k: "padrao" },
      { k: "quem", n: 2 },
      { k: "forma", n: 2 }
    ] },
    { t: "Pedacinho -gagu: por causa de", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-gagu", cor: "#8A8A12", regra: "-gagu = por causa de, por culpa de", exReg: "tchau (eu) → tchau<b>gagu</b>: por minha culpa · ngẽma → ngẽma<b>gagu</b>: por causa disso",
        ex: [["culpa", "Tchaugagu"]] },
      { k: "pedacinho", suf: "-gagu", palavras: ["ngẽma", "Tupana", "tchau"] },
      { k: "ouvir", fr: "culpa" },
      { k: "gemeas", frs: ["prometo", "eles", "eles2"] }
    ] },
    { t: "Perguntas sobre a história", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "frases", frs: ["sera", "nao", "licao"] },
      { k: "trecho", v: "jesus", i: 9, audio: 1, cena: "Uma pergunta sobre a vida de Jesus. Repare no ga: é passado." },
      { k: "trecho", v: "jesus", i: 7, cena: "A resposta: quem é Jesus?" },
      { k: "ouvirimg", frs: ["sera", "licao", "dias"] }
    ] },
    { t: "Contar uma história da Bíblia", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["txt", "🐋"], ["eu"], ["txt", "⚠️"]], fr: "culpa", tarefa: "Conte o que Jonas disse: a culpa é minha.", tiles: ["Rü", "Yoná", "rü", "nüü̃", "nhanagürü:", "—", "Tchaugagu", "niĩ", "i", "ngẽma."], extra: ["nhanagürügü", "Tama"] },
      { k: "montar", ideia: [["?"], ["txt", "🏠"]], fr: "sera", tarefa: "Pergunte à criança: será que Jonas voltou para casa?", tiles: ["E'na", "ga", "Yoná", "rü", "natchiü̃wa", "naũ?"], extra: ["Tama", "nayema"] },
      { k: "montar", ideia: [["nao"]], fr: "nao", tarefa: "Responda: não.", tiles: ["Tama", "niĩ."], extra: ["Aicuma", "Ngü̃"] },
      { k: "montar", ideia: [["?"], ["txt", "💡"]], fr: "licao", tarefa: "Pergunte: que lição Jeová queria ensinar para Jonas?", tiles: ["Ta'acü", "ya", "Yeuwa", "rü", "Yonáü̃", "nangu'ẽẽtchaü̃?"], extra: ["nhanagürü", "tchoü̃"] },
      { k: "conversa", quem: "Criança", cena: "Você conta a história de Jonas para uma criança.", obj: "contar a história e fazer perguntas.", abre: "comece: as pessoas de Nínive eram muito más.", falas: [
        ["P", "Nínibecüã'gü rü poraãcü tchieü̃ naügüü̃.", "As pessoas de Nínive eram muito más."],
        ["P", "Rü wapurüarü puracütanüü̃ rü poraãcü namuü̃ẽ.", "Os marinheiros ficaram com muito medo."],
        ["P", "Rü Yoná rü nüü̃ nhanagürü: — Tchaugagu niĩ i ngẽma.", "Então Jonas disse: — A culpa é minha."],
        ["P", "Yoná rü tamaepü' ga nguneü̃ rü yema tchoniãnüwa nayema.", "Jonas ficou três dias dentro do peixe."],
        ["P", "E'na ga Yoná rü natchiü̃wa naũ?", "Será que Jonas voltou para casa?"],
        ["M", "Tama niĩ.", "Não."],
        ["P", "Ta'acü ya Yeuwa rü Yonáü̃ nangu'ẽẽtchaü̃?", "Que lição Jeová queria ensinar para Jonas?"]
      ] },
      { k: "levar", frs: ["culpa", "sera", "licao"] }
    ] }
  ]
};

window.NOVAS.criacao = {
  n: "A criação e a natureza",
  fr: {
    criador: { tcn: "Tupana ya Yeuwa rü tüü̃ Ücü niĩ.", pt: "Jeová Deus é o nosso Criador.", s: "lfb:1" },
    tudo: { tcn: "Nüma rü nanaü i guü̃ma.", pt: "Ele fez tudo o que existe.", s: "lfb:1" },
    montes: { tcn: "Yicama nüma rü nanaü i ngẽma ma'pǘnegü, rü márgü rü natügü.", pt: "Aí ele fez as montanhas, os mares e os rios.", s: "lfb:1" },
    animais: { tcn: "Yicama Yeuwa rü nanaü i guü̃ma i naeü̃gü.", pt: "Depois, Jeová fez todos os animais.", s: "lfb:1" },
    gosta: { tcn: "Ta'acü i naeü̃ cuü̃ meü̃?", pt: "Qual é o animal de que você mais gosta?", s: "lfb:1" },
    vamos: { tcn: "Ngĩã tanaü i duü̃ü̃gü na nhama i Naanewa namaẽü̃ca'.", pt: "Vamos fazer pessoas para morar na Terra.", s: "lfb:1" },
    diferente: { tcn: "Ngẽma duü̃ü̃gü rü tama nhama naeü̃gürüü̃ niĩ.", pt: "Essas pessoas não seriam como os animais.", s: "lfb:1" },
    homem: { tcn: "Tupana rü waimüte'ewa nanaü ga yatü.", pt: "Deus pegou terra e fez o primeiro homem.", s: "lfb:2" },
    eu: { tcn: "Tchanaü tá i wüi i namücü na norü ngü̃ẽẽruü̃ yiĩü̃ca'.", pt: "Vou fazer uma companheira para ajudar o homem.", s: "lfb:2" },
    oque: { tcn: "Ta'acü naüü̃ ga Yeuwa?", pt: "Que coisas Jeová fez?", s: "lfb:1" },
    porque: { tcn: "Tü'cüü̃ Tupana nanaü i nhama i Naane?", pt: "Por que Deus criou a Terra?", s: "lff:6" },
    cordeiro: { tcn: "Tü'cüü̃ Juã́ũ nüü̃ niu na Ngetchutchu ya yimá Tupanaarü Carnéruacü niĩ?", pt: "Por que João disse que Jesus era o Cordeiro de Deus?", s: "lfb:74" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "naü", nome: "fazer, criar", ordemCurta: "Lembre: quem fez vem primeiro, depois o verbo, e o que foi feito vem no fim.",
    dica: `Começos: <b>tcha</b> eu · <b>na</b> ele · <b>ta</b> nós. <span lang="tca">Nüma rü <b>na</b>naü i guü̃ma</span> = ele fez tudo. <span lang="tca">Ngĩã <b>ta</b>naü</span> = vamos fazer. <span lang="tca">tá</span> depois = vai fazer.`,
    formas: [
      { f: "tchanaü", pre: "tcha", quem: "eu", pt: "eu faço", fr: "eu" },
      { f: "nanaü", pre: "na", quem: "ele", pt: "ele faz, fez", fr: "tudo" },
      { f: "tanaü", pre: "ta", quem: "nos", pt: "nós fazemos", fr: "vamos" }
    ] },
  licoes: [
    { t: "O céu, a terra e os animais", tipo: "PALAVRAS E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Falar da criação é um jeito fácil de começar uma conversa: todo mundo vê o céu, o rio e os animais. Primeiro, as palavras." },
      { k: "palavras", ws: ["daũ", "üacü", "ẽta", "natü", "naĩwa", "naane"] },
      { k: "palavras", ws: ["weri", "tchoni", "airu", "maicu", "tori", "yoca"] },
      { k: "qualimg", n: 5, ws: ["daũ", "üacü", "natü", "weri", "tchoni", "maicu", "tori"] },
      { k: "ouvir", fr: "criador" },
      { k: "ouvir", fr: "tudo" }
    ] },
    { t: "O verbo fazer", tipo: "UM VERBO", min: 7, passos: [
      { k: "ouvir", fr: "montes" },
      { k: "achar", fr: "montes" },
      { k: "achar", fr: "animais" },
      { k: "achar", fr: "vamos" },
      { k: "achar", fr: "eu" },
      { k: "achar", fr: "homem" },
      { k: "padrao" },
      { k: "quem", n: 3 },
      { k: "forma", n: 3 }
    ] },
    { t: "Pedacinho -ãcü: o filhote", tipo: "PEDACINHO E OUVIDO", min: 6, passos: [
      { k: "sufixo", suf: "-ãcü", cor: "#E0457B", regra: "-ãcü = filhote, pequeno", exReg: "weri (pássaro) → weri<b>ãcü</b>: passarinho · carneru (ovelha) → carneru<b>ãcü</b>: cordeiro",
        ex: [["cordeiro", "Carnéruacü"]] },
      { k: "palavras", ws: ["weri", "weriãcü", "carneru", "carneruãcü"] },
      { k: "pedacinho", suf: "-ãcü", palavras: ["weri", "carneru"] },
      { k: "ouvir", fr: "cordeiro" },
      { k: "gemeas", frs: ["tudo", "vamos", "eu"] }
    ] },
    { t: "Quem fez tudo isso?", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "diferente" },
      { k: "frases", frs: ["oque", "porque", "gosta"] },
      { k: "trecho", v: "sofrimento", i: 10, audio: 1, cena: "Uma pergunta que muita gente faz sobre Deus. Escute." },
      { k: "trecho", v: "sofrimento", i: 7, cena: "O morador fala do que Deus fez." },
      { k: "ouvirimg", frs: ["oque", "porque", "diferente"] }
    ] },
    { t: "A criação e a natureza", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🐒"]], fr: "gosta", tarefa: "Puxe conversa: qual animal você mais gosta?", tiles: ["Ta'acü", "i", "naeü̃", "cuü̃", "meü̃?"], extra: ["nanaü", "Teé"] },
      { k: "montar", ideia: [["foto", "img/b0/dau.jpg"], ["txt", "="], ["txt", "🙌"]], fr: "tudo", tarefa: "Diga: ele fez tudo o que existe.", tiles: ["Nüma", "rü", "nanaü", "i", "guü̃ma."], extra: ["tchanaü", "tanaü"] },
      { k: "montar", ideia: [["?"], ["txt", "🌎"]], fr: "porque", tarefa: "Pergunte: por que Deus criou a Terra?", tiles: ["Tü'cüü̃", "Tupana", "nanaü", "i", "nhama", "i", "Naane?"], extra: ["Ta'acü", "tanaü"] },
      { k: "montar", ideia: [["nos"], ["txt", "👑"]], fr: "criador", tarefa: "Diga: Jeová Deus é o nosso Criador.", tiles: ["Tupana", "ya", "Yeuwa", "rü", "tüü̃", "Ücü", "niĩ."], extra: ["nanaü", "cuü̃"] },
      { k: "conversa", quem: "Menino", cena: "Na beira do rio, você conversa com um menino que olha os pássaros.", obj: "falar dos animais e de quem fez tudo.", abre: "pergunte de que animal ele mais gosta.", falas: [
        ["P", "Ta'acü i naeü̃ cuü̃ meü̃?", "Qual é o animal de que você mais gosta?"],
        ["M", "Weri.", "Pássaro."],
        ["P", "Ta'acü naüü̃ ga Yeuwa?", "Que coisas Jeová fez?"],
        ["P", "Nüma rü nanaü i guü̃ma.", "Ele fez tudo o que existe."],
        ["P", "Tupana ya Yeuwa rü tüü̃ Ücü niĩ.", "Jeová Deus é o nosso Criador."],
        ["M", "Aicuma niĩ.", "É verdade."]
      ] },
      { k: "levar", frs: ["gosta", "tudo", "criador"] }
    ] }
  ]
};

window.NOVAS.nomedeus = {
  n: "Nomes e o nome de Deus",
  fr: {
    nome: { tcn: "Ta'acü niĩ i cuéga?", pt: "Qual é o seu nome?", fonte: "A5" },
    tupana: { tcn: "Ta'acü niĩ i Tupanaéga?", pt: "Qual é o nome de Deus?", s: "lff:4" },
    sabe: { tcn: "Cuma nüü̃ cucua' i Tupanaéga?", pt: "Você sabe o nome de Deus?", fonte: "MAN" },
    quer: { tcn: "Yeuwa nanawa'e na nüü̃ cucua' i naéga.", pt: "Jeová quer que você conheça o nome dele.", s: "lff:4" },
    santo: { tcn: "Pa Tonatü ya Daũgucü, üü̃necü niĩ i cuéga.", pt: "Pai nosso, que estás nos céus, santificado seja o teu nome.", s: "lfb:82" },
    orou: { tcn: "Ngetchutchu rü ta nayumüẽ naca' nanaüüneẽẽ ga Yeuwaéga.", pt: "Jesus também orou para que todos conhecessem o nome de Jeová.", s: "lfb:87" },
    adao: { tcn: "Yeuwa rü Adáü̃gu nanaüéga, rü nüna nanaã ga wüi ga puracü.", pt: "Jeová o chamou de Adão e lhe deu um trabalho.", s: "lfb:2" },
    ismael: { tcn: "Rü Ismaégu naüéga.", pt: "Ele se chamava Ismael.", s: "lfb:9" },
    risada: { tcn: "Ngẽma naéga i Itchaá nhaü̃tchiga niĩ ngienü.", pt: "O nome Isaque quer dizer “risada”.", s: "lfb:9" },
    jesus: { tcn: "Rü Ngetchutchugu tá cunaüéga.", pt: "Você vai chamá-lo de Jesus.", s: "lfb:69" },
    paulo: { tcn: "Yicama rü Pauru rü ta niĩ ga naéga.", pt: "Mais tarde, ele passou a se chamar Paulo.", s: "lfb:96" },
    verdadeiro: { tcn: "— Nhu'ma aicuma tchayaõü̃ rü Yeuwa niĩ ya aicuma Tupana iĩcü, nhanagürü.", pt: "— Agora eu sei que Jeová é o Deus verdadeiro — disse ele.", s: "lfb:51" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "üéga", nome: "dar nome, chamar", ordemCurta: "Lembre: o nome vem antes, com -gu (Ismaé-gu), e o verbo no fim.",
    dica: `<span lang="tca">éga</span> é o nome: <span lang="tca">cu<b>éga</b></span> seu nome · <span lang="tca">na<b>éga</b></span> o nome dele · <span lang="tca">Tupana<b>éga</b></span> o nome de Deus. Para dizer como alguém se chama: o nome + <b>-gu</b> + <span lang="tca">naüéga</span>: <span lang="tca">Ismaégu naüéga</span>.`,
    formas: [
      { f: "cunaüéga", pre: "cuna", quem: "voce", pt: "você dá o nome", fr: "jesus" },
      { f: "nanaüéga", pre: "nana", quem: "ele", pt: "ele dá o nome", fr: "adao" }
    ] },
  licoes: [
    { t: "Qual é o seu nome?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Perguntar o nome é o primeiro passo. E muita gente nunca ouviu que Deus tem um nome. Comece ouvindo." },
      { k: "frases", frs: ["nome", "sabe"] },
      { k: "ouvir", fr: "tupana" },
      { k: "ouvir", fr: "quer" },
      { k: "ouvir", fr: "santo" },
      { k: "ouvirimg", frs: ["tupana", "quer", "santo"] }
    ] },
    { t: "Como se chama", tipo: "UM VERBO", min: 6, passos: [
      { k: "ouvir", fr: "ismael" },
      { k: "achar", fr: "adao" },
      { k: "achar", fr: "jesus" },
      { k: "achar", fr: "ismael" },
      { k: "padrao" },
      { k: "quem", n: 2 },
      { k: "forma", n: 2 }
    ] },
    { t: "Pedacinho éga: o nome", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-éga", cor: "#6A1B9A", regra: "-éga = o nome de", exReg: "cu → cu<b>éga</b>: o seu nome · na → na<b>éga</b>: o nome dele · Yeuwa → Yeuwa<b>éga</b>: o nome de Jeová",
        ex: [["nome", "cuéga"], ["orou", "Yeuwaéga"], ["paulo", "naéga"]] },
      { k: "ouvir", fr: "risada" },
      { k: "ouvir", fr: "paulo" },
      { k: "gemeas", frs: ["adao", "jesus", "ismael"] }
    ] },
    { t: "O nome de Deus", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "governo", i: 6, audio: 1, cena: "O começo da oração que Jesus ensinou. Escute." },
      { k: "trecho", v: "governo", i: 8, cena: "Depois de ler a oração, a publicadora pergunta:" },
      { k: "ouvir", fr: "orou" },
      { k: "ouvir", fr: "verdadeiro" },
      { k: "ouvirimg", frs: ["orou", "verdadeiro", "santo"] }
    ] },
    { t: "Nomes e o nome de Deus", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🏷️"]], fr: "nome", tarefa: "Pergunte o nome da pessoa.", tiles: ["Ta'acü", "niĩ", "i", "cuéga?"], extra: ["naéga", "Teé"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🏷️ Deus"]], fr: "sabe", tarefa: "Pergunte se ela sabe o nome de Deus.", tiles: ["Cuma", "nüü̃", "cucua'", "i", "Tupanaéga?"], extra: ["cuéga", "tchacua'"] },
      { k: "montar", ideia: [["foto", "img/b0/dau.jpg"], ["txt", "💛"], ["voce"]], fr: "quer", tarefa: "Diga: Jeová quer que você conheça o nome dele.", tiles: ["Yeuwa", "nanawa'e", "na", "nüü̃", "cucua'", "i", "naéga."], extra: ["cuéga", "tchanawa'e"] },
      { k: "conversa", quem: "Moradora", cena: "Primeira conversa na porta.", obj: "perguntar o nome dela e falar do nome de Deus.", abre: "pergunte o nome dela.", falas: [
        ["P", "Ta'acü niĩ i cuéga?", "Qual é o seu nome?"],
        ["M", "Ána.", "Ana."],
        ["P", "Cuma nüü̃ cucua' i Tupanaéga?", "Você sabe o nome de Deus?"],
        ["M", "Tama nüü̃ tchacua'.", "Eu não sei."],
        ["P", "Pa Tonatü ya Daũgucü, üü̃necü niĩ i cuéga.", "Pai nosso, que estás nos céus, santificado seja o teu nome."],
        ["P", "Yeuwa nanawa'e na nüü̃ cucua' i naéga.", "Jeová quer que você conheça o nome dele."],
        ["M", "Aicuma niĩ.", "Que bom."]
      ] },
      { k: "levar", frs: ["nome", "sabe", "quer"] }
    ] }
  ]
};

window.NOVAS.esperanca = {
  n: "A morte e a esperança",
  fr: {
    lazaro: { tcn: "Látcharo rü marü nayu.", pt: "Lázaro morreu.", s: "lfb:86" },
    irmao: { tcn: "Pa Cori, yeguma tchi cuma cunuma'gu rü taũtchima nayu ga tchauene.", pt: "Senhor, se estivesse aqui, meu irmão não teria morrido.", s: "lfb:86" },
    levanta: { tcn: "Ngetchutchu wenaarü nanamaẽẽ ga Látcharo", pt: "Jesus faz Lázaro viver de novo", s: "lfb:86" },
    vive: { tcn: "Taṹ i pemuü̃ẽü̃! Ngetchutchu wenaarü namaü̃.", pt: "Não tenham medo! Jesus voltou a viver.", s: "lfb:91" },
    voce: { tcn: "Erü ngẽguma tá cunangõ'gu rü tá cuyu.", pt: "Se você comer, vai morrer.", s: "lfb:2" },
    voces: { tcn: "Taũtáma peyue.", pt: "Vocês não vão morrer.", s: "lfb:3" },
    nos: { tcn: "Pa Cori, rü tá tayue. Toü̃́ rüngü̃ẽẽ!", pt: "Senhor, nós vamos morrer! Nos ajude!", s: "lfb:84" },
    eles: { tcn: "Notürü yicama Noemí ngĩnegü rü ta nayue.", pt: "Depois, os dois filhos de Noemi também morreram.", s: "lfb:33" },
    ninguem: { tcn: "Taúema tida'awe, rü taũtáma tayue.", pt: "Ninguém vai ficar doente e ninguém vai morrer.", s: "lfb:103" },
    amados: { tcn: "Ngẽma duü̃ü̃gü i nüü̃ cungetchaü̃ i marü yueü̃ rü wenaarü tá namaẽ!", pt: "As pessoas que você ama e que morreram vão viver de novo!", s: "lff:30" },
    quem: { tcn: "Teé cunawa'e wenaarü nüü̃ cudau ínarüdagu?", pt: "Quem você gostaria de ver de novo na ressurreição?", s: "lff:30" },
    muitas: { tcn: "Muü̃tchi i duü̃ü̃gü wenaarü namaẽ tá!", pt: "Muitas pessoas vão viver de novo!", s: "lff:30" },
    mesmo: { tcn: "Rü yegumatama rü wenaarü meã nidauutchietü.", pt: "Naquele mesmo momento, ele voltou a enxergar.", s: "lfb:96" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "yu", nome: "morrer", ordemCurta: "Lembre: quem morre vem primeiro; tá (vai) e taũtáma (nunca vai) vêm antes do verbo.",
    dica: `Começos: <b>cu</b> você · <b>na</b> ele · <b>ta…e</b> nós · <b>pe…e</b> vocês · <b>na…e</b> eles. <span lang="tca">tá tayue</span> = vamos morrer · <span lang="tca">taũtáma tayue</span> = nunca vamos morrer. E <span lang="tca">wenaarü</span> = de novo: <span lang="tca">wenaarü namaü̃</span> = voltou a viver.`,
    formas: [
      { f: "cuyu", pre: "cu", quem: "voce", pt: "você morre", fr: "voce" },
      { f: "nayu", pre: "na", quem: "ele", pt: "ele morre", fr: "lazaro" },
      { f: "tayue", pre: "ta", quem: "nos", pt: "nós morremos", fr: "nos" },
      { f: "peyue", pre: "pe", quem: "voces", pt: "vocês morrem", fr: "voces" },
      { f: "nayue", pre: "na", quem: "eles", pt: "eles morrem", fr: "eles" }
    ] },
  licoes: [
    { t: "Lázaro voltou a viver", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Quase toda família perdeu alguém. Falar da esperança da Bíblia, com carinho, consola muito. Comece com a história de Lázaro." },
      { k: "ouvir", fr: "lazaro" },
      { k: "ouvir", fr: "irmao" },
      { k: "ouvir", fr: "levanta" },
      { k: "ouvir", fr: "vive" },
      { k: "ouvirimg", frs: ["lazaro", "levanta", "vive"] }
    ] },
    { t: "O verbo morrer", tipo: "UM VERBO", min: 7, passos: [
      { k: "achar", fr: "lazaro" },
      { k: "achar", fr: "voce" },
      { k: "achar", fr: "nos" },
      { k: "achar", fr: "voces" },
      { k: "achar", fr: "eles" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -tama: mesmo", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-tama", cor: "#8D6E63", regra: "-tama = mesmo, aquele mesmo", exReg: "yeguma (naquela hora) → yeguma<b>tama</b>: naquela mesma hora · ngẽma → ngẽma<b>tama</b>: isso mesmo",
        ex: [["mesmo", "yegumatama"]] },
      { k: "pedacinho", suf: "-tama", palavras: ["ngẽma", "tchama", "Yeuwa"] },
      { k: "ouvir", fr: "mesmo" },
      { k: "gemeas", frs: ["lazaro", "nos", "eles"] }
    ] },
    { t: "Vão viver de novo", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "ninguem" },
      { k: "ouvir", fr: "muitas" },
      { k: "trecho", v: "estudo", i: 6, audio: 1, cena: "Uma promessa da Bíblia. Escute." },
      { k: "trecho", v: "jesus", i: 9, cena: "Uma pergunta sobre a morte de Jesus." },
      { k: "frases", frs: ["amados", "quem"] },
      { k: "ouvirimg", frs: ["ninguem", "muitas", "amados"] }
    ] },
    { t: "A morte e a esperança", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["foto", "img/b0/natanuu.jpg"], ["txt", "💛"], ["txt", "🔁"]], fr: "amados", tarefa: "Console: as pessoas que você ama vão viver de novo!", tiles: ["Ngẽma", "duü̃ü̃gü", "i", "nüü̃", "cungetchaü̃", "i", "marü", "yueü̃", "rü", "wenaarü", "tá", "namaẽ!"], extra: ["nayu", "tayue"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "👀 🔁"]], fr: "quem", tarefa: "Pergunte quem ela gostaria de ver de novo.", tiles: ["Teé", "cunawa'e", "wenaarü", "nüü̃", "cudau", "ínarüdagu?"], extra: ["Ta'acü", "nayu"] },
      { k: "montar", ideia: [["nos"], ["nao"], ["txt", "⚰️"]], fr: "ninguem", tarefa: "Diga a promessa: ninguém vai ficar doente nem morrer.", tiles: ["Taúema", "tida'awe,", "rü", "taũtáma", "tayue."], extra: ["peyue", "nayu"] },
      { k: "conversa", quem: "Vizinha", cena: "Vocês leram a história de Lázaro. A vizinha perdeu o pai há pouco tempo.", obj: "consolar com a promessa da ressurreição.", abre: "diga que as pessoas que ela ama vão viver de novo.", falas: [
        ["P", "Ngẽma duü̃ü̃gü i nüü̃ cungetchaü̃ i marü yueü̃ rü wenaarü tá namaẽ!", "As pessoas que você ama vão viver de novo!"],
        ["P", "Teé cunawa'e wenaarü nüü̃ cudau ínarüdagu?", "Quem você gostaria de ver de novo?"],
        ["M", "Tchaunatü.", "Meu pai."],
        ["P", "Muü̃tchi i duü̃ü̃gü wenaarü namaẽ tá!", "Muitas pessoas vão viver de novo!"],
        ["P", "Taúema tida'awe, rü taũtáma tayue.", "Ninguém vai ficar doente e ninguém vai morrer."],
        ["M", "Moẽtchi.", "Obrigada."]
      ] },
      { k: "levar", frs: ["amados", "quem", "ninguem"] }
    ] }
  ]
};

window.NOVAS.amigos = {
  n: "Amigos",
  fr: {
    quer: { tcn: "Yeuwa nanawa'e na namücü quiĩü̃.", pt: "Jeová quer que você seja amigo dele.", s: "lff:8" },
    acheguem: { tcn: "Tupanana pengaicamagü! Rü nüma rü tá ta pena nangaicama.", pt: "Acheguem-se a Deus, e ele se achegará a vocês.", s: "lff:8" },
    nos: { tcn: "Ngẽmaca', Tupanana tangaicama.", pt: "Assim, nós nos aproximamos dele.", s: "lff:8" },
    melhor: { tcn: "Tü'cüü̃ yeera nameẽtchi na Yeuwamücü quiĩ?", pt: "Por que Jeová é o melhor amigo que você pode ter?", s: "lff:8" },
    gosta: { tcn: "Ta'acü cuü̃ name na cumücügü cuca' naüü̃?", pt: "O que você gosta que seus amigos façam por você?", s: "lff:8" },
    verdade: { tcn: "Rü aicuma cumücü iĩü̃, rü guü̃gu cuü̃ narüngü̃ẽẽ tá.", pt: "Um amigo de verdade sempre vai ajudar você.", s: "lff:8" },
    meus: { tcn: "Pema rü tchamücügü piĩgü.", pt: "Vocês são meus amigos.", s: "lfb:87" },
    jonata: { tcn: "Cunawa'e i wüi i aicumaü̃ cumücü nhama Yonatáü̃rüü̃?", pt: "Você gostaria de ter um amigo de verdade como Jônatas?", s: "lfb:42" },
    grandes: { tcn: "Yonatáü̃ rü Dawímücü nügü niĩẽẽ.", pt: "Jônatas e Davi ficaram grandes amigos.", s: "lfb:42" },
    irmao: { tcn: "Nangema i tamücügü i aicuma tüü̃ ngetchaü̃güü̃ taenearü yeera.", pt: "Há amigos que nos amam mais do que um irmão.", s: "lfb:33" },
    sempre: { tcn: "Ngẽmaãcü guü̃gutáma namaã cuãmücü tá!", pt: "Assim, você vai ser amigo dele para sempre!", s: "lfb:103" },
    doente: { tcn: "Pa Cori, cumücü i Látcharo rü nida'awe.", pt: "Senhor, seu amigo Lázaro está doente.", s: "lfb:86" }
  },
  palavras: {},
  volta: ["amücü"],
  verbo: { raiz: "ngaicama", nome: "chegar perto, aproximar-se", ordemCurta: "Lembre: de quem se chega perto vem antes, com -na (Tupana-na); o verbo no fim.",
    dica: `Começos: <b>na</b> ele · <b>ta</b> nós · <b>pe…gü</b> vocês. <span lang="tca">Tupana<b>na</b> tangaicama</span> = nos aproximamos de Deus. <span lang="tca">pena nangaicama</span> = ele se aproxima de vocês.`,
    formas: [
      { f: "nangaicama", pre: "na", quem: "ele", pt: "ele se aproxima", fr: "acheguem" },
      { f: "tangaicama", pre: "ta", quem: "nos", pt: "nós nos aproximamos", fr: "nos" },
      { f: "pengaicamagü", pre: "pe", quem: "voces", pt: "vocês se aproximam", fr: "acheguem" }
    ] },
  licoes: [
    { t: "Um amigo de verdade", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Amizade é um assunto que todo mundo entende. E a Bíblia diz que dá para ser amigo de Deus. Comece ouvindo." },
      { k: "ouvir", fr: "verdade" },
      { k: "ouvir", fr: "quer" },
      { k: "ouvir", fr: "meus" },
      { k: "frases", frs: ["gosta", "melhor"] },
      { k: "ouvirimg", frs: ["verdade", "quer", "meus"] }
    ] },
    { t: "Chegar perto", tipo: "UM VERBO", min: 6, passos: [
      { k: "ouvir", fr: "acheguem" },
      { k: "achar", fr: "acheguem" },
      { k: "achar", fr: "nos" },
      { k: "padrao" },
      { k: "quem", n: 3 },
      { k: "forma", n: 3 }
    ] },
    { t: "Meu amigo, seu amigo", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "mücü", cor: "#1F9D6B", regra: "-mücü = amigo de (o começo diz de quem)", exReg: "<b>tcha</b>mücü meu amigo · <b>cu</b>mücü seu amigo · <b>na</b>mücü amigo dele · <b>ta</b>mücügü nossos amigos",
        ex: [["meus", "tchamücügü"], ["doente", "cumücü"], ["quer", "namücü"], ["irmao", "tamücügü"]] },
      { k: "ouvir", fr: "grandes" },
      { k: "ouvir", fr: "jonata" },
      { k: "ouvirimg", frs: ["meus", "doente", "irmao"] }
    ] },
    { t: "Amigo de Deus", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "trecho", v: "biblia2", i: 2, audio: 1, cena: "O que tem na Bíblia? Escute." },
      { k: "trecho", v: "biblia2", i: 9, cena: "O que o morador responde?" },
      { k: "ouvir", fr: "sempre" },
      { k: "ouvir", fr: "irmao" },
      { k: "ouvirimg", frs: ["sempre", "irmao", "melhor"] }
    ] },
    { t: "Amigos", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["foto", "img/b0/amucu.jpg"]], fr: "gosta", tarefa: "Pergunte o que ela gosta que os amigos façam por ela.", tiles: ["Ta'acü", "cuü̃", "name", "na", "cumücügü", "cuca'", "naüü̃?"], extra: ["tchamücügü", "Teé"] },
      { k: "montar", ideia: [["foto", "img/b0/amucu.jpg"], ["txt", "🤝"]], fr: "verdade", tarefa: "Diga: um amigo de verdade sempre vai ajudar você.", tiles: ["Rü", "aicuma", "cumücü", "iĩü̃,", "rü", "guü̃gu", "cuü̃", "narüngü̃ẽẽ", "tá."], extra: ["namücü", "tchoü̃"] },
      { k: "montar", ideia: [["voces"], ["txt", "➡️"], ["foto", "img/b0/dau.jpg"]], fr: "acheguem", tarefa: "Leia o conselho: acheguem-se a Deus, e ele se achegará a vocês.", tiles: ["Tupanana", "pengaicamagü!", "Rü", "nüma", "rü", "tá", "ta", "pena", "nangaicama."], extra: ["tangaicama", "cuna"] },
      { k: "conversa", quem: "Jovem", cena: "Um jovem conta que se sente sozinho.", obj: "falar de amizade e mostrar que Jeová quer ser amigo dele.", abre: "pergunte o que ele gosta que os amigos façam.", falas: [
        ["P", "Ta'acü cuü̃ name na cumücügü cuca' naüü̃?", "O que você gosta que seus amigos façam por você?"],
        ["M", "Tchoü̃ narüngü̃ẽẽ.", "Que me ajudem."],
        ["P", "Rü aicuma cumücü iĩü̃, rü guü̃gu cuü̃ narüngü̃ẽẽ tá.", "Um amigo de verdade sempre vai ajudar você."],
        ["P", "Yeuwa nanawa'e na namücü quiĩü̃.", "Jeová quer que você seja amigo dele."],
        ["M", "Aicuma niĩ?", "É mesmo?"],
        ["P", "Tupanana pengaicamagü! Rü nüma rü tá ta pena nangaicama.", "Acheguem-se a Deus, e ele se achegará a vocês."]
      ] },
      { k: "levar", frs: ["gosta", "verdade", "quer"] }
    ] }
  ]
};

window.NOVAS.comer = {
  n: "Comer e beber",
  fr: {
    jacomeu: { tcn: "Marü cutchibü?", pt: "Já comeu?", fonte: "MAN" },
    vai: { tcn: "Ta'acü tá cutchibü?", pt: "O que você vai comer?", fonte: "MAN" },
    gosta: { tcn: "Cuü̃ natchi?", pt: "Você gosta (dessa comida)?", fonte: "MAN" },
    gosto: { tcn: "Tchoü̃ natchi.", pt: "Eu gosto (dessa comida).", fonte: "MAN" },
    cafe: { tcn: "Ta'acümaã cudue?", pt: "O que você comeu no café da manhã?", fonte: "MAN" },
    elias: { tcn: "Ería rü ínarüda rü natchibü rü naae rü yemawena rü wenaarü nape.", pt: "Elias levantou, comeu, bebeu e depois dormiu de novo.", s: "lfb:47" },
    levanta: { tcn: "— Írüda rü natchibü, nhanagürü.", pt: "— Levante e coma — disse o anjo.", s: "lfb:47" },
    eles: { tcn: "Guü̃ma ga yema 5 mil arü yeera ga duü̃ü̃gü rü meama natchibüe.", pt: "Mais de 5 mil pessoas comeram até ficar satisfeitas.", s: "lfb:83" },
    naoquer: { tcn: "Notürü Acábi rü poraãcü nanu rü ngẽmaca' tama natchibütchaü̃.", pt: "Acabe ficou tão bravo que não quis comer.", s: "lfb:49" },
    eu: { tcn: "Tchatchibütchaü̃mare i nhu'ma.", pt: "Agora eu só quero comer.", s: "lfb:12" },
    orou: { tcn: "Naũpa nangõ'güü̃ rü yema yatü nayumüẽ.", pt: "Antes de comerem, o homem fez uma oração.", s: "lfb:91" },
    fruta: { tcn: "Notürü nangema i wüi i nanetü rü taũtáma cunangõ' i norü o.", pt: "Mas tem uma árvore: a fruta dela você não pode comer.", s: "lfb:2" }
  },
  palavras: {},
  volta: ["deá", "tchoni", "ota", "woca"],
  verbo: { raiz: "tchibü", nome: "comer", ordemCurta: "Lembre: marü (já) e tá (vai) vêm antes do verbo; a pergunta (Ta'acü) vem primeiro.",
    dica: `Começos: <b>tcha</b> eu · <b>cu</b> você · <b>na</b> ele · <b>na…e</b> eles. <span lang="tca">Marü cutchibü?</span> = já comeu? · <span lang="tca">tama natchibü<b>tchaü̃</b></span> = não quis comer. Para gostar de comida: <span lang="tca">Tchoü̃ natchi</span> = eu gosto.`,
    formas: [
      { f: "tchatchibü", pre: "tcha", quem: "eu", pt: "eu como", fr: "eu" },
      { f: "cutchibü", pre: "cu", quem: "voce", pt: "você come", fr: "jacomeu" },
      { f: "natchibü", pre: "na", quem: "ele", pt: "ele come", fr: "elias" },
      { f: "natchibüe", pre: "na", quem: "eles", pt: "eles comem", fr: "eles" }
    ] },
  licoes: [
    { t: "Já comeu?", tipo: "FRASES E PALAVRAS", min: 6, passos: [
      { k: "intro", txt: "Na casa de alguém, a conversa quase sempre passa pela comida. Aqui estão as perguntas do dia a dia." },
      { k: "frases", frs: ["jacomeu", "vai", "cafe"] },
      { k: "frases", frs: ["gosta", "gosto"] },
      { k: "palavras", ws: ["deá", "tchoni", "ota", "woca"] },
      { k: "qualimg", n: 4, ws: ["deá", "tchoni", "ota", "woca"] }
    ] },
    { t: "O verbo comer", tipo: "UM VERBO", min: 7, passos: [
      { k: "ouvir", fr: "elias" },
      { k: "achar", fr: "elias" },
      { k: "achar", fr: "eles" },
      { k: "achar", fr: "levanta" },
      { k: "achar", fr: "jacomeu" },
      { k: "padrao" },
      { k: "quem", n: 4 },
      { k: "forma", n: 4 }
    ] },
    { t: "Pedacinho -mare: só", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-mare", cor: "#689F38", regra: "-mare = só, apenas, nada mais", exReg: "tchatchibütchaü̃ (quero comer) → tchatchibütchaü̃<b>mare</b>: só quero comer · deá → deá<b>mare</b>: só água",
        ex: [["eu", "Tchatchibütchaü̃mare"]] },
      { k: "pedacinho", suf: "-mare", palavras: ["deá", "tchiĩ", "duü̃ü̃gü"] },
      { k: "ouvir", fr: "eu" },
      { k: "ouvir", fr: "naoquer" },
      { k: "gemeas", frs: ["elias", "eles", "naoquer"] }
    ] },
    { t: "Antes de comer", tipo: "OUVIDO", min: 5, passos: [
      { k: "ouvir", fr: "orou" },
      { k: "ouvir", fr: "fruta" },
      { k: "ouvirimg", frs: ["orou", "fruta", "eles"] }
    ] },
    { t: "Comer e beber", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🍽️"]], fr: "jacomeu", tarefa: "Pergunte: já comeu?", tiles: ["Marü", "cutchibü?"], extra: ["natchibü", "tá"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "🍽️ ⏭️"]], fr: "vai", tarefa: "Pergunte: o que você vai comer?", tiles: ["Ta'acü", "tá", "cutchibü?"], extra: ["Marü", "tchatchibü"] },
      { k: "montar", ideia: [["eu"], ["txt", "😋"]], fr: "gosto", tarefa: "Experimentou a comida: diga que gosta.", tiles: ["Tchoü̃", "natchi."], extra: ["Cuü̃", "tama"] },
      { k: "conversa", quem: "Dona da casa", cena: "Você chega para o estudo na hora do almoço.", obj: "conversar sobre a comida com educação.", abre: "a dona da casa pergunta primeiro.", falas: [
        ["M", "Marü cutchibü?", "Já comeu?"],
        ["P", "Tama.", "Não."],
        ["M", "Cuü̃ natchi?", "Você gosta (dessa comida)?"],
        ["P", "Tchoü̃ natchi.", "Eu gosto."],
        ["P", "Moẽtchi.", "Obrigado."],
        ["P", "Ta'acü tá cutchibü?", "E você, o que vai comer?"]
      ] },
      { k: "levar", frs: ["jacomeu", "vai", "gosto"] }
    ] }
  ]
};

window.NOVAS.tempo = {
  n: "O tempo: chuva, sol e vento",
  fr: {
    vai: { tcn: "E'na tá napu?", pt: "Será que vai chover?", fonte: "MAN" },
    todos: { tcn: "Guü̃ma namé?", pt: "Todos (da família) estão bem?", fonte: "MAN" },
    comecou: { tcn: "Rü inaügü ga pucü.", pt: "E então começou a chover.", s: "lfb:6" },
    quarenta: { tcn: "Rü 40 ga nguneü̃ rü 40 ga tchütaü̃ napuetcha, yicama nangupetü.", pt: "Choveu 40 dias e 40 noites, e depois parou.", s: "lfb:6" },
    nao: { tcn: "Rü tamaepü' ga taunecü tama napu.", pt: "E por três anos não choveu.", s: "lfb:46" },
    vindo: { tcn: "— Marü ínangutchaü̃ i pucü.", pt: "— Uma chuva forte está vindo.", s: "lfb:46" },
    durante: { tcn: "Rü yegumayane rü nanaẽãtchiane, rü nibua, rü taütchicü ga pucü ínangu.", pt: "Enquanto isso, o céu escureceu, o vento soprou e veio uma chuva forte.", s: "lfb:46" },
    manda: { tcn: "Ngetchutchu rü ta namaã nacuá ga buanecü rü pucü.", pt: "Jesus também mandava no vento e na chuva.", s: "lfb:84" },
    obedecem: { tcn: "Ngẽma buanecü rü yuape rü naga naĩnüeü̃!", pt: "Até o vento e o mar fazem o que ele manda!", s: "lfb:84" }
  },
  palavras: {},
  volta: ["üacü", "pucü", "buanecü", "daũ", "gaũné", "naiané", "pa'mama", "yauanecü", "tchütacü"],
  verbo: { raiz: "pu", nome: "chover", ordemCurta: "Lembre: tá (vai) e tama (não) vêm antes do verbo.",
    dica: `<span lang="tca">napu</span> = chove · <span lang="tca">tá napu</span> = vai chover · <span lang="tca">tama napu</span> = não chove · <span lang="tca">napu<b>etcha</b></span> = chove sem parar. A chuva em si é <span lang="tca">pucü</span>.`,
    formas: [
      { f: "napu", pre: "na", quem: "ele", pt: "chove", fr: "vai" }
    ] },
  licoes: [
    { t: "Sol, chuva e vento", tipo: "PALAVRAS", min: 6, passos: [
      { k: "intro", txt: "Falar do tempo é o jeito mais fácil de puxar conversa na porta. Primeiro, as palavras do céu e do dia." },
      { k: "palavras", ws: ["üacü", "pucü", "buanecü", "daũ"] },
      { k: "palavras", ws: ["gaũné", "naiané", "pa'mama", "yauanecü", "tchütacü"] },
      { k: "qualimg", n: 5, ws: ["üacü", "pucü", "buanecü", "gaũné", "naiané", "tchütacü"] },
      { k: "frases", frs: ["vai", "todos"] }
    ] },
    { t: "Vai chover?", tipo: "UM VERBO", min: 5, passos: [
      { k: "ouvir", fr: "comecou" },
      { k: "ouvir", fr: "quarenta" },
      { k: "achar", fr: "quarenta" },
      { k: "achar", fr: "nao" },
      { k: "achar", fr: "vai" },
      { k: "ouvirimg", frs: ["comecou", "quarenta", "nao"] }
    ] },
    { t: "Pedacinho -yane: enquanto", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-yane", cor: "#EF6C00", regra: "-yane = durante, enquanto", exReg: "yeguma (naquela hora) → yeguma<b>yane</b>: enquanto isso · taunecügü (anos) → taunecügü<b>yane</b>: durante anos",
        ex: [["durante", "yegumayane"]] },
      { k: "pedacinho", suf: "-yane", palavras: ["taunecügü", "nguneü̃gu", "naĩ"] },
      { k: "ouvir", fr: "vindo" },
      { k: "ouvir", fr: "durante" }
    ] },
    { t: "Quem manda no vento", tipo: "OUVIDO", min: 5, passos: [
      { k: "ouvir", fr: "manda" },
      { k: "ouvir", fr: "obedecem" },
      { k: "ouvirimg", frs: ["manda", "obedecem", "vindo"] }
    ] },
    { t: "O tempo: chuva, sol e vento", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["foto", "img/b0/napuu.jpg"]], fr: "vai", tarefa: "Olhe o céu e pergunte: será que vai chover?", tiles: ["E'na", "tá", "napu?"], extra: ["tama", "pucü"] },
      { k: "montar", ideia: [["?"], ["foto", "img/b0/natanuu.jpg"], ["txt", "👍"]], fr: "todos", tarefa: "Pergunte se a família está bem.", tiles: ["Guü̃ma", "namé?"], extra: ["napu", "Tama"] },
      { k: "montar", ideia: [["nao"], ["foto", "img/b0/napuu.jpg"], ["txt", "3 anos"]], fr: "nao", tarefa: "Conte da história de Elias: por três anos não choveu.", tiles: ["Rü", "tamaepü'", "ga", "taunecü", "tama", "napu."], extra: ["tá", "pucü"] },
      { k: "conversa", quem: "Vizinho", cena: "Você passa pela casa do vizinho numa tarde nublada.", obj: "puxar conversa sobre o tempo e a família.", abre: "pergunte se vai chover.", falas: [
        ["P", "E'na tá napu?", "Será que vai chover?"],
        ["M", "Ngü̃.", "Sim."],
        ["P", "Guü̃ma namé?", "Todos estão bem?"],
        ["M", "Ngü̃. Moẽtchi.", "Sim. Obrigado."],
        ["P", "Ngetchutchu rü ta namaã nacuá ga buanecü rü pucü.", "Sabia que Jesus mandava no vento e na chuva?"]
      ] },
      { k: "levar", frs: ["vai", "todos", "manda"] }
    ] }
  ]
};

window.NOVAS.estudar = {
  n: "Estudar a Bíblia",
  fr: {
    vamos: { tcn: "Ngĩã naca' tangúe?", pt: "Vamos estudar?", fonte: "MAN" },
    alguem: { tcn: "Nüü̃ cucua' teé Tupanaarü Oreca' nanguetchaü̃?", pt: "Você conhece alguém que gostaria de estudar a Bíblia?", fonte: "MAN" },
    oque: { tcn: "Ta'acü tá nawa icua'güü̃?", pt: "O que vamos aprender?", fonte: "MAN" },
    conselhos: { tcn: "Tupanaarü Orewa nangẽma meẽtchi ucu'ẽgü.", pt: "A Bíblia tem bons conselhos.", fonte: "MAN" },
    paragrafo: { tcn: "to natchimaü̃", pt: "o próximo parágrafo", fonte: "MAN" },
    porque: { tcn: "Tü'cüü̃ i Yeuwaarü Orearü Uruü̃gümaã i Tupanaarü Ore cungu'?", pt: "Por que você estuda a Bíblia com as Testemunhas de Jeová?", s: "lff:12" },
    importante: { tcn: "Tü'cüü̃ nameẽtchima i Tupanarü Oreca' ingu'?", pt: "Por que estudar a Bíblia é tão importante?", s: "lff:12" },
    continuar: { tcn: "Ta'acü tá cuü̃ narüngü̃ẽẽ na Tupanaarü Oreca' cungu'ama?", pt: "O que vai ajudar você a continuar estudando a Bíblia?", s: "lff:12" },
    jesus: { tcn: "Toü̃ name na Ngetchutchutchiga tangu'gü", pt: "Aprender sobre Jesus é muito bom para nós.", s: "lff:15" },
    reunioes: { tcn: "Rü ta'acü tá naca' cungu' i tórü ngutaque'egüwa?", pt: "E o que você vai aprender nas nossas reuniões?", s: "lff:10" },
    dificil: { tcn: "Rü nagutcha i Tupanaarü Ore nangu' erü tchapuracüü̃tchi rü tchipa'ü̃tchi.", pt: "Estudar a Bíblia é difícil: trabalho muito e fico muito cansado.", s: "lff:11" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "ngu'", nome: "estudar, aprender", ordemCurta: "Lembre: o que se estuda vem antes, com -ca' (Tupanaarü Ore-ca'); o verbo fica no fim.",
    dica: `Começos: <b>cu</b> você · <b>ta…gü</b> nós · <b>i</b> a gente (geral). <span lang="tca">Tupanaarü Ore<b>ca'</b> cungu'</span> = você estuda a Bíblia. <span lang="tca">Ngetchutchutchiga tangu'gü</span> = aprendemos sobre Jesus.`,
    formas: [
      { f: "cungu'", pre: "cu", quem: "voce", pt: "você estuda", fr: "reunioes" },
      { f: "tangu'gü", pre: "ta", quem: "nos", pt: "nós estudamos", fr: "jesus" }
    ] },
  licoes: [
    { t: "Vamos estudar?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Convidar para estudar e conduzir o estudo: aqui estão as frases que você vai usar toda semana." },
      { k: "frases", frs: ["vamos", "oque", "conselhos"] },
      { k: "ouvir", fr: "porque" },
      { k: "ouvir", fr: "importante" },
      { k: "ouvirimg", frs: ["porque", "importante", "jesus"] }
    ] },
    { t: "O verbo estudar", tipo: "UM VERBO", min: 6, passos: [
      { k: "ouvir", fr: "jesus" },
      { k: "achar", fr: "porque" },
      { k: "achar", fr: "reunioes" },
      { k: "achar", fr: "jesus" },
      { k: "achar", fr: "continuar" },
      { k: "padrao" },
      { k: "quem", n: 2 },
      { k: "forma", n: 2 }
    ] },
    { t: "Quando fica difícil", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "dificil" },
      { k: "ouvir", fr: "continuar" },
      { k: "trecho", v: "biblia1", i: 3, audio: 1, cena: "A publicadora convida a ver o que a Bíblia diz. Escute." },
      { k: "trecho", v: "estudo", i: 8, cena: "Ela ofereceu um estudo. O que a moradora responde?" },
      { k: "gemeas", frs: ["reunioes", "jesus", "porque"] }
    ] },
    { t: "Convidar outras pessoas", tipo: "FRASES", min: 4, passos: [
      { k: "frases", frs: ["alguem", "paragrafo"] },
      { k: "ouvir", fr: "reunioes" },
      { k: "ouvirimg", frs: ["reunioes", "continuar", "dificil"] }
    ] },
    { t: "Estudar a Bíblia", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["nos"], ["foto", "img/b0/tupanaaruore.jpg"], ["?"]], fr: "vamos", tarefa: "Convide: vamos estudar?", tiles: ["Ngĩã", "naca'", "tangúe?"], extra: ["cungu'", "Tama"] },
      { k: "montar", ideia: [["?"], ["nos"], ["txt", "💡"]], fr: "oque", tarefa: "Comece o estudo: o que vamos aprender?", tiles: ["Ta'acü", "tá", "nawa", "icua'güü̃?"], extra: ["cucua'", "Teé"] },
      { k: "montar", ideia: [["foto", "img/b0/tupanaaruore.jpg"], ["txt", "👍"]], fr: "conselhos", tarefa: "Diga: a Bíblia tem bons conselhos.", tiles: ["Tupanaarü", "Orewa", "nangẽma", "meẽtchi", "ucu'ẽgü."], extra: ["tchieü̃", "tama"] },
      { k: "montar", ideia: [["?"], ["voce"], ["txt", "👤"], ["foto", "img/b0/tupanaaruore.jpg"]], fr: "alguem", tarefa: "No fim, pergunte se ela conhece alguém que gostaria de estudar.", tiles: ["Nüü̃", "cucua'", "teé", "Tupanaarü", "Oreca'", "nanguetchaü̃?"], extra: ["tangu'gü", "Ta'acü"] },
      { k: "conversa", quem: "Moradora", cena: "Segunda visita. A moradora gostou da conversa sobre a Bíblia.", obj: "convidar para estudar e começar.", abre: "convide para estudar.", falas: [
        ["P", "Ngĩã naca' tangúe?", "Vamos estudar?"],
        ["M", "Tchanawa'e.", "Eu gostaria muito."],
        ["P", "Ü̃pa, ngĩã tayumüẽ.", "Antes, vamos orar."],
        ["P", "Ta'acü tá nawa icua'güü̃?", "O que vamos aprender?"],
        ["P", "Tupanaarü Orewa nangẽma meẽtchi ucu'ẽgü.", "A Bíblia tem bons conselhos."],
        ["M", "Aicuma niĩ.", "É verdade."],
        ["P", "Nüü̃ cucua' teé Tupanaarü Oreca' nanguetchaü̃?", "Você conhece alguém que gostaria de estudar?"]
      ] },
      { k: "levar", frs: ["vamos", "oque", "alguem"] }
    ] }
  ]
};

window.NOVAS.contar = {
  n: "Contar o que aconteceu",
  fr: {
    novidades: { tcn: "Marü nhunhaü̃ i ngẽma?", pt: "Quais são as novidades?", s: "lff:22" },
    semana: { tcn: "Nhaa yüügu rü nüü̃ tchacua'ü̃ wüi meü̃ i ore.", pt: "Essa semana eu aprendi uma coisa boa.", s: "lff:22" },
    todos: { tcn: "Name niĩ na guãma nüü̃ cua'ü̃ i ngẽmatchiga!", pt: "Todo mundo devia saber disso!", s: "lff:22" },
    vimos: { tcn: "Erü toma rü tauacüma nüü̃ tarüoe na nüü̃ tiuü̃ ga yema nüü̃ tadaugüü̃ rü nüü̃ taĩnüẽü̃.", pt: "Não podemos parar de falar do que vimos e ouvimos.", s: "lff:22" },
    horas: { tcn: "Rü tamaepü' ngoragüwena ngĩpatawa tchangu'.", pt: "Três horas depois, bati na porta dela.", s: "lff:21" },
    jafoi: { tcn: "Cuma marü nhaa ngutaque'egüwa cuũ?", pt: "Você já foi a uma dessas reuniões?", s: "lff:21" },
    depois: { tcn: "Rü ngẽmawena ta'acü nangupetüü̃?", pt: "E depois, o que aconteceu?", s: "lfb:1" },
    mundo: { tcn: "Guü̃guma tchieü̃ nangupetü i naanewa.", pt: "Sempre tem coisa ruim acontecendo no mundo.", fonte: "jw.org" },
    orei: { tcn: "Tchorü yumüẽwa Yeuwaca' itchaca na tama tchamuü̃ca'", pt: "Na minha oração, pedi coragem a Jeová.", s: "lff:22" }
  },
  palavras: {},
  volta: ["ĩné", "nhu'ma", "nguneü̃"],
  verbo: { raiz: "ngupetü", nome: "acontecer, passar", ordemCurta: "Lembre: quando (ngẽmawena, ga…) vem antes; o que aconteceu fica no fim.",
    dica: `<span lang="tca">nangupetü</span> = acontece, aconteceu · <span lang="tca">Ta'acü nangupetüü̃?</span> = o que aconteceu? · <span lang="tca">ngẽma<b>wena</b></span> = depois disso. E o <span lang="tca">ga</span> antes do nome marca o que já passou.`,
    formas: [
      { f: "nangupetü", pre: "na", quem: "ele", pt: "acontece", fr: "mundo" }
    ] },
  licoes: [
    { t: "Quais são as novidades?", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Contar o que aconteceu (ontem, na semana, na pregação) é o que mais se faz numa conversa. Comece pelas perguntas e respostas." },
      { k: "palavras", ws: ["ĩné", "nhu'ma", "nguneü̃"] },
      { k: "ouvir", fr: "novidades" },
      { k: "ouvir", fr: "semana" },
      { k: "ouvir", fr: "todos" },
      { k: "ouvirimg", frs: ["novidades", "semana", "todos"] }
    ] },
    { t: "O que aconteceu?", tipo: "UM VERBO", min: 5, passos: [
      { k: "ouvir", fr: "depois" },
      { k: "achar", fr: "depois" },
      { k: "frases", frs: ["mundo"] },
      { k: "achar", fr: "mundo" },
      { k: "trecho", v: "mundo", i: 2, audio: 1, cena: "Um morador fala do mundo. Escute." }
    ] },
    { t: "Pedacinho -wena: depois", tipo: "PEDACINHO E OUVIDO", min: 5, passos: [
      { k: "sufixo", suf: "-wena", cor: "#546E7A", regra: "-wena = depois (de novo, agora contando uma história)", exReg: "ngora (hora) → ngoragü<b>wena</b>: horas depois · ngẽma → ngẽma<b>wena</b>: depois disso",
        ex: [["horas", "ngoragüwena"], ["depois", "ngẽmawena"]] },
      { k: "ouvir", fr: "horas" },
      { k: "ouvir", fr: "orei" },
      { k: "ouvirimg", frs: ["horas", "orei", "depois"] }
    ] },
    { t: "O que vimos e ouvimos", tipo: "OUVIDO", min: 4, passos: [
      { k: "ouvir", fr: "vimos" },
      { k: "ouvir", fr: "jafoi" },
      { k: "ouvirimg", frs: ["vimos", "jafoi", "todos"] }
    ] },
    { t: "Contar o que aconteceu", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["txt", "🆕"]], fr: "novidades", tarefa: "Encontrou um amigo: pergunte quais são as novidades.", tiles: ["Marü", "nhunhaü̃", "i", "ngẽma?"], extra: ["nangupetü", "Ta'acü"] },
      { k: "montar", ideia: [["eu"], ["txt", "📅"], ["txt", "💡"]], fr: "semana", tarefa: "Conte: essa semana eu aprendi uma coisa boa.", tiles: ["Nhaa", "yüügu", "rü", "nüü̃", "tchacua'ü̃", "wüi", "meü̃", "i", "ore."], extra: ["cucua'", "tchieü̃"] },
      { k: "montar", ideia: [["?"], ["txt", "⏭️"]], fr: "depois", tarefa: "O amigo parou de contar. Pergunte: e depois, o que aconteceu?", tiles: ["Rü", "ngẽmawena", "ta'acü", "nangupetüü̃?"], extra: ["yemawena", "Teé"] },
      { k: "conversa", quem: "Irmão", cena: "Depois da reunião, você conversa com um irmão.", obj: "contar o que aprendeu e ouvir a experiência dele.", abre: "pergunte quais são as novidades.", falas: [
        ["P", "Marü nhunhaü̃ i ngẽma?", "Quais são as novidades?"],
        ["M", "Tchorü yumüẽwa Yeuwaca' itchaca na tama tchamuü̃ca'", "Na minha oração, pedi coragem a Jeová."],
        ["P", "Rü ngẽmawena ta'acü nangupetüü̃?", "E depois, o que aconteceu?"],
        ["M", "Rü tamaepü' ngoragüwena ngĩpatawa tchangu'.", "Três horas depois, bati na porta dela."],
        ["P", "Nhaa yüügu rü nüü̃ tchacua'ü̃ wüi meü̃ i ore.", "Essa semana eu também aprendi uma coisa boa."],
        ["P", "Name niĩ na guãma nüü̃ cua'ü̃ i ngẽmatchiga!", "Todo mundo devia saber disso!"]
      ] },
      { k: "levar", frs: ["novidades", "semana", "depois"] }
    ] }
  ]
};

window.NOVAS.jesusvida = {
  n: "A vida de Jesus",
  fr: {
    messias: { tcn: "Nhu'ma rü Ngetchutchu Metchía niĩ", pt: "Jesus se torna o Messias", s: "lfb:74" },
    agua: { tcn: "Rü Ngetchutchu ngĩna deáca' ínaca.", pt: "Jesus pediu água para ela.", s: "lfb:77" },
    anda: { tcn: "Ngetchutchu rü deáétügu niũ", pt: "Jesus anda por cima da água", s: "lfb:84" },
    curou: { tcn: "Notürü Ngetchutchu nanameẽẽẽ ga guü̃ma ga yema.", pt: "Mas Jesus curou todos eles.", s: "lfb:81" },
    ensinava: { tcn: "Ngetchutchu rü meama nanangúeẽẽ erü Yeuwawa ne iĩü̃ ga norü ore.", pt: "Jesus ensinava muito bem porque o que ele ensinava vinha de Jeová.", s: "lfb:81" },
    alimenta: { tcn: "Ngetchutchu nanatchibüeẽẽ ga muũtchiü̃ma ga duü̃ü̃gü", pt: "Jesus dá comida a uma multidão", s: "lfb:83" },
    lazaro: { tcn: "Ngetchutchu wenaarü nanamaẽẽ ga Látcharo", pt: "Jesus faz Lázaro viver de novo", s: "lfb:86" },
    chorou: { tcn: "Rü yeguma Ngetchutchu Maríaü̃ daugu ga naauü̃, nüma rü ta naau.", pt: "Quando Jesus viu Maria chorando, ele também chorou.", s: "lfb:86" },
    orava: { tcn: "Woo poraãcü napuracüü̃, Ngetchutchu rü guü̃guma nayumüẽü̃.", pt: "Mesmo muito ocupado, Jesus sempre tirava tempo para orar.", s: "lfb:83" },
    milagres: { tcn: "Ngetchutchu rü taü̃ ga meü̃gü naü", pt: "Jesus faz muitos milagres", s: "lfb:79" },
    quemfoi: { tcn: "Teé niĩ ga Ngetchutchu?", pt: "Quem foi Jesus?", fonte: "jw.org" }
  },
  palavras: {},
  volta: [],
  verbo: { raiz: "ẽẽ", nome: "fazer (alguém) ficar ou fazer", ordemCurta: "Lembre: Ngetchutchu (quem fez) vem primeiro; o verbo com -ẽẽ vem logo depois.",
    dica: `O que Jesus fazia pelos outros quase sempre termina em <b>-ẽẽ</b> (fazer alguém…): <span lang="tca">name</span> bom → <span lang="tca">nana<b>meẽẽẽ</b></span> curou · <span lang="tca">tchibü</span> comer → <span lang="tca">nana<b>tchibüeẽẽ</b></span> deu comida · <span lang="tca">maẽ</span> viver → <span lang="tca">nana<b>maẽẽ</b></span> fez viver.`,
    formas: [
      { f: "nanameẽẽẽ", pre: "nana", quem: "ele", pt: "curou (fez ficar bom)", fr: "curou" }
    ] },
  licoes: [
    { t: "Quem foi Jesus", tipo: "FRASES E OUVIR", min: 6, passos: [
      { k: "intro", txt: "Contar o que Jesus fez é o coração da pregação. Aqui estão frases curtas da vida dele, para contar a adultos e crianças." },
      { k: "frases", frs: ["quemfoi"] },
      { k: "ouvir", fr: "messias" },
      { k: "ouvir", fr: "agua" },
      { k: "ouvir", fr: "anda" },
      { k: "ouvirimg", frs: ["messias", "agua", "anda"] }
    ] },
    { t: "O que Jesus fazia", tipo: "VERBOS COM -ẼẼ", min: 6, passos: [
      { k: "ouvir", fr: "curou" },
      { k: "achar", fr: "curou" },
      { k: "achar", fr: "alimenta" },
      { k: "achar", fr: "lazaro" },
      { k: "achar", fr: "ensinava" },
      { k: "sufixo", suf: "-ẽẽ", cor: "#AD1457", regra: "-ẽẽ = fazer alguém (ficar assim, fazer isso)", exReg: "tchibü (comer) → nanatchibüe<b>ẽẽ</b>: deu comida · maẽ (viver) → nanama<b>ẽẽ</b>: fez viver",
        ex: [["alimenta", "nanatchibüeẽẽ"], ["lazaro", "nanamaẽẽ"], ["curou", "nanameẽẽẽ"]] }
    ] },
    { t: "Jesus sentia e orava", tipo: "OUVIDO E VÍDEO", min: 5, passos: [
      { k: "ouvir", fr: "chorou" },
      { k: "ouvir", fr: "orava" },
      { k: "trecho", v: "jesus", i: 7, audio: 1, cena: "Quem é Jesus? Escute a resposta." },
      { k: "ouvirimg", frs: ["chorou", "orava", "milagres"] }
    ] },
    { t: "Milagres", tipo: "OUVIDO", min: 4, passos: [
      { k: "ouvir", fr: "milagres" },
      { k: "gemeas", frs: ["curou", "alimenta", "lazaro"] }
    ] },
    { t: "A vida de Jesus", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["?"], ["ele"]], fr: "quemfoi", tarefa: "Pergunte: quem foi Jesus?", tiles: ["Teé", "niĩ", "ga", "Ngetchutchu?"], extra: ["Ta'acü", "nayu"] },
      { k: "montar", ideia: [["ele"], ["txt", "🤒 → 😊"]], fr: "curou", tarefa: "Conte: Jesus curou todos eles.", tiles: ["Notürü", "Ngetchutchu", "nanameẽẽẽ", "ga", "guü̃ma", "ga", "yema."], extra: ["nanamaẽẽ", "tama"] },
      { k: "montar", ideia: [["ele"], ["txt", "🍞🐟"], ["eles"]], fr: "alimenta", tarefa: "Conte: Jesus deu comida a uma multidão.", tiles: ["Ngetchutchu", "nanatchibüeẽẽ", "ga", "muũtchiü̃ma", "ga", "duü̃ü̃gü"], extra: ["natchibü", "nanameẽẽẽ"] },
      { k: "conversa", quem: "Criança", cena: "Você conta para uma criança o que Jesus fazia.", obj: "contar três coisas que Jesus fez.", abre: "pergunte quem foi Jesus.", falas: [
        ["P", "Teé niĩ ga Ngetchutchu?", "Quem foi Jesus?"],
        ["M", "Tama nüü̃ tchacua'.", "Não sei."],
        ["P", "Notürü Ngetchutchu nanameẽẽẽ ga guü̃ma ga yema.", "Jesus curou todos os doentes."],
        ["P", "Ngetchutchu nanatchibüeẽẽ ga muũtchiü̃ma ga duü̃ü̃gü", "Jesus deu comida a uma multidão."],
        ["P", "Ngetchutchu wenaarü nanamaẽẽ ga Látcharo", "Jesus fez Lázaro viver de novo."],
        ["M", "Aicuma niĩ?", "É mesmo?"],
        ["P", "Ngü̃.", "Sim."]
      ] },
      { k: "levar", frs: ["quemfoi", "curou", "alimenta"] }
    ] }
  ]
};

window.NOVAS.noe = {
  n: "Noé e a arca",
  fr: {
    maus: { tcn: "Notürü muũma ga duü̃ü̃gü rü natchiecümagü.", pt: "Só que quase todo mundo era mau.", s: "lfb:5" },
    noe: { tcn: "Notürü núma ga naanewa namaü̃ ga Noé ga wüi ga mecü ga yatü ga Yeuwaü̃ ngetchaü̃ü̃.", pt: "Mas aqui na Terra vivia Noé, um homem bom que amava Jeová.", s: "lfb:5" },
    salvar: { tcn: "Yeuwa nanawa'e ga Noé rü natanüü̃ rü inamaẽü̃.", pt: "Jeová queria salvar Noé e a família dele.", s: "lfb:5" },
    so: { tcn: "Notürü Noé rü tama wapuruü̃ naümare.", pt: "Mas Noé não ficou só construindo a arca.", s: "lfb:5" },
    ninguem: { tcn: "Notürü taúema rü nüü̃ tarüĩnü.", pt: "Só que ninguém quis acreditar nele.", s: "lfb:5" },
    entraram: { tcn: "Noé, rü natanüü̃ rü naeü̃gü rü wapurugu nitchoü̃.", pt: "Noé, a família e os animais entraram na arca.", s: "lfb:6" },
    porta: { tcn: "Rü yemawena Yeuwa rü nanawãta ga ĩã'.", pt: "Depois, Jeová fechou a porta.", s: "lfb:6" },
    chover: { tcn: "Rü inaügü ga pucü.", pt: "E então começou a chover.", s: "lfb:6" },
    protegidos: { tcn: "Notürü Noé rü natanüü̃ rü namaẽü̃ ga wapuruwa.", pt: "Mas Noé e a família estavam protegidos na arca.", s: "lfb:6" },
    quarenta: { tcn: "Rü 40 ga nguneü̃ rü 40 ga tchütaü̃ napuetcha, yicama nangupetü.", pt: "Choveu 40 dias e 40 noites, e depois parou.", s: "lfb:6" },
    feliz: { tcn: "Yeuwa rü namaã nataãẽ.", pt: "Jeová ficou feliz com eles.", s: "lfb:6" },
    depois: { tcn: "Ta'acü nawena nangupetüü̃?", pt: "O que será que aconteceu depois?", s: "lfb:5" }
  },
  palavras: {},
  volta: ["pucü", "naane", "natanüü̃"],
  verbo: { raiz: "maẽ", nome: "viver (vários), ficar a salvo", ordemCurta: "Lembre: quem (Noé rü natanüü̃) vem primeiro, o verbo depois, e onde (wapuru-wa) no fim.",
    dica: `<span lang="tca">namaẽ</span> = eles vivem · <span lang="tca">namaẽü̃ ga wapuruwa</span> = estavam (vivos, a salvo) na arca. Esta unidade junta o que você já aprendeu: <b>ga</b> (passado), <b>-mare</b> (só), <b>-wena</b> (depois), <b>-etcha</b> (sem parar), <span lang="tca">nataãẽ</span> (feliz), <span lang="tca">rüĩnü</span> (acreditar, pensar).`,
    formas: [
      { f: "namaẽü̃", pre: "na", quem: "eles", pt: "estavam vivos, a salvo", fr: "protegidos" }
    ] },
  licoes: [
    { t: "Um homem bom", tipo: "OUVIR", min: 6, passos: [
      { k: "intro", txt: "Uma história inteira, para contar do começo ao fim. Ela junta muita coisa que você já aprendeu: preste atenção nos pedacinhos conhecidos." },
      { k: "ouvir", fr: "maus" },
      { k: "ouvir", fr: "noe" },
      { k: "ouvir", fr: "salvar" },
      { k: "ouvir", fr: "ninguem" },
      { k: "ouvirimg", frs: ["maus", "noe", "salvar"] }
    ] },
    { t: "Na arca", tipo: "OUVIR E ACHAR", min: 6, passos: [
      { k: "ouvir", fr: "entraram" },
      { k: "ouvir", fr: "porta" },
      { k: "ouvir", fr: "chover" },
      { k: "ouvir", fr: "protegidos" },
      { k: "achar", fr: "protegidos" },
      { k: "ouvirimg", frs: ["entraram", "porta", "protegidos"] }
    ] },
    { t: "Pedacinhos que você já conhece", tipo: "REVISÃO", min: 5, passos: [
      { k: "sufixo", suf: "-mare", cor: "#689F38", regra: "-mare = só (de novo)", exReg: "naü (fez) → naü<b>mare</b>: só fez", ex: [["so", "naümare"]] },
      { k: "sufixo", suf: "-wena", cor: "#546E7A", regra: "-wena = depois (de novo)", exReg: "yema → yema<b>wena</b>: depois daquilo", ex: [["porta", "yemawena"]] },
      { k: "sufixo", suf: "-etcha", cor: "#00897B", regra: "-etcha = sem parar (de novo)", exReg: "napu (chove) → napu<b>etcha</b>: chove sem parar", ex: [["quarenta", "napuetcha"]] },
      { k: "ouvir", fr: "so" }
    ] },
    { t: "Depois do dilúvio", tipo: "OUVIDO", min: 4, passos: [
      { k: "ouvir", fr: "quarenta" },
      { k: "ouvir", fr: "feliz" },
      { k: "ouvirimg", frs: ["quarenta", "feliz", "chover"] }
    ] },
    { t: "Noé e a arca", tipo: "MONTAR E CONVERSAR", min: 6, passos: [
      { k: "montar", ideia: [["eles"], ["txt", "😠"]], fr: "maus", tarefa: "Comece a história: quase todo mundo era mau.", tiles: ["Notürü", "muũma", "ga", "duü̃ü̃gü", "rü", "natchiecümagü."], extra: ["mecü", "nataãẽ"] },
      { k: "montar", ideia: [["ele"], ["foto", "img/b0/natanuu.jpg"], ["txt", "🛶"]], fr: "protegidos", tarefa: "Conte: Noé e a família estavam a salvo na arca.", tiles: ["Notürü", "Noé", "rü", "natanüü̃", "rü", "namaẽü̃", "ga", "wapuruwa."], extra: ["nayue", "tama"] },
      { k: "montar", ideia: [["?"], ["txt", "⏭️"]], fr: "depois", tarefa: "Pergunte à criança: o que será que aconteceu depois?", tiles: ["Ta'acü", "nawena", "nangupetüü̃?"], extra: ["Teé", "napu"] },
      { k: "conversa", quem: "Criança", cena: "Você conta a história de Noé para uma criança.", obj: "contar do começo ao fim e fazer a criança pensar.", abre: "comece: quase todo mundo era mau.", falas: [
        ["P", "Notürü muũma ga duü̃ü̃gü rü natchiecümagü.", "Só que quase todo mundo era mau."],
        ["P", "Yeuwa nanawa'e ga Noé rü natanüü̃ rü inamaẽü̃.", "Jeová queria salvar Noé e a família dele."],
        ["P", "Notürü taúema rü nüü̃ tarüĩnü.", "Só que ninguém quis acreditar nele."],
        ["P", "Rü inaügü ga pucü.", "E então começou a chover."],
        ["P", "Ta'acü nawena nangupetüü̃?", "O que será que aconteceu depois?"],
        ["M", "Tama nüü̃ tchacua'.", "Não sei."],
        ["P", "Notürü Noé rü natanüü̃ rü namaẽü̃ ga wapuruwa.", "Noé e a família estavam a salvo na arca."]
      ] },
      { k: "levar", frs: ["maus", "protegidos", "depois"] }
    ] }
  ]
};
