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
