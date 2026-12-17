// Dados do curso de pregação. Ticuna só de fontes reais:
// "biblia"/"livro"/"pdf"/"video" = conferido; "confirmar" = proposta a partir do transcritor, falta o Junior ouvir e aprovar.
window.CURSO = {
  etapa1: [
    { id: "e1-1", titulo: "Cumprimentar cada pessoa", fonte: "pdf",
      itens: [
        { tcn: "Numae pa ó", pt: "oi (homem idoso, com carinho, como \"oi, vovô\")", fig: "idoso" },
        { tcn: "Numae pa nó", pt: "oi (mulher idosa, como \"oi, vovó\")", fig: "idosa" },
        { tcn: "Numae pa ya", pt: "oi (menino)", fig: "menino" },
        { tcn: "Numae pa mi", pt: "oi (menina)", fig: "menina" }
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
        { tcn: "Naputchaü̃!", pt: "Está querendo chover!" }
      ],
      quiz: [
        { cena: "É de manhã e a pessoa está na porta. Pergunte se já comeu.", certo: 1 },
        { cena: "Você quer perguntar se está tudo bem.", certo: 0 },
        { cena: "A pessoa está saindo de casa. Pergunte para onde vai.", certo: 2 },
        { cena: "O céu está escuro. Comente o tempo.", certo: 3 }
      ] }
  ],
  temas: [
    { id: "jesus", nome: "Jesus", textos: "Mt 16:16 · Mt 20:28" },
    { id: "oracao", nome: "Oração", textos: "Sal 65:2 · 1 Jo 5:14" },
    { id: "governo", nome: "Governo de Deus", textos: "Mt 6:9, 10 · Mt 14:19, 20", pronto: true },
    { id: "biblia1", nome: "A Bíblia", textos: "Rom 15:4 · Ap 21:3, 4" },
    { id: "preocupa", nome: "Deus se preocupa", textos: "Mt 10:29-31 · Jer 29:11" },
    { id: "mundo", nome: "Um mundo melhor", textos: "Sal 37:10, 11 · Ap 21:3, 4" },
    { id: "biblia2", nome: "A Bíblia (outra)", textos: "2 Tim 3:16, 17 · Jó 26:7" },
    { id: "sofrimento", nome: "Sofrimento", textos: "Tia 1:13 · 1 Jo 5:19" },
    { id: "querdeus", nome: "O que Deus quer", textos: "Gên 1:28 · Isa 55:11" },
    { id: "estudo", nome: "Oferecer o estudo", textos: "Sal 37:29" }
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
        { a: 9.1, b: 12.6, quem: "P", tcn: "Tüxü̃ nidexagü i ãẽ̱xgacüchigacüna, ¿ũ?", pt: "Está todo mundo falando sobre o governo hoje, não é?", fonte: "confirmar",
          check: "nidexagü: dexa = fala (dicionário), -gü = eles. ãẽ̱xgacüchiga: governo + -chiga = acerca de (dicionário). Combina com a legenda." },
        { a: 12.7, b: 15.2, quem: "P", tcn: "¿Taxacü ãẽ'gacü cuna meü̃?", pt: "Que tipo de governo você acha bom?", fonte: "ouvido",
          check: "Junior conferiu ouvindo (17/dez). Taxacü = Ta'acü, 'o que / que tipo' (Aula 5); cu- = você; meü̃ = bom." },
        { a: 18.9, b: 21.1, quem: "M", tcn: "¿Wüi ãẽ'gacü ya Tupana?", pt: "Deus tem um governo?", fonte: "ouvido",
          check: "Junior conferiu ouvindo (17/dez). wüi = um; ya Tupana = de Deus. Pergunta do morador, combina com a legenda." },
        { a: 26.7, b: 30.4, quem: "P", tcn: "Rü duü̃xü̃gü nayumüxẽgü Tupanaãrü ãẽ̱xgacüca̱x,", pt: "Muitas pessoas oram pelo governo de Deus,", fonte: "confirmar",
          check: "na-yumüxẽ-gü = eles oram (nayumüxẽ = orar, dicionário). Sujeito duü̃xü̃gü = pessoas. -ca̱x = para/por. Faz sentido." },
        { a: 30.4, b: 33.3, quem: "P", tcn: "natürü tama nüxü̃ nacua̱xgü.", pt: "só que elas nem se dão conta.", fonte: "confirmar",
          check: "natürü = mas (dicionário); tama = não; cua̱x = conhecimento (dicionário); na-...-gü = elas. Continua a fala anterior." },
        { a: 33.4, b: 38.9, quem: "P", tcn: "Rü nüxü̃ tadaugü Mateu 6:9 rü 10wa.", pt: "Deixa eu te mostrar. Olha aqui: Mateus 6:9, 10.", fonte: "confirmar",
          check: "ta-dau-gü: ta- = nós; -wa = em (como Naanewa). A legenda diz \"olha aqui\": combina com 'vamos ver'." },
        { a: 39.9, b: 42.3, quem: "B", tcn: "Pa Tonatü ya Daxũgucüx,", pt: "Pai nosso, que estás nos céus,", fonte: "biblia",
          check: "Igual ao texto da Bíblia em Ticuna no jw.org (grafia do Peru)." },
        { a: 46.0, b: 49.2, quem: "B", tcn: "Rü núma naũ na torü ãẽ'gacü quiĩü̃ca'!", pt: "Venha o teu Reino.", fonte: "biblia",
          check: "Igual à Bíblia e ao livro de histórias bíblicas (história 82)." },
        { a: 49.3, b: 51.2, quem: "P", tcn: "¿Marü nüxü̃ cuxĩnü?", pt: "Já ouviu isso antes?", fonte: "confirmar",
          check: "marü = já (como 'Marü cudue?' do seu PDF); cu- = você. Pergunta curta, combina com a legenda." },
        { a: 69.7, b: 73.5, quem: "P", tcn: "Tchanaxügütae ngẽma popera", pt: "Vou deixar esta revista com você.", fonte: "ouvido",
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
  }
};
