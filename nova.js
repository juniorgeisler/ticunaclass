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
