// Fase 1: Bloco 0 (primeiras palavras com imagem) e Carteira (consulta rápida).
// Ticuna só de fontes reais, em grafia do Brasil. Fontes:
//   L100 = Lista com 100 palavras · FRA = Frases da pregação · A1/A2/A4/A5 = Aulas · MAN = Manual de sobrevivência
//   RES = Pronomes e prefixos - Resumo · DIC = Dicionário SIL Ticuna–Espanhol · LIV = livros (Seja Feliz / Histórias da Bíblia)
// "img" é provisório (emoji) até chegarem os cartões desenhados; quando existir o arquivo em img/vocab/<id>.png ele é usado.
window.FASE1 = {
  bloco0: [
    { id: "b0-1", titulo: "Primeiras palavras", icone: "👋", itens: [
      { id: "numae", tcn: "Numaẽ", foto: "img/b0/numae.jpg", pt: "oi (para uma pessoa)", img: "👋", fonte: "FRA" },
      { id: "numangue", tcn: "Numangüe", foto: "img/b0/numangue.jpg", pt: "oi (para várias pessoas)", img: "👨‍👩‍👧", fonte: "FRA" },
      { id: "ngu", tcn: "ngu", foto: "img/b0/ngu.jpg", pt: "sim", img: "✅", fonte: "L100" },
      { id: "tama", tcn: "tama", foto: "img/b0/tama.jpg", pt: "não", img: "❌", fonte: "L100" },
      { id: "moetchi", tcn: "moẽtchi", foto: "img/b0/moetchi.jpg", pt: "obrigado", img: "🙏", fonte: "L100" },
      { id: "paatchica", tcn: "paãtchica", foto: "img/b0/paatchica.jpg", pt: "por favor", img: "🤲", fonte: "L100" },
      { id: "wenaguaru", tcn: "Wenaguarü", foto: "img/b0/wenaguaru.jpg", pt: "até a próxima", img: "🚶", fonte: "FRA" }
    ] },
    { id: "b0-2", titulo: "Pessoas e casa", icone: "🏠", itens: [
      { id: "yatu", tcn: "yatü", foto: "img/b0/yatu.jpg", pt: "homem; também macho (animal)", img: "👨", fonte: "L100" },
      { id: "nge", tcn: "nge", foto: "img/b0/nge.jpg", pt: "mulher", img: "👩", fonte: "L100" },
      { id: "buu", tcn: "buü̃", foto: "img/b0/buu.jpg", pt: "criança", img: "🧒", fonte: "L100" },
      { id: "amucu", tcn: "amücü", foto: "img/b0/amucu.jpg", pt: "amigo", img: "🤝", fonte: "L100" },
      { id: "natanuu", tcn: "natanüü̃", foto: "img/b0/natanuu.jpg", pt: "família", img: "👨‍👩‍👧‍👦", fonte: "L100" },
      { id: "ipata", tcn: "ĩpata", foto: "img/b0/ipata.jpg", pt: "casa", img: "🏠", fonte: "L100" },
      { id: "ngutaque", tcn: "ngutaque'e", foto: "img/b0/ngutaque.jpg", pt: "reunião", img: "🧑‍🤝‍🧑", fonte: "L100" },
      { id: "tupanaaruore", tcn: "Tupanaarü Ore", foto: "img/b0/tupanaaruore.jpg", pt: "a Bíblia (Palavra de Deus)", img: "📖", fonte: "FRA" }
    ] },
    { id: "b0-3", titulo: "Natureza", icone: "🌳", itens: [
      { id: "dau", tcn: "daũ", foto: "img/b0/dau.jpg", pt: "céu", img: "☁️", fonte: "DIC" },
      { id: "uacu", tcn: "üacü", foto: "img/b0/uacu.jpg", pt: "sol", img: "☀️", fonte: "L100" },
      { id: "eta", tcn: "ẽta", foto: "img/b0/eta.jpg", pt: "estrela", img: "⭐", fonte: "L100" },
      { id: "napuu", tcn: "napuü", foto: "img/b0/napuu.jpg", pt: "chuva", img: "🌧️", fonte: "L100" },
      { id: "buanecu", tcn: "buanecü", foto: "img/b0/buanecu.jpg", pt: "vento, ar", img: "🌬️", fonte: "L100" },
      { id: "natu", tcn: "natü", foto: "img/b0/natu.jpg", pt: "rio", img: "🏞️", fonte: "L100" },
      { id: "dea", tcn: "deá", foto: "img/b0/dea.jpg", pt: "água", img: "💧", fonte: "L100" },
      { id: "naiwa", tcn: "naĩwa", foto: "img/b0/naiwa.jpg", pt: "floresta, mata", img: "🌳", fonte: "L100" },
      { id: "naane", tcn: "naane", foto: "img/b0/naane.jpg", pt: "terra, mundo, chão; também roça, horta", img: "🌎", fonte: "L100" },
      { id: "uu", tcn: "üü", foto: "img/b0/uu.jpg", pt: "fogo, brasa, fogueira, lenha", img: "🔥", fonte: "L100" }
    ] },
    { id: "b0-4", titulo: "Animais", icone: "🐕", itens: [
      { id: "airu", tcn: "airu", foto: "img/b0/airu.jpg", pt: "cachorro", img: "🐕", fonte: "MAN" },
      { id: "tchoni", tcn: "tchoni", foto: "img/b0/tchoni.jpg", pt: "peixe", img: "🐟", fonte: "L100" },
      { id: "weri", tcn: "weri", foto: "img/b0/weri.jpg", pt: "pássaro, ave", img: "🐦", fonte: "MAN" },
      { id: "weriacu", tcn: "weriãcü", foto: "img/b0/weriacu.jpg", pt: "passarinho, filhote de pássaro", img: "🐣", fonte: "MAN" },
      { id: "ota", tcn: "ota", foto: "img/b0/ota.jpg", pt: "galinha, galo", img: "🐔", fonte: "MAN" },
      { id: "woca", tcn: "woca", foto: "img/b0/woca.jpg", pt: "gado: vaca, boi", img: "🐄", fonte: "MAN" },
      { id: "carneru", tcn: "carneru", foto: "img/b0/carneru.jpg", pt: "ovelha", img: "🐑", fonte: "MAN" },
      { id: "carneruacu", tcn: "carneruãcü", foto: "img/b0/carneruacu.jpg", pt: "cordeiro, filhote da ovelha", img: "🐏", fonte: "MAN" },
      { id: "atape", tcn: "ãtape", foto: "img/b0/atape.jpg", pt: "cobra", img: "🐍", fonte: "MAN" },
      { id: "yoca", tcn: "yoca", foto: "img/b0/yoca.jpg", pt: "jacaré", img: "🐊", fonte: "MAN" },
      { id: "maicu", tcn: "maicu", foto: "img/b0/maicu.jpg", pt: "macaco", img: "🐒", fonte: "MAN" },
      { id: "tori", tcn: "tori", foto: "img/b0/tori.jpg", pt: "tartaruga, tracajá", img: "🐢", fonte: "MAN" }
    ] },
    { id: "b0-5", titulo: "O corpo", icone: "👁️", nota: "O na- do começo quer dizer \"dele\": naeru = a cabeça dele. É assim que as partes do corpo aparecem no dicionário.", itens: [
      { id: "naeru", tcn: "naeru", foto: "img/b0/naeru.jpg", pt: "cabeça (dele); também chefe, líder", img: "🙂", fonte: "L100" },
      { id: "naetu", tcn: "naetü", foto: "img/b0/naetu.jpg", pt: "olho (dele)", img: "👁️", fonte: "L100" },
      { id: "naa", tcn: "naã", foto: "img/b0/naa.jpg", pt: "boca (dele)", img: "👄", fonte: "L100" },
      { id: "natchie", tcn: "natchiẽ", foto: "img/b0/natchie.jpg", pt: "ouvido (dele)", img: "👂", fonte: "L100" },
      { id: "narau", tcn: "naraü̃", foto: "img/b0/narau.jpg", pt: "nariz (dele)", img: "👃", fonte: "L100" },
      { id: "nacutu", tcn: "nacutü", foto: "img/b0/nacutu.jpg", pt: "pé (dele)", img: "🦶", fonte: "L100" }
    ] },
    { id: "b0-6", titulo: "Dia e noite", icone: "🌙", itens: [
      { id: "nguneu", tcn: "nguneü̃", foto: "img/b0/nguneu.jpg", pt: "dia", img: "📅", fonte: "L100" },
      { id: "pamama", tcn: "pa'mama", foto: "img/b0/pamama.jpg", pt: "manhã, cedo (ao amanhecer)", img: "🌅", fonte: "MAN" },
      { id: "yauanecu", tcn: "yauanecü", foto: "img/b0/yauanecu.jpg", pt: "tarde, de tarde", img: "🌇", fonte: "MAN" },
      { id: "tchutacu", tcn: "tchutacü", foto: "img/b0/tchutacu.jpg", pt: "noite", img: "🌙", fonte: "L100" },
      { id: "nhuma", tcn: "nhu'ma", foto: "img/b0/nhuma.jpg", pt: "hoje, agora", img: "👇", fonte: "MAN" },
      { id: "ine", tcn: "ĩné", foto: "img/b0/ine.jpg", pt: "ontem", img: "⬅️", fonte: "L100" }
    ] },
    { id: "b0-7", titulo: "Como é?", icone: "👍", itens: [
      { id: "meu", tcn: "meü̃", foto: "img/b0/meu.jpg", pt: "bom, bonito", img: "👍", fonte: "L100" },
      { id: "tchieu", tcn: "tchieü̃", foto: "img/b0/tchieu.jpg", pt: "ruim, mau; também maldade, pecado", img: "👎", fonte: "L100" },
      { id: "au", tcn: "aü̃", foto: "img/b0/au.jpg", pt: "grande", img: "🐘", fonte: "L100" },
      { id: "iruira", tcn: "íruíra", foto: "img/b0/iruira.jpg", pt: "pequeno", img: "🐜", fonte: "L100" },
      { id: "muutchi", tcn: "muũtchi", foto: "img/b0/muutchi.jpg", pt: "muito", img: "🍎🍎🍎", fonte: "L100" },
      { id: "gaune", tcn: "gaũné", foto: "img/b0/gaune.jpg", pt: "frio", img: "🥶", fonte: "L100" },
      { id: "naiane", tcn: "naiané", foto: "img/b0/naiane.jpg", pt: "quente, calor", img: "🥵", fonte: "L100" }
    ] },
    { id: "b0-8", titulo: "Contar até 5", icone: "✋", nota: "O Ticuna conta com as mãos: cinco é wüimepü, \"uma mão\".", itens: [
      { id: "wui", tcn: "wüi", foto: "img/b0/wui.jpg", pt: "um, uma (1)", img: "☝️", fonte: "A5" },
      { id: "tare", tcn: "tare", foto: "img/b0/tare.jpg", pt: "dois (2)", img: "✌️", fonte: "A5" },
      { id: "tamaepu", tcn: "tamaepü", foto: "img/b0/tamaepu.jpg", pt: "três (3)", img: "3️⃣", fonte: "A5" },
      { id: "agumucu", tcn: "agümücü", foto: "img/b0/agumucu.jpg", pt: "quatro (4)", img: "4️⃣", fonte: "A5" },
      { id: "wuimepu", tcn: "wüimepü", foto: "img/b0/wuimepu.jpg", pt: "cinco (5), \"uma mão\"", img: "🖐️", fonte: "A5" }
    ] }
  ],

  // ---------------- Carteira ----------------
  carteira: [
    { id: "pron", titulo: "Pronomes", sub: "eu, você, ele… e o começo do verbo", fonte: "Aula 1, Aula 2 e Resumo de pronomes",
      tabela: { cab: ["Quem", "Pronome", "Recebe (me, te)", "De quem (meu)", "Começo do verbo"], linhas: [
        ["eu", "tchama", "tchoü̃", "tchorü", "tcha-, tchi-"],
        ["você", "cuma", "cuü̃", "curü", "cu-, qui-"],
        ["ele", "nüma", "nüü̃", "norü", "na-, ni-"],
        ["ela", "tüma (Bíblia: ngĩma)", "tüü̃ (ngĩü̃)", "tümaarü (ngĩrü)", "i-, ta-"],
        ["nós, sem quem ouve", "tomagü", "toü̃", "torü", "ta- … -gü"],
        ["nós, com quem ouve", "yiemagü", "tüü̃", "torü", "ta- … -gü"],
        ["vocês", "pemagü", "peü̃", "perü", "pe-, pi- … -gü"],
        ["eles", "nümagü", "nüü̃", "norü", "na- … -gü"]
      ] },
      frases: [
        { tcn: "Tchapuracü.", pt: "Eu trabalho.", fonte: "A4" },
        { tcn: "Cupuracü.", pt: "Você trabalha.", fonte: "A4" },
        { tcn: "Napuracü.", pt: "Ele trabalha.", fonte: "A4" },
        { tcn: "Tapuracüe.", pt: "Nós trabalhamos.", fonte: "A1" },
        { tcn: "Pepuracüe.", pt: "Vocês trabalham.", fonte: "A1" },
        { tcn: "Tchama rü Yeuwaarü Orearü Uruü̃ tchiĩ.", pt: "Eu sou Testemunha de Jeová.", fonte: "A1" },
        { tcn: "Cuma nüü̃ cucua' i Tupanaéga?", pt: "Você sabe o nome de Deus?", fonte: "A1" },
        { tcn: "Nüma rü nidawe.", pt: "Ele está doente.", fonte: "A1" },
        { tcn: "Tomagü rü wüitama ya Tupana Aicumacüü̃ ticua'üüü̃gü.", pt: "Nós adoramos apenas o Deus verdadeiro.", fonte: "A1" },
        { tcn: "Ngĩmagü rü Yeuwaü̃ ingetchaü̃gü.", pt: "Elas amavam a Jeová.", fonte: "A1" }
      ] },
    { id: "verb", titulo: "Verbos com me, te, lhe", sub: "quem recebe vem antes do verbo", fonte: "Aula 2",
      grupos: [
        { nome: "ajudar · nüü̃ narüngü̃ẽẽ", frases: [
          { tcn: "Tupanaarü Ore tchoü̃ narüngü̃ẽẽ.", pt: "A Bíblia me ajuda." },
          { tcn: "Tupanaarü Ore cuü̃ narüngü̃ẽẽ.", pt: "A Bíblia te ajuda." },
          { tcn: "Tupanaarü Ore nüü̃ narüngü̃ẽẽ.", pt: "A Bíblia ajuda ele (eles)." },
          { tcn: "Tupanaarü Ore tüü̃ narüngü̃ẽẽ.", pt: "A Bíblia nos ajuda." },
          { tcn: "Tupanaarü Ore peü̃ narüngü̃ẽẽ.", pt: "A Bíblia ajuda vocês." } ] },
        { nome: "cuidar · nüna nadau", frases: [
          { tcn: "Yeuwa tchona nadau.", pt: "Jeová cuida de mim." },
          { tcn: "Yeuwa cuna nadau.", pt: "Jeová cuida de você." },
          { tcn: "Yeuwa nüna nadau.", pt: "Jeová cuida dele (deles)." },
          { tcn: "Yeuwa tüna nadau.", pt: "Jeová cuida de nós." },
          { tcn: "Yeuwa pena nadau.", pt: "Jeová cuida de vocês." } ] },
        { nome: "dar · nüna nanaã", frases: [
          { tcn: "Yeuwa tchona nanaã i norü pora.", pt: "Jeová me dá o seu poder." },
          { tcn: "Yeuwa cuna nanaã i norü pora.", pt: "Jeová dá a você o seu poder." },
          { tcn: "Yeuwa tüna nanaã i norü pora.", pt: "Jeová dá a ela o seu poder." },
          { tcn: "Yeuwa pena nanaã i norü pora.", pt: "Jeová dá a vocês o seu poder." } ] },
        { nome: "escutar · nüü̃ naĩnü", frases: [
          { tcn: "Yeuwa rü tchoü̃ naĩnü.", pt: "Jeová me escuta." },
          { tcn: "Yeuwa rü cuü̃ naĩnü.", pt: "Jeová te escuta." },
          { tcn: "Yeuwa rü peü̃ naĩnü.", pt: "Jeová escuta vocês." } ] },
        { nome: "convidar · nüna nau", frases: [
          { tcn: "Rü tchona nau na napatawa tchaũü̃ca'.", pt: "Ele me convidou para ir na casa dele." },
          { tcn: "Rü cuna nau na napatawa cũü̃ca'.", pt: "Ele te convidou para ir na casa dele." },
          { tcn: "Rü tüna nau na napatawa taĩü̃ca'.", pt: "Ele nos convidou para ir na casa dele." } ] },
        { nome: "saber, conhecer · nüü̃ nacua'", frases: [
          { tcn: "Rü nüü̃ tchacua' na Yeuwa tchoü̃ nacua'.", pt: "Eu sei que Jeová me conhece." },
          { tcn: "Rü nüü̃ tchacua' na Yeuwa cuü̃ nacua'.", pt: "Eu sei que Jeová te conhece." } ] }
      ] },
    { id: "ser", titulo: "Ser e perguntas", sub: "eu sou, você é · quem? o quê? onde?", fonte: "Aulas 4 e 5",
      tabela: { cab: ["Quem", "Ser (vem no fim da frase)"], linhas: [
        ["eu sou", "tchiĩ"], ["você é", "quiĩ"], ["ele é", "niĩ"], ["ela é", "tiĩ"],
        ["nós somos", "tiĩgü"], ["vocês são", "piĩgü"], ["eles são", "niĩgü"] ] },
      tabela2: { cab: ["Pergunta", "Quer dizer"], linhas: [
        ["Teé", "quem?"], ["Ta'acü", "o quê? qual?"], ["Ngetá", "onde?"], ["Nhuãcü", "como?"],
        ["Nhugu", "quando?"], ["Nhure", "quanto?"], ["Tü'cüü̃", "por quê?"], ["Ngeü̃rüüü̃", "qual?"],
        ["E'na", "será que…? (pergunta de sim ou não)"], ["Erü", "porque (na resposta)"] ] },
      frases: [
        { tcn: "Teé niĩ ya Yeuwa?", pt: "Quem é Jeová?", fonte: "LIV" },
        { tcn: "Ta'acü niĩ i cuéga?", pt: "Qual é o seu nome?", fonte: "A5" },
        { tcn: "Ngetá cuũ?", pt: "Onde você está indo?", fonte: "MAN" },
        { tcn: "Tü'cüü̃ duü̃ü̃gü nayue?", pt: "Por que as pessoas morrem?", fonte: "MAN" },
        { tcn: "E'na Tupana nidora? Taguma!", pt: "Será que Deus mente? Nunca!", fonte: "MAN" }
      ] },
    { id: "ped", titulo: "Pedacinhos das palavras", sub: "começos, finais e a regra T.E.N.Y", fonte: "Manual e Resumo",
      texto: "A palavra Ticuna é montada em blocos: o começo diz quem, o meio é a ideia, o fim acrescenta detalhes. ta + nawa'e + gü + ü̃ = nós precisamos.",
      tabela: { cab: ["Final", "Quer dizer", "Exemplo"], linhas: [
        ["-gü", "plural (mais de um)", "duü̃ü̃gü = pessoas"],
        ["-arü", "de (dono)", "Tupanaarü Ore = Palavra de Deus"],
        ["-wa", "em, onde", "tchapatawa = na minha casa"],
        ["-maã", "com", "tamaã = com a gente"],
        ["-gu", "em, no dia; e o -gu do se/quando", "nguneü̃gu = num dia"],
        ["-tchiga", "sobre", "ngẽmatchiga = sobre isso"],
        ["-ca'", "para", "Ngutaque'eca' = para a reunião"],
        ["-gagu", "por causa de", "ngẽmagagu = por causa disso"],
        ["-tchi", "muito", "moẽtchi = muito obrigado"],
        ["-tchaü̃", "querer", "tchaugütaetchaü̃ = quero ler"],
        ["tá", "vai (futuro)", "tchataegu tá = eu vou voltar"],
        ["marü", "já", "marü cutchibü? = já comeu?"] ] },
      regra: { titulo: "Regra T.E.N.Y", texto: "Depois de Tchi (se), Ega (se), Ngẽguma (quando) e Yeguma (quando, no passado), o primeiro verbo ganha -gu no fim.", exemplo: { tcn: "Tchi cunawa'egu cuü̃ tchanamu i curü Whatsappwa.", pt: "Se você quiser, eu te envio no seu WhatsApp." } } },
    { id: "fam", titulo: "Famílias de palavras", sub: "palavras que se explicam: céu + de lá = anjo", fonte: "Dicionário SIL, Manual e livros",
      familias: [
        { fim: "-cüã'", quer: "morador de, natural de", ex: [["daũcüã'", "daũ (céu) + de lá", "anjo"], ["São Paulocüã", "São Paulo + de lá", "paulista"], ["ĩanecüã'", "ĩane (cidade) + de lá", "morador da cidade"], ["naanecüã'", "naane (mundo) + de lá", "gente do mundo"]] },
        { fim: "-ruü̃", quer: "quem faz", ex: [["ugütaeruü̃", "ugütae (ler) + quem faz", "leitor"], ["ngü̃ẽẽruü̃", "ngü̃ẽẽ (ajudar) + quem faz", "ajudante"], ["we'ruü̃", "we' (mostrar) + quem faz", "demonstração"]] },
        { fim: "-ẽẽ", quer: "fazer ficar", ex: [["nataãẽẽẽ", "taãẽ (feliz) + fazer ficar", "anima"], ["naporaẽẽ", "pora (força) + fazer ficar", "fortalece"], ["nagutchaẽẽ", "gutcha (difícil) + fazer ficar", "atrapalha"]] },
        { fim: "-pata", quer: "casa de", ex: [["Ngutaque'epataü̃", "ngutaque'e (reunião) + casa", "Salão do Reino"], ["Yeuwapata", "Yeuwa + casa", "templo, casa de Jeová"]] },
        { fim: "-ãcü", quer: "filhote, pequeno", ex: [["carneruãcü", "carneru (ovelha) + filhote", "cordeiro"], ["weriãcü", "weri (pássaro) + filhote", "passarinho"]] },
        { fim: "i-", quer: "transforma coisa em ação", ex: [["imaü̃", "maü̃ (vida) + i-", "viver"]] }
      ] },
    { id: "som", titulo: "Pronúncia", sub: "como se lê o Ticuna", fonte: "Manual de sobrevivência",
      tabela: { cab: ["Letra", "Como se fala"], linhas: [
        ["a e i o u", "e e o sempre abertos, como é e ó"],
        ["ã ẽ ĩ õ ũ", "nasais: o som sai pelo nariz"],
        ["a' e' i'…", "parada: um cortezinho na voz, como uma tossinha. tchama = eu, tchama' = eu mato"],
        ["ü", "mostrando os dentes; u é fazendo biquinho"],
        ["ü̃", "parece \"un\"; depois de e vira \"in\" (meü̃ = mé-in)"],
        ["ng", "mistura de nh com g, do fundo da boca, como em ingá"],
        ["t", "T puro, sem chiado (como no Nordeste). ti = nós/ela; tchi = eu"],
        ["y", "como \"dj\" (Djavan)"],
        ["w", "como v (vaca)"],
        ["x", "só nas Bíblias do Peru: é uma pausa, não se lê"] ] } },
    { id: "frases", titulo: "Frases prontas", sub: "porta, revisita, estudo, reunião", fonte: "Manual, Frases para iniciar conversas e Aulas",
      situacoes: [
        { nome: "Na porta", frases: [
          { tcn: "Numaẽ / Numangüe", pt: "Olá (uma pessoa / várias)" },
          { tcn: "Nümaẽ pa cori", pt: "Olá, senhor" },
          { tcn: "Marü nhuãcü?", pt: "Tudo bem?" },
          { tcn: "Guü̃ma namé?", pt: "Todos (da família) estão bem?" },
          { tcn: "Ngetá cuũ?", pt: "Onde você está indo?" },
          { tcn: "Ngetá cupe?", pt: "Onde você mora?" },
          { tcn: "Cugutchaãẽ?", pt: "Você está ocupado?" },
          { tcn: "Nhu'ma rü i duü̃ü̃gümaã tideagü i Tupanaarü Oretchiga.", pt: "Hoje estamos falando com as pessoas sobre a Bíblia." },
          { tcn: "Tupanaarü Ore nanangãü̃ torü cagü i maü̃tchiga.", pt: "A Bíblia responde nossas perguntas sobre a vida." },
          { tcn: "Tchama rü naca' tchangu' i ticunagawa.", pt: "Estou aprendendo a língua ticuna.", fonte: "FRA" }
        ] },
        { nome: "Oferecer publicação ou vídeo", frases: [
          { tcn: "Cunawa'e wüi popera?", pt: "Quer uma publicação?" },
          { tcn: "Amare niĩ cuca'.", pt: "É um presente para você." },
          { tcn: "Nangetanüü̃ niĩ.", pt: "É de graça." },
          { tcn: "Nüü̃ cucua' cuugütae i tagawa?", pt: "Você sabe ler em Ticuna?" },
          { tcn: "Taũma natchie. Tchaugütae.", pt: "Não tem problema. Eu leio." },
          { tcn: "Cuü̃ tchanawe'tchaü̃ wüi vídeo.", pt: "Eu quero mostrar um vídeo para você." },
          { tcn: "Cuü̃ nameü̃ nhaã vídeo?", pt: "Você gostou desse vídeo?" },
          { tcn: "Cuü̃ nangẽma Whatsapp?", pt: "Você tem WhatsApp?" },
          { tcn: "Cuna tchau i torü Ngutaque'eca'.", pt: "Convido você para nossa reunião." }
        ] },
        { nome: "Despedida e volta", frases: [
          { tcn: "Moẽ i curü dea. Tchoü̃ nameü̃ cumaã tchidea!", pt: "Obrigado pela conversa. Gostei de conversar com você!" },
          { tcn: "To nguneü̃gu tchataegu tá.", pt: "Eu volto outro dia." },
          { tcn: "Nhugu tá name na tchataeguü̃ca'?", pt: "Quando é bom para eu voltar?" },
          { tcn: "Pa'mama? Yauanecü? Tchutacü?", pt: "Manhã? Tarde? Noite?" },
          { tcn: "Cunamaã / Penamaã", pt: "Tchau (para você / para vocês)" },
          { tcn: "Wenaguarü", pt: "Até a próxima" }
        ] },
        { nome: "Revisita", frases: [
          { tcn: "Nhunhaü̃ cutanüü̃?", pt: "Como está sua família?" },
          { tcn: "Nhugu tá nataegu?", pt: "Quando ele volta?" },
          { tcn: "Ngĩã naca' tangúe?", pt: "Vamos estudar?" },
          { tcn: "Ngĩã itatchigü?", pt: "Vamos sentar?" },
          { tcn: "Nayau curü popera.", pt: "Pegue sua publicação." },
          { tcn: "Nüü̃ cucua' te'é Tupanaarü Oreca' nanguetchaü̃?", pt: "Você conhece alguém que gostaria de estudar a Bíblia?" }
        ] },
        { nome: "No estudo", frases: [
          { tcn: "Ta'acü tá nawa icua'güü̃?", pt: "O que vamos aprender?" },
          { tcn: "Ü̃pa, ngĩã tayumüẽ.", pt: "Antes, vamos orar." },
          { tcn: "Name naugütae i nüíratchimaü̃.", pt: "Por favor, leia o primeiro parágrafo." },
          { tcn: "Nameẽtchi cürü ugütae!", pt: "Muito boa a sua leitura!" },
          { tcn: "Meã nüü̃ cucua' i natchimaü̃?", pt: "Você entendeu bem o parágrafo?" },
          { tcn: "Ta'acü nagu curüĩnü i ngẽmatchiga?", pt: "O que você pensa sobre esse assunto?" },
          { tcn: "Ngẽmagu cuyaõ?", pt: "Você acredita nisso?" },
          { tcn: "Ngẽmatama!", pt: "Isso mesmo!" },
          { tcn: "Cuca' tchapeme!", pt: "Parabéns!" },
          { tcn: "Ngĩã nüü̃ tadau i to natchimaü̃wa.", pt: "Vamos ver isso no outro parágrafo." }
        ] },
        { nome: "Na reunião e comentários", frases: [
          { tcn: "Meãma nuã pengugü.", pt: "Sejam bem-vindos." },
          { tcn: "Te'é ideatchaü̃?", pt: "Quem gostaria de comentar?" },
          { tcn: "Te'é nawa naugütaetchaü̃?", pt: "Quem gostaria de ler?" },
          { tcn: "Moẽ curü pora.", pt: "Obrigado pelo seu esforço." },
          { tcn: "Tchoü̃ nangu'ẽẽü̃ na…", pt: "Eu aprendi que…" },
          { tcn: "Nhaã werticurü tchoü̃ narüngü̃ẽẽü̃.", pt: "Esse texto me ajudou." },
          { tcn: "Nhaã werticurü tchoü̃ nataãẽẽẽ.", pt: "Esse texto me animou." },
          { tcn: "Ngẽma werticurü nanawe' na…", pt: "Esse versículo mostra que…" }
        ] },
        { nome: "Puxar assunto", frases: [
          { tcn: "Meãma cupeü̃?", pt: "Você dormiu bem?" },
          { tcn: "Marü cutchibü?", pt: "Já comeu?" },
          { tcn: "Ta'acü tá cutchibü?", pt: "O que você vai comer?" },
          { tcn: "E'na tá napu?", pt: "Será que vai chover?" },
          { tcn: "Nhure cunegü cuü̃ nangẽma?", pt: "Quantos filhos você tem?" },
          { tcn: "Nhuregu?", pt: "Quanto custa?" }
        ] }
      ] }
  ]
};
