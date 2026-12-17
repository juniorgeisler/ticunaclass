// Dados do curso de pregação. Ticuna só de fontes reais:
// "biblia"/"livro"/"pdf"/"video" = conferido; "confirmar" = proposta a partir do transcritor, falta o Junior ouvir e aprovar.
window.CURSO = {
  etapa1: [
    { id: "e1-1", titulo: "Cumprimentar cada pessoa", fonte: "pdf",
      itens: [
        { tcn: "Numae pa ó", gl: ["oi", "ó (chamando)", "vovô"], pt: "oi (homem idoso, com carinho, como \"oi, vovô\")", fig: "idoso" },
        { tcn: "Numae pa nó", gl: ["oi", "ó (chamando)", "vovó"], pt: "oi (mulher idosa, como \"oi, vovó\")", fig: "idosa" },
        { tcn: "Numae pa ya", gl: ["oi", "ó (chamando)", "menino"], pt: "oi (menino)", fig: "menino" },
        { tcn: "Numae pa mi", gl: ["oi", "ó (chamando)", "menina"], pt: "oi (menina)", fig: "menina" }
      ],
      quiz: [
        { cena: "Uma senhora idosa abre a porta.", fig: "idosa", certo: 1 },
        { cena: "Um menino está brincando no quintal.", fig: "menino", certo: 2 },
        { cena: "Um senhor idoso está sentado na varanda.", fig: "idoso", certo: 0 },
        { cena: "Uma menina vem atender.", fig: "menina", certo: 3 }
      ] },
    { id: "e1-2", titulo: "Puxar conversa", fonte: "pdf",
      itens: [
        { tcn: "Mémaré?", pt: "Tudo bem? (ao pé da letra: \"só bom?\")" },
        { tcn: "Marü cudue?", pt: "Já comeu? (de manhã)" },
        { tcn: "Ngetá cuũ?", pt: "Onde você está indo?" },
        { tcn: "Naputchaü̃!", pt: "Está querendo chover!" },
        { tcn: "Ta'acü niĩ i cuéga?", pt: "Qual é o seu nome?", fonte: "aula5" },
        { tcn: "Ngetácü̃ãꞌ quiĩ?", pt: "De onde você é?", fonte: "aula5" },
        { tcn: "Ngetá cupé?", pt: "Onde você mora?", fonte: "aula5" },
        { tcn: "Nhure niĩ curü taunecü?", pt: "Quantos anos você tem?", fonte: "aula5" }
      ],
      quiz: [
        { cena: "É de manhã e a pessoa está na porta. Pergunte se já comeu.", certo: 1 },
        { cena: "Você quer perguntar se está tudo bem.", certo: 0 },
        { cena: "A pessoa está saindo de casa. Pergunte para onde vai.", certo: 2 },
        { cena: "O céu está escuro. Comente o tempo.", certo: 3 },
        { cena: "Você ainda não sabe o nome da pessoa.", certo: 4 },
        { cena: "A pessoa fala diferente. Pergunte de onde ela é.", certo: 5 },
        { cena: "Você quer voltar outro dia. Pergunte onde ela mora.", certo: 6 },
        { cena: "Um jovem atende. Pergunte quantos anos ele tem.", certo: 7 }
      ] },
    { id: "e1-3", titulo: "Fazer perguntas sobre a Bíblia", fonte: "aula5",
      intro: "As palavras de pergunta vêm no começo da frase (por isso não levam rü). Toque para ver o português.",
      chaves: [
        { tcn: "Teé", pt: "Quem?" }, { tcn: "Ta'acü", pt: "O quê?" }, { tcn: "Nhuãcü", pt: "Como?" },
        { tcn: "Ngeü̃rüüü̃", pt: "Qual?" }, { tcn: "Tü'cüü", pt: "Por quê?" }, { tcn: "Nhure", pt: "Quanto?" },
        { tcn: "Nhugu", pt: "Quando?" }, { tcn: "Ngetá", pt: "Onde?" }, { tcn: "E'na", pt: "Será que…?" }
      ],
      itens: [
        { tcn: "Teé niĩ ya Ngetchutchu?", pt: "Quem é Jesus?" },
        { tcn: "Ta'acü niĩ yumüẽ?", pt: "O que é a oração?", fonte: "aula4" },
        { tcn: "Teé niĩ i Naanearü ãẽ'cacü?", pt: "Quem é o chefe do mundo?" },
        { tcn: "Ta'acü nagu curüĩnü?", pt: "O que você acha?" },
        { tcn: "E'na ngẽma aicuma niĩ?", pt: "Será que isso é verdade?" }
      ],
      quiz: [
        { cena: "Você quer começar a conversar sobre Jesus.", certo: 0 },
        { cena: "Você quer falar sobre a oração.", certo: 1 },
        { cena: "Você quer saber a opinião da pessoa.", certo: 3 },
        { cena: "O assunto é quem governa o mundo.", certo: 2 },
        { cena: "A pessoa conta algo que ouviu. Pergunte se será verdade.", certo: 4 }
      ] },
    { id: "e1-4", titulo: "Encenação: conversa na porta", fonte: "aula5", dialogo: [
        { quem: "P", tcn: "Numaẽ! Güü̃ meü̃ pa tchamücü? Ta'acü niĩ i cuéga?", pt: "Olá! Tudo bem, meu amigo? Qual é o seu nome?" },
        { quem: "M", tcn: "Numaẽ! Tchauega rü João.", pt: "Olá! Eu me chamo João." },
        { quem: "P", tcn: "Ngetácü̃ãꞌ quiĩ?", pt: "De onde você é?" },
        { quem: "M", tcn: "Cordeirinhocü̃ã.", pt: "Sou de Cordeirinho." },
        { quem: "P", tcn: "Ngetá cuũ?", pt: "Onde você vai?" },
        { quem: "M", tcn: "Õnaca' tchatae.", pt: "Vou comprar comida." },
        { quem: "P", tcn: "Nameü̃tchi paãtchi ideagügu?", pt: "Podemos conversar rapidinho?" },
        { quem: "M", tcn: "Ngu'.", pt: "Sim." },
        { quem: "P", tcn: "Ta'acü nagu curüĩnü, nhuãcü Tupana tamaã nidea?", pt: "O que você acha, como Deus fala com a gente?" },
        { quem: "M", tcn: "Tama nüü̃ tchacuaꞌ.", pt: "Eu não sei." },
        { quem: "P", tcn: "Ta'acü Tupanaarü Ore nüü̃ niu ngematchiga? Ngiã nawa taugutae 2 Tim. 3:16.", pt: "O que a Bíblia diz sobre isso? Vamos ler 2 Timóteo 3:16." },
        { quem: "M", tcn: "Tupana tchamaã nidea norü orewa.", pt: "Deus fala comigo pela palavra dele." },
        { quem: "P", tcn: "Aicuma niĩ. Nhugu wenaarü Benjaminwa cutaegu?", pt: "É verdade. Quando você volta de novo a Benjamin?" },
        { quem: "M", tcn: "Naĩ yüügu.", pt: "Na próxima semana." },
        { quem: "P", tcn: "Pa tchauene, nhure niĩ curü taunecü?", pt: "Meu irmão, quantos anos você tem?" },
        { quem: "M", tcn: "18 taunecü.", pt: "18 anos." },
        { quem: "P", tcn: "To nguneü̃gu, nüü̃ tacuagü tá: Teé niĩ Tupana i aicumacü?", pt: "Outro dia vamos aprender: quem é o Deus verdadeiro?" }
      ] }
  ],
  gram: [
    { id: "g-ru", titulo: "Os 5 usos do rü", fonte: "aula4",
      intro: "O rü aparece em quase toda frase. Veja os 5 usos e depois descubra o uso em frases reais.",
      itens: [
        { nota: "1. Começa a frase", tcn: "Rü Tupanaarü Ãẽ'gacü marü namaã inacua'!", pt: "O Reino de Deus já está governando! (menos em perguntas e frases com erü, yerü)", fonte: "livro" },
        { nota: "2. No lugar da vírgula", tcn: "João rü Pedro rü Tiago.", pt: "João, Pedro e Tiago." },
        { nota: "3. Quer dizer \"e\"", tcn: "Adão rü Eva.", pt: "Adão e Eva." },
        { nota: "4. Separa quem faz do resto", tcn: "Tchama rü curü amücü tchiĩ.", pt: "Eu sou seu amigo." },
        { nota: "5. Enrolação", tcn: "Rüüüü…", pt: "Como o nosso \"ééé…\" quando a gente pensa." }
      ],
      quiz: [
        { frase: "Rü duü̃ü̃gü nayumüẽgü Tupanaarü ãẽ'gacüca',", cena: "Para que serve o rü aqui?", ops: ["Começa a frase", "No lugar da vírgula", "Separa quem faz do resto"], certo: 0, fonte: "vídeo" },
        { frase: "Nümaü̃ ga yatüü̃gü rü Moitché, rü ãẽ'cacü ga Dawí, rü Mateu, rü Luca rü Juãũ niĩgü.", cena: "E aqui, nos nomes?", ops: ["Começa a frase", "No lugar da vírgula", "Separa quem faz do resto"], certo: 1 },
        { frase: "Pema rü ngugütaeruü̃gü piĩgü!", cena: "Pema = vocês. Para que serve o rü?", ops: ["Quer dizer \"e\"", "No lugar da vírgula", "Separa quem faz do resto"], certo: 2 },
        { frase: "Yeuwa rü Ngetchutchu niĩgü i meẽtchi cua'ruü̃.", cena: "Jeová ___ Jesus são excelentes exemplos.", ops: ["Quer dizer \"e\"", "Começa a frase", "Enrolação"], certo: 0 },
        { frase: "Rü núma naũ na torü ãẽ'gacü quiĩü̃ca'!", cena: "No Pai Nosso do vídeo, o rü…", ops: ["Separa quem faz do resto", "Começa a frase", "Quer dizer \"e\""], certo: 1, fonte: "Bíblia" }
      ] },
    { id: "g-ser", titulo: "Eu sou, você é…", fonte: "aula4", jogo: true,
      intro: "O verbo SER vem no fim da frase e muda conforme a pessoa. Toque para ver um exemplo.",
      itens: [
        { nota: "Eu sou", tcn: "tchiĩ", pt: "Tchama rü curü amücü tchiĩ. (Eu sou seu amigo.)" },
        { nota: "Você é", tcn: "quiĩ", pt: "Tchorü poü̃rüü̃ quiĩ. (Você é nossa fortaleza.)" },
        { nota: "Ele é", tcn: "niĩ", pt: "Teé niĩ ya Tupana? (Quem é Deus?)" },
        { nota: "Ela é · não sei quem", tcn: "tiĩ", pt: "Teé tiĩ ya Cristuarü uwanü? (Quem é o inimigo de Cristo?)" },
        { nota: "Nós somos", tcn: "tiĩgü", pt: "Yeuwaarü duü̃ü̃gü tiĩgü. (Somos povo de Jeová.)" },
        { nota: "Vocês são", tcn: "piĩgü", pt: "Pema rü ngugütaeruü̃gü piĩgü! (Vocês são espiões!)" },
        { nota: "Eles são", tcn: "niĩgü", pt: "Yeuwa rü Ngetchutchu niĩgü i meẽtchi cua'ruü̃. (Jeová e Jesus são excelentes exemplos.)" }
      ],
      quiz: [
        { frase: "Tchama rü Yeuwaarü Orearü Uruü̃ ___.", cena: "Eu sou Testemunha de Jeová.", ops: ["tchiĩ", "quiĩ", "niĩ"], certo: 0 },
        { frase: "Nhuãcü meü̃ ãmücü ___?", cena: "Como você pode ser um bom amigo?", ops: ["tiĩgü", "quiĩ", "niĩ"], certo: 1 },
        { frase: "Ta'acü ___ yumüẽ?", cena: "O que é a oração?", ops: ["niĩ", "piĩgü", "tchiĩ"], certo: 0 },
        { frase: "Tchuraragü ___ ya Yeuwaarü.", cena: "Somos soldados de Jeová.", ops: ["niĩgü", "tiĩgü", "quiĩ"], certo: 1 },
        { frase: "Pema rü ta Tupanaarü Orearü ngúetanüü̃gü ___.", cena: "Vocês também são estudantes da Bíblia.", ops: ["piĩgü", "tiĩ", "tchiĩ"], certo: 0 },
        { frase: "Muü̃tchi i duü̃ü̃gü i nhamaãcüü rü tchiri namaã ___.", cena: "Muitas pessoas hoje são maldosas.", ops: ["quiĩ", "tchiĩ", "niĩgü"], certo: 2 }
      ] }
  ],
  temas: [
    { id: "jesus", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202103/univ/art/mwbv_univ_202103_wss_01_sm.jpg", nome: "Jesus", textos: "Mt 16:16 · Mt 20:28" },
    { id: "oracao", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202301/univ/art/mwbv_univ_202301_wss_01_sm.jpg", nome: "Oração", textos: "Sal 65:2 · 1 Jo 5:14" },
    { id: "governo", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202011/univ/art/mwbv_univ_202011_wss_01_sm.jpg", nome: "Governo de Deus", textos: "Mt 6:9, 10 · Mt 14:19, 20", pronto: true },
    { id: "biblia1", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202111/univ/art/mwbv_univ_202111_wss_01_sm.jpg", nome: "A Bíblia", textos: "Rom 15:4 · Ap 21:3, 4" },
    { id: "preocupa", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202201/univ/art/mwbv_univ_202201_wss_01_sm.jpg", nome: "Deus se preocupa", textos: "Mt 10:29-31 · Jer 29:11" },
    { id: "mundo", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202211/univ/art/mwbv_univ_202211_wss_01_sm.jpg", nome: "Um mundo melhor", textos: "Sal 37:10, 11 · Ap 21:3, 4" },
    { id: "biblia2", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202209/univ/art/mwbv_univ_202209_wss_01_sm.jpg", nome: "A Bíblia (outra)", textos: "2 Tim 3:16, 17 · Jó 26:7" },
    { id: "sofrimento", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202205/univ/art/mwbv_univ_202205_wss_01_sm.jpg", nome: "Sofrimento", textos: "Tia 1:13 · 1 Jo 5:19" },
    { id: "querdeus", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202207/univ/art/mwbv_univ_202207_wss_01_sm.jpg", nome: "O que Deus quer", textos: "Gên 1:28 · Isa 55:11" },
    { id: "estudo", img: "https://cms-imgp.jw-cdn.org/img/p/mwbv/202209/univ/art/mwbv_univ_202209_wss_03_sm.jpg", nome: "Oferecer o estudo", textos: "Sal 37:29" }
  ],
  unidades: {
    governo: {
      nome: "Governo de Deus", video: "pub-mwbv_202011_1_VIDEO",
      titulo: "Nüíra idea: Tupana na ãẽ'gacü yiĩü̃ — Mat 6:9, 10",
      vocab: [
        { tcn: "Tupana", pt: "Deus", a: 26.7, b: 30.4, fonte: "jw.org" },
        { tcn: "ãẽ'gacü", pt: "governo, reino, rei", a: 26.7, b: 30.4, fonte: "jw.org" },
        { tcn: "Tupanaarü Ãẽ'gacü", pt: "o Reino de Deus", a: 26.7, b: 30.4, fonte: "livro" },
        { tcn: "yumüẽ", pt: "oração (orar)", a: 26.7, b: 30.4, fonte: "jw.org" },
        { tcn: "Ngetchutchu", pt: "Jesus", a: 57.8, b: 63.2, fonte: "jw.org" },
        { tcn: "tama", pt: "não", a: 30.4, b: 33.3, fonte: "pdf" },
        { tcn: "name", pt: "isso, está bem", a: 79.4, b: 82.2, fonte: "vídeo" }
      ],
      falas: [
        { a: 9.1, b: 12.6, quem: "P", tcn: "Tüü̃ nideagü i ãẽ'gacütchigacüna, ¿ũ?", pt: "Está todo mundo falando sobre o governo hoje, não é?", fonte: "confirmar",
          check: "nideagü: dea = fala (dicionário, lá escrito dexa; como em 'Tupana tamaã nidea', Aula 5), -gü = eles. ãẽ'gacütchiga: governo + -tchiga = sobre (dicionário). Combina com a legenda." },
        { a: 12.7, b: 15.2, quem: "P", tcn: "¿Ta'acü ãẽ'gacü cuna meü̃?", pt: "Que tipo de governo você acha bom?", gram: ["e1-3"], fonte: "ouvido",
          check: "Junior conferiu ouvindo (17/dez). Ta'acü = 'o que / que tipo' (Aula 5); cu- = você; meü̃ = bom." },
        { a: 18.9, b: 21.1, quem: "M", tcn: "¿Wüi ãẽ'gacü ya Tupana?", pt: "Deus tem um governo?", gram: ["e1-3"], fonte: "ouvido",
          check: "Junior conferiu ouvindo (17/dez). wüi = um; ya Tupana = de Deus. Pergunta do morador, combina com a legenda." },
        { a: 26.7, b: 30.4, quem: "P", tcn: "Rü duü̃ü̃gü nayumüẽgü Tupanaarü ãẽ'gacüca',", pt: "Muitas pessoas oram pelo governo de Deus,", gram: ["g-ru"], fonte: "confirmar",
          check: "na-yumüẽ-gü = eles oram (nayumüẽ = orar, dicionário). Sujeito duü̃ü̃gü = pessoas. -ca' = para/por. Faz sentido." },
        { a: 30.4, b: 33.3, quem: "P", tcn: "natürü tama nüü̃ nacua'gü.", pt: "só que elas nem se dão conta.", fonte: "confirmar",
          check: "natürü = mas (dicionário); tama = não; cua' = saber (dicionário); na-...-gü = elas. Continua a fala anterior." },
        { a: 33.4, b: 38.9, quem: "P", tcn: "Rü nüü̃ tadaugü Mateu 6:9 rü 10wa.", pt: "Deixa eu te mostrar. Olha aqui: Mateus 6:9, 10.", gram: ["g-ru"], fonte: "confirmar",
          check: "ta-dau-gü: ta- = nós; -wa = em (como Naanewa). A legenda diz \"olha aqui\": combina com 'vamos ver'." },
        { a: 39.9, b: 42.3, quem: "B", tcn: "Pa Tonatü ya Daũgucü,", pt: "Pai nosso, que estás nos céus,", fonte: "biblia",
          check: "Igual ao texto da Bíblia em Ticuna no jw.org (passado para a grafia do Brasil)." },
        { a: 46.0, b: 49.2, quem: "B", tcn: "Rü núma naũ na torü ãẽ'gacü quiĩü̃ca'!", pt: "Venha o teu Reino.", gram: ["g-ru", "g-ser"], fonte: "biblia",
          check: "Igual à Bíblia e ao livro de histórias bíblicas (história 82)." },
        { a: 49.3, b: 51.2, quem: "P", tcn: "¿Marü nüü̃ cuĩnü?", pt: "Já ouviu isso antes?", fonte: "confirmar",
          check: "marü = já (como 'Marü cudue?' do seu PDF); cu- = você. Pergunta curta, combina com a legenda." },
        { a: 69.7, b: 73.5, quem: "P", tcn: "Tchanaügütae ngẽma popera", pt: "Vou deixar esta revista com você.", fonte: "ouvido",
          check: "Junior conferiu ouvindo (17/dez). tcha- = eu; popera = papel, revista (Aula 4: Tchorü popera niĩ)." },
        { a: 79.4, b: 82.2, quem: "M", tcn: "Name.", pt: "Ok.", fonte: "video",
          check: "Palavra clara no áudio; 'name' = está bem." }
      ],
      montar: [7, 6, 9, 8],
      encenacao: [
        { fala: 0 }, { fala: 1 }, { morador: [15.2, 18.9] }, { fala: 2, eu: false }, { fala: 3 }, { fala: 4 }, { fala: 5 }, { fala: 7 },
        { morador: [51.2, 53.4] }, { morador: [67.1, 69.9] }, { fala: 9 }, { fala: 10, eu: false }
      ],
      bonus: [
        { tcn: "Rü Tupanaarü Ãẽ'gacü guü̃ma i Naanemaã inacua'ü̃ tá", pt: "O Reino de Deus vai governar a Terra inteira", fonte: "Seja Feliz para Sempre, lição 31" },
        { tcn: "Rü Tupanaarü Ãẽ'gacü marü namaã inacua'!", pt: "O Reino de Deus já está governando!", fonte: "Seja Feliz para Sempre, lição 32" },
        { tcn: "Rü Tupanaarü Ãẽ'gacü nanaoẽẽ tá i yatüarü ãẽ'gacügü", pt: "O Reino de Deus vai acabar com os governos humanos", fonte: "Seja Feliz para Sempre, lição 33" },
        { tcn: "Ngetchutchu duü̃ü̃gümaã nüü̃ niu na ãẽ'gacü yiĩü̃ ya Tupana", pt: "Jesus prega sobre o Reino de Deus", fonte: "Histórias da Bíblia, história 78" }
      ]
    }
  },
  // significado curto de palavras do curso (vale mais que o analisador automático)
  glossas: {
    "numae": "oi", "pa": "ó (chamando)", "mémaré": "tudo bem", "marü": "já", "cudue": "você comeu",
    "ngetá": "onde", "cuũ": "você vai", "naputchaü̃": "quer chover", "cuéga": "seu nome", "ngetácü̃ãꞌ": "de onde",
    "cupé": "você mora", "nhure": "quanto", "curü": "seu (de você)", "taunecü": "ano(s)",
    "teé": "quem", "ta'acü": "o quê", "nhuãcü": "como", "ngeü̃rüüü̃": "qual", "tü'cüü": "por quê", "nhugu": "quando", "e'na": "será que",
    "rü": "rü (e / marca)", "niĩ": "é", "tchiĩ": "eu sou", "quiĩ": "você é", "tiĩ": "ela é", "tiĩgü": "somos", "piĩgü": "vocês são", "niĩgü": "eles são",
    "tchama": "eu", "pema": "vocês", "amücü": "amigo", "i": "o, a", "ũ": "não é?"
  }
};
