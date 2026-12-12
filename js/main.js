/* ==========================================================================
   Cantina Breda di Piave — Interações e Cardápio Oficial (JavaScript Puro)
   ========================================================================== */

const CANTINA_CONFIG = {
  nome: "Cantina Breda di Piave",
  whatsapp: "5519994242463",
  telefoneFormatado: "(19) 3648-2918",
  endereco: "R. Abolição, 958 - Vila Santa Catarina, Americana - SP",
  fallbacks: {
    lasanha:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012553895_888b2a42.jpg",
    burrata:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012542355_e5aa549b.jpg",
    salao:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012535424_d8e06908.jpg",
    jardim:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012549730_5eaaf7ea.jpg",
    patio:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012594277_ffe6030c.jpg",
    corredor:
      "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012559579_67e2ed94.jpg",
  },
};

/* ==========================================================================
   Cardápio Oficial Completo — Cantina Breda di Piave
   ========================================================================== */
const MENU_DATA = {
  antipasti: {
    label: "Antipasti · Entradas",
    spotlight: {
      img: "assets/6.webp",
      fallback: CANTINA_CONFIG.fallbacks.burrata,
      alt: "Prato em destaque na Cantina Breda di Piave",
      title: "Antipasti & Entradas",
      text: "Da burrata cremosa ao carpaccio de polvo aos agrumes, entradas pensadas para compartilhar e abrir a noite com uma taça de vinho.",
    },
    groups: [
      {
        title: "Antipasti",
        sub: "Entradas",
        layout: "cards",
        items: [
          {
            name: "Couvert",
            price: 59,
            desc: "Cesta de pães variados da casa, berinjela em conserva, sardela, azeitonas pretas Azapa e manteiga Paysan Breton.",
          },
          {
            name: "Brie in Crosta",
            price: 64,
            veg: true,
            desc: "Trouxinhas de massa folhada recheadas de queijo Brie, nozes e mel aromatizado.",
          },
          {
            name: "Gamberi Croccanti",
            price: 79,
            badge: "Destaque",
            desc: "Camarões selecionados delicadamente empanados em Panko e levemente dourados, servidos com molho de mostarda Dijon e mel.",
          },
          {
            name: "Crocchetta di Prosciutto Crudo e Formaggio",
            price: 69,
            desc: "Bolinho de presunto cru italiano recheado com queijo Brie, azeite italiano e ervas, acompanhado de molho de queijo azul e mel trufado.",
          },
          {
            name: "Bruschetta al Salmone e Caviale",
            price: 69,
            desc: "Bruschetta gratinada com requeijão cremoso, coberta por salmão temperado no azeite extravirgem, limão siciliano, hortelã e flor de sal, finalizada com caviar.",
          },
          {
            name: "Bruschetta Pomodoro",
            price: 59,
            desc: "Bruschetta gratinada com queijo parmesão, tomate confit, manjericão fresco e lâminas de presunto cru.",
          },
          {
            name: "Bruschetta di Parma, Brie e Fichi al Miele Tartufo",
            price: 69,
            badge: "Assinatura",
            desc: "Bruschetta artesanal levemente tostada, coberta com presunto de Parma, queijo Brie cremoso e figos tostados, finalizada com um delicado toque de mel trufado.",
          },
          {
            name: "Insalata Verde con Burratina",
            price: 64,
            veg: true,
            desc: "Mix de rúcula e agrião acompanhado de delicadas esferas de tomate seco, nozes crocantes, mini burrata cremosa e brotos de beterraba, finalizado com redução de balsâmico e torradas.",
          },
          {
            name: "Insalata Caprese",
            price: 64,
            veg: true,
            desc: "Tomate caqui, muçarela de búfala assada na massa folhada, tomate sweet grape e manjericão na cama de folhas da estação ao molho de mostarda Dijon.",
          },
          {
            name: "Insalata Pomodoro Secco",
            price: 64,
            veg: true,
            desc: "Alface americana, rúcula, agrião, tomate seco, palmito, cebola agridoce e granola salgada ao molho de mostarda Dijon.",
          },
          {
            name: "Carpaccio di Polpo agli Agrumi",
            price: 79,
            badge: "Destaque",
            desc: "Delicadas lâminas de polvo confitado em baixa temperatura, aromatizado com ervas frescas, servido com emulsão de limão siciliano, mel e hortelã, finalizado com brotos de rúcula e torradas.",
          },
          {
            name: "Carpaccio",
            price: 69,
            desc: "Carpaccio de carne bovina ao molho de alcaparras e limão, rúcula e torradas.",
          },
          {
            name: "Burrata agli Agrumi",
            price: 69,
            badge: "Clássico",
            desc: "Burrata com tomate-cereja confit, agrumes e presunto cru italiano na redução de laranja, acompanhada de torradas.",
          },
          {
            name: "Toast con Filetto Mignon",
            price: 69,
            desc: "Filé mignon picado artesanalmente in natura, mostarda Dijon, limão siciliano, pepino snack e alcaparras, finalizado no azeite extravirgem.",
          },
          {
            name: "Steak Tartare",
            price: 59,
            desc: "Salada de folhas, filé mignon in natura, gema de ovo e pepino snack ao molho de mostarda.",
          },
        ],
      },
    ],
  },

  paste: {
    label: "Paste · Massas & Recheadas",
    spotlight: {
      img: "assets/6.webp",
      fallback: CANTINA_CONFIG.fallbacks.lasanha,
      alt: "Lasagna Classica artesanal gratinada com Grana Padano em prato de cerâmica italiana",
      title: "Massas Frescas da Casa",
      text: "Da Lasagna Classica gratinada com Grana Padano ao Sorrentino de bacalhau trufado, nossas massas são preparadas artesanalmente na cozinha da cantina.",
    },
    groups: [
      {
        title: "Paste",
        sub: "Massas",
        layout: "cards",
        items: [
          {
            name: "Pappardelli ai Gamberi",
            price: 219,
            badge: "Assinatura",
            desc: "Massa fresca da casa com toque de pimenta, aspargos e camarões pistola ao molho de vinho branco e perfume de açafrão.",
          },
          {
            name: "Spaghetti alla Carbonara",
            price: 99,
            badge: "Clássico",
            desc: "Massa grano duro, pancetta, gema de ovos e Grana Padano.",
          },
          {
            name: "Lasagna Classica",
            price: 89,
            badge: "Clássico",
            desc: "Massa fresca da casa, muçarela, molho bolonhesa e bechamel gratinada com Grana Padano.",
          },
          {
            name: "Gnocchi di Patate Baroa",
            price: 119,
            desc: "Nhoque de mandioquinha, iscas de mignon e shitake fresco ao vinho branco no molho bechamel.",
          },
          {
            name: "Gnocchi Tradizionale",
            price: 99,
            desc: "Nhoque de batata Asterix e ervas finas ao molho pomodoro com iscas de mignon.",
          },
          {
            name: "Tagliatelli ai Frutti di Mare",
            price: 229,
            desc: "Massa fresca da casa com camarões grelhados, marisco e lula ao molho de tomate fresco.",
          },
        ],
      },
      {
        title: "Paste Ripiene",
        sub: "Massas Recheadas",
        layout: "cards",
        items: [
          {
            name: "Sorrentino di Baccalà al Tartufo",
            price: 149,
            badge: "Especialidade",
            desc: "Massa fresca da casa recheada com bacalhau confitado no azeite extravirgem, alho-poró e vinho branco, ao molho bechamel trufado.",
          },
          {
            name: "Sorrentino di Anatra",
            price: 129,
            badge: "Assinatura",
            desc: "Massa fresca da casa recheada de confit de pato, cebola caramelizada e amêndoas, ao molho de manteiga e sálvia, emulsão de laranja e vinho do Porto.",
          },
          {
            name: "Ravioli Caprese",
            price: 99,
            veg: true,
            desc: "Massa fresca da casa recheada com muçarela de búfala ao molho pomodoro.",
          },
          {
            name: "Mezzaluna di Agnello",
            price: 119,
            desc: "Massa fresca da casa recheada com confit de cordeiro e queijo Brie ao molho de laranja, finalizado com gergelim negro.",
          },
        ],
      },
    ],
  },

  risotti: {
    label: "Risotti · Risotos & Per Bambini",
    spotlight: {
      img: "assets/4.webp",
      fallback: CANTINA_CONFIG.fallbacks.salao,
      alt: "Pratos e louças italianas da Cantina Breda di Piave",
      title: "Risotti & Per Bambini",
      text: "Risotos cremosos preparados no ponto exato com caldos artesanais, além das opções Per Bambini pensadas especialmente para as crianças.",
    },
    groups: [
      {
        title: "Risotti",
        sub: "Risotos",
        layout: "cards",
        items: [
          {
            name: "Risotto di Agnello",
            price: 139,
            badge: "Destaque",
            desc: "Risoto cremoso envolto em um rico demi-glace de cordeiro, acompanhado de cubos de cordeiro lentamente cozidos, cenouras glaceadas e cogumelos Paris salteados.",
          },
          {
            name: "Risotto di Salmone ai Funghi",
            price: 139,
            desc: "Cubos de salmão com cogumelos Paris e alcaparras salteados no azeite extravirgem, flambados no vinho branco, acompanhados de risoto de limão siciliano com raspas frescas.",
          },
          {
            name: "Risotto ai Frutti di Mare",
            price: 189,
            desc: "Risoto com camarões, lulas e mariscos ao molho de tomate fresco.",
          },
          {
            name: "Risotto ai Gamberi",
            price: 169,
            desc: "Risoto com camarões, palmito e vinho branco ao molho de tomate fresco e Grana Padano.",
          },
          {
            name: "Risotto di Manzo",
            price: 139,
            badge: "Clássico",
            desc: "Risoto com iscas de mignon deglaceado ao molho rôti com ragu de cogumelos.",
          },
          {
            name: "Risotto al Polpo",
            price: 199,
            badge: "Especialidade",
            desc: "Risoto com polvo salteado ao vinho branco, finalizado com fumet e acompanhado de tentáculo grelhado.",
          },
        ],
      },
      {
        title: "Per Bambini",
        sub: "Para as Crianças",
        note: "Opções infantis preparadas na hora com ingredientes suaves e frescos.",
        layout: "compact",
        items: [
          {
            name: "Iscas de mignon ou mini almôndegas",
            price: 59,
            desc: "Opção de proteína infantil",
          },
          {
            name: "Arroz branco / Tagliatelli / Penne",
            price: 59,
            desc: "Opção de massa ou arroz",
          },
          {
            name: "Batata frita / Molho pomodoro / Molho bechamel",
            price: 59,
            desc: "Acompanhamento ou molho",
          },
        ],
      },
    ],
  },

  pesci: {
    label: "Pesci · Peixes & Frutos do Mar",
    spotlight: {
      img: "assets/2.webp",
      fallback: CANTINA_CONFIG.fallbacks.corredor,
      alt: "Entrada arborizada da Cantina Breda di Piave em Americana",
      title: "Pesci & Frutti di Mare",
      text: "Polvo grelhado, bacalhau Gadus Morhua, robalo, salmão e camarões pistola harmonizados com risotos autorais e azeites selecionados.",
    },
    groups: [
      {
        title: "Pesci",
        sub: "Peixes & Frutos do Mar",
        layout: "cards",
        items: [
          {
            name: "Paella ai Frutti di Mare",
            price: 239,
            badge: "Assinatura",
            desc: "Arroz de grão longo preparado com frutos do mar salteados no azeite extravirgem, mexilhões, lulas e camarões, cogumelos Paris, pimentão vermelho e ervilhas, finalizado com camarões pistola e açafrão.",
          },
          {
            name: "Ruvettus Pretiosus al Whisky",
            price: 139,
            desc: "Lombo de carne branca macia e delicadamente amanteigada, levemente defumada e grelhada, flambada em emulsão de whisky e damascos, acompanhada de risoto de manteiga trufada.",
          },
          {
            name: "Gamberi alla Provenzale",
            price: 169,
            desc: "Camarões pistola grelhados no alho e azeite extravirgem, tomates sweet grape pelati, finalizados com vinho branco e salsinha fresca, acompanhados de purê de mandioquinha.",
          },
          {
            name: "Polpo alla Griglia",
            price: 299,
            badge: "Especialidade",
            desc: "Tentáculos de polvo grelhado acompanhado de aspargos, tomate sweet grape, cogumelo Eryngui e batata ao murro salteada na manteiga persien.",
          },
          {
            name: "Pesci Bianco Marinato",
            price: 159,
            desc: "Robalo grelhado ao molho de manteiga clarificada com alcaparras, camarões e cogumelos, acompanhado de risoto de limão siciliano (opção de legumes).",
          },
          {
            name: "Gamberi com Risotto di Lamponi",
            price: 249,
            desc: "Camarões pistola acompanhados de risoto de gorgonzola ao molho de framboesa.",
          },
          {
            name: "Pesci alla Griglia",
            price: 139,
            desc: "Filé de peixe grelhado ao molho de vinho branco, manteiga, limão e ervas, acompanhado de risoto de palmito.",
          },
          {
            name: "Salmone alla Griglia",
            price: 169,
            desc: "Salmão grelhado ao molho de maracujá aromatizado com gengibre, acompanhado de risoto de alho-poró defumado e nozes.",
          },
          {
            name: "Baccalà",
            price: 219,
            badge: "Clássico",
            desc: "Lascas de bacalhau Gadus Morhua salteadas no azeite extravirgem, lâminas de cebola, alho-poró e tomates sweet grape, acompanhadas de batatas ao murro, azeitonas Azapa e arroz cremoso com brócolis.",
          },
          {
            name: "Gamberi com Riso Rosso",
            price: 239,
            desc: "Camarões pistola grelhados ao molho laqueado, acompanhados de arroz vermelho, bacon e pimenta dedo-de-moça aromatizado com gengibre.",
          },
        ],
      },
    ],
  },

  carni: {
    label: "Carni · Carnes",
    spotlight: {
      img: "assets/6.webp",
      fallback: CANTINA_CONFIG.fallbacks.salao,
      alt: "Cozinha quente da Cantina Breda di Piave",
      title: "Carni & Cortes Nobres",
      text: "Ossobuco ao Cabernet Sauvignon, Confit d'Anatra, Saltimbocca, cortes na grelha e o famoso Polpettone recheado com burrata cremosa.",
    },
    groups: [
      {
        title: "Carni",
        sub: "Carnes",
        layout: "cards",
        items: [
          {
            name: "Polpettone alla Burratina con Gorgonzola",
            price: 149,
            badge: "Assinatura",
            desc: "Polpettone recheado com burrata cremosa, gratinado com queijo gorgonzola, acompanhado de tagliatelli ao molho de tomate sweet grape.",
          },
          {
            name: "Manzo di Agnello con Salsa alla Menta",
            price: 189,
            desc: "Paleta de cordeiro ao molho de hortelã acompanhada de risoto de queijo Brie francês.",
          },
          {
            name: "Manzo Ripieno di Formaggio Brie",
            price: 169,
            desc: "Medalhão de mignon recheado de queijo Brie ao molho reduzido balsâmico, acompanhado de risoto de açafrão servido na cesta de parmesão.",
          },
          {
            name: "Confit d'Anatra",
            price: 199,
            badge: "Especialidade",
            desc: "Confit de coxa e sobrecoxa de pato acompanhado de risoto de Grana Padano regado com azeite trufado e redução de vinho tinto e balsâmico.",
          },
          {
            name: "Filetto alla Parmigiana",
            price: 119,
            badge: "Clássico",
            desc: "Filé mignon à parmegiana acompanhado de tagliatelli fresco da casa ao molho pomodoro basílico (opção frango).",
          },
          {
            name: "Medaglione con Verdure",
            price: 149,
            desc: "Medalhão de mignon ao molho poivre e aligot de batata Asterix, acompanhado de espaguete de legumes grelhados.",
          },
          {
            name: "Filetto di Ancho",
            price: 179,
            desc: "Filé de ancho grelhado acompanhado de tagliatelli fresco da casa ao molho poivre.",
          },
          {
            name: "Chorizo alla Griglia",
            price: 169,
            desc: "Corte de chorizo grelhado acompanhado de nhoque de batatas levemente tostado, disposto sobre cama de creme aveludado de leite de amêndoas, finalizado com cogumelos salteados.",
          },
          {
            name: "Ossobuco al Vino Rosso",
            price: 129,
            badge: "Clássico",
            desc: "Ossobuco lentamente braseado em molho reduzido de legumes, tomate pelati, bacon e vinho Cabernet Sauvignon, servido com polenta cremosa gratinada.",
          },
          {
            name: "Riso di Anatra al Demi-Glace",
            price: 149,
            desc: "Arroz de grão longo envolto em lascas de pato confitado e salteado na manteiga e ervas, com toque de vinho branco e parmesão argentino, finalizado com shimeji e molho demi-glace.",
          },
          {
            name: "Saltimbocca di Manzo",
            price: 159,
            desc: "Escalope de filé mignon envolto em presunto Parma, delicadamente selado, acompanhado de purê de mandioquinha trufado e molho velouté aromatizado com ervas de Provence.",
          },
        ],
      },
    ],
  },

  dolci: {
    label: "Dolci · Sobremesas",
    spotlight: {
      img: "assets/3.webp",
      fallback: CANTINA_CONFIG.fallbacks.jardim,
      alt: "Jardim noturno iluminado na Cantina Breda di Piave",
      title: "Dolci Italiani",
      text: "Encerre a noite com clássicos como Tiramisù, Panna Cotta ai Frutti Rossi, Torta al Pistacchio ou um Affogato com expresso Constantino.",
    },
    groups: [
      {
        title: "Dolci",
        sub: "Doces & Sobremesas",
        layout: "cards",
        items: [
          {
            name: "Fichi Caramellati con Gelato",
            price: 54,
            badge: "Assinatura",
            desc: "Figos caramelizados servidos com creme azedo, sorvete artesanal de pistache e calda reduzida de vinho Memoro da Tenuta Piccini.",
          },
          {
            name: "Panna Cotta ai Frutti Rossi",
            price: 49,
            badge: "Clássico",
            desc: "Clássica panna cotta italiana delicadamente cremosa, aromatizada com fava de baunilha e finalizada com coulis de frutas vermelhas.",
          },
          {
            name: "Cioccolatino",
            price: 49,
            desc: "Bolinho de chocolate quente acompanhado de sorvete de creme (preparo: 15 min).",
          },
          {
            name: "Semifreddo",
            price: 49,
            desc: "Torta gelada italiana de chocolate e doce de leite, coberta com lâminas de amêndoas.",
          },
          {
            name: "Crema di Papaya",
            price: 49,
            desc: "Creme de mamão papaya, licor de cassis e sorvete de creme.",
          },
          {
            name: "Torta al Pistacchio",
            price: 59,
            badge: "Destaque",
            desc: "Massa de pistache com chocolate branco, acompanhada de sorvete de pistache e castanhas.",
          },
          {
            name: "Crème Brûlée",
            price: 49,
            desc: "Clássico creme francês à base de baunilha, finalizado com delicada crosta crocante de açúcar caramelizado.",
          },
          {
            name: "Pudim",
            price: 32,
            desc: "Pudim tradicional de leite condensado.",
          },
          {
            name: "Tiramisù",
            price: 59,
            badge: "Clássico",
            desc: "Camadas de biscoito champagne embebido em café, creme leve de mascarpone, finalizado com cacau.",
          },
          {
            name: "Affogato Clássico",
            price: 29,
            desc: "Gelato de creme envolvido por expresso Constantino quente.",
          },
        ],
      },
    ],
  },

  coqueteis: {
    label: "Coquetéis, Destilados & Licores",
    spotlight: {
      img: "assets/1.webp",
      fallback: CANTINA_CONFIG.fallbacks.patio,
      alt: "Pátio iluminado à noite na Cantina Breda di Piave",
      title: "Coquetelaria & Digestivos",
      text: "Do Negroni clássico com Carpano Rosso ao Aperol Spritz sob as árvores do jardim, além de whiskys, licores italianos e café expresso.",
    },
    groups: [
      {
        title: "Coquetéis",
        sub: "Clássicos & Autorais",
        layout: "cards",
        items: [
          {
            name: "Aperol Spritz",
            price: 44,
            badge: "Italiano",
            desc: "Aperol, Prosecco Brut, água com gás e laranja fatiada.",
          },
          {
            name: "Negroni",
            price: 39,
            badge: "Italiano",
            desc: "Campari, Vermute Carpano Rosso e Gin Tanqueray.",
          },
          {
            name: "Gin Tônica",
            price: 44,
            desc: "Gin Tanqueray, água tônica, zimbro, anis-estrelado e hortelã.",
          },
          {
            name: "Gin Frutas Vermelhas",
            price: 49,
            desc: "Gin Tanqueray, água tônica e frutas vermelhas.",
          },
          {
            name: "Carajillo",
            price: 32,
            desc: "Café Expresso Constantino e Licor 43.",
          },
          {
            name: "Moscow Mule",
            price: 39,
            desc: "Suco de limão, Vodka Smirnoff, xarope e espuma de gengibre.",
          },
          {
            name: "Mojito",
            price: 39,
            desc: "Rum Carta Blanca, Sprite, suco de limão e hortelã.",
          },
          {
            name: "Margarita",
            price: 42,
            desc: "Tequila Prata, suco de limão e licor de laranja (Cointreau).",
          },
          {
            name: "Margarita Blue",
            price: 45,
            desc: "Tequila Prata, suco de limão e Curaçau Blue.",
          },
          {
            name: "Piña Colada",
            price: 39,
            desc: "Rum Carta Blanca, suco de abacaxi, leite condensado e leite de coco.",
          },
          {
            name: "Tequila Sunrise",
            price: 39,
            desc: "Tequila Prata, suco de laranja e grenadine.",
          },
        ],
      },
      {
        title: "Caipirinhas, Caipiroskas & Saquerinhas",
        sub: "Frutas frescas",
        note: "Sabores disponíveis: limão, maracujá, morango ou frutas vermelhas.",
        layout: "compact",
        items: [
          { name: "Saquerinhas", price: 39, desc: "Limão, maracujá, morango ou frutas vermelhas" },
          { name: "Caipiroska (Smirnoff)", price: 45, desc: "Limão, maracujá, morango ou frutas vermelhas" },
          { name: "Caipiroska Especial (Absolut)", price: 49, desc: "Limão, maracujá, morango ou frutas vermelhas" },
          { name: "Caipirinhas (Velho Barreiro)", price: 39, desc: "Limão, maracujá, morango ou frutas vermelhas" },
          { name: "Coquetel sem Álcool", price: 39, desc: "Coquetel de frutas" },
        ],
      },
      {
        title: "Whiskys (Dose)",
        sub: "Destilados",
        layout: "compact",
        items: [
          { name: "Red Label (8 anos)", price: 39 },
          { name: "Black Label (12 anos)", price: 44 },
          { name: "Buchanan's (12 anos)", price: 46 },
          { name: "Chivas (12 anos)", price: 46 },
          { name: "Jack Daniel's", price: 49 },
        ],
      },
      {
        title: "Licores & Café",
        sub: "Para encerrar",
        layout: "compact",
        items: [
          { name: "Licor 43 (Cuarenta y Tres)", price: 34 },
          { name: "Amaro Lucano", price: 34 },
          { name: "Frangelico", price: 34 },
          { name: "Limoncello", price: 34 },
          { name: "Café Expresso Constantino", price: 9 },
        ],
      },
    ],
  },

  bebidas: {
    label: "Bevande · Bebidas",
    spotlight: {
      img: "assets/5.webp",
      fallback:
        "file:///C:/Users/ti.ghpc/.gemini/antigravity/brain/8b3cf7fa-5229-4b61-9e67-c4e617eab501/.user_uploaded/media_1797012566696_0cc002bd.jpg",
      alt: "Placa iluminada Breda di Piave Cucina Italiana",
      title: "Bevande & Carta de Vinhos",
      text: "Águas italianas, sodas artesanais, sucos frescos, cervejas selecionadas e nossa carta de vinhos disponível presencialmente e via WhatsApp.",
    },
    groups: [
      {
        title: "Águas",
        sub: "Sem gás & Com gás",
        layout: "compact",
        items: [
          { name: "Água Prata sem gás", price: 12 },
          { name: "Água Prata com gás", price: 12 },
          { name: "Acqua San Pellegrino", price: 32 },
        ],
      },
      {
        title: "Refrigerantes & Sodas",
        sub: "Gelados",
        layout: "compact",
        items: [
          { name: "Coca-Cola", price: 13 },
          { name: "Coca-Cola Zero", price: 13 },
          { name: "Sprite", price: 13 },
          { name: "Guaraná Antarctica", price: 13 },
          { name: "Guaraná Antarctica Zero", price: 13 },
          { name: "Schweppes Citrus", price: 13 },
          { name: "Água Tônica", price: 13 },
          { name: "H2OH! Limão / Limoneto", price: 13 },
          {
            name: "Soda Italiana",
            price: 29,
            desc: "Cranberry, tangerina, limão siciliano ou maçã verde",
          },
        ],
      },
      {
        title: "Sucos",
        sub: "Naturais",
        layout: "compact",
        items: [
          {
            name: "Suco Natural (1 fruta)",
            price: 16,
            desc: "Laranja, limão, abacaxi, abacaxi com hortelã, morango, maracujá ou frutas vermelhas",
          },
          { name: "Suco 2 frutas", price: 18 },
          { name: "Mitto (Uva)", price: 29 },
        ],
      },
      {
        title: "Cervejas",
        sub: "Long Neck & Especiais",
        layout: "compact",
        items: [
          { name: "Stella Artois (Long Neck)", price: 16 },
          { name: "Heineken (Long Neck)", price: 16 },
          { name: "Cerveja sem álcool (Long Neck)", price: 16 },
          { name: "Cerpa Export (Long Neck)", price: 22 },
          { name: "Paulaner Weissbier (500ml)", price: 26 },
          { name: "Baden Baden Cristal (600ml)", price: 36 },
        ],
      },
      {
        title: "Aperitivos",
        sub: "Doses",
        layout: "compact",
        items: [
          { name: "Campari", price: 34 },
          { name: "Boazinha", price: 34 },
          { name: "Seleta", price: 34 },
        ],
      },
    ],
  },
};

/* ==========================================================================
   Inicialização
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileNav();
  initLiveStatus();
  initMenuSystem();
  initLightbox();
  initReservationForm();
  initScrollReveal();
  initCurrentYear();
});

/* ==========================================================================
   1. Cabeçalho fixo ao rolar
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* ==========================================================================
   2. Menu Mobile acessível
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (!toggle || !mobileNav) return;

  const icon = toggle.querySelector("i");

  const setOpen = (isOpen) => {
    mobileNav.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    if (icon) {
      icon.className = isOpen ? "ph ph-x" : "ph ph-list";
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(mobileNav.hidden);
  });

  mobileNav.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ==========================================================================
   3. Status dinâmico de funcionamento (Horários oficiais — Americana, SP)
   Seg/Ter: Fechado | Qua/Qui: 19h-23h | Sex/Sáb: 19h-00h | Dom: 12h-15h
   ========================================================================== */
function initLiveStatus() {
  const badge = document.getElementById("liveStatusBadge");
  const textEl = document.getElementById("liveStatusText");
  if (!badge || !textEl) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Dom, 1 = Seg, 2 = Ter, 3 = Qua, 4 = Qui, 5 = Sex, 6 = Sáb
  const hour = now.getHours() + now.getMinutes() / 60;

  let isOpen = false;
  let message = "Fechado agora";

  if (day === 3 || day === 4) {
    // Quarta e Quinta: 19h às 23h
    if (hour >= 19 && hour < 23) {
      isOpen = true;
      message = "Aberto agora · até 23h";
    } else if (hour < 19) {
      message = "Fechado · Abre hoje às 19h";
    } else {
      message = "Fechado · Abre amanhã às 19h";
    }
  } else if (day === 5 || day === 6) {
    // Sexta e Sábado: 19h às 00h
    if (hour >= 19 && hour < 24) {
      isOpen = true;
      message = "Aberto agora · até 00h";
    } else {
      message = "Fechado · Abre hoje às 19h";
    }
  } else if (day === 0) {
    // Domingo: 12h às 15h
    if (hour >= 12 && hour < 15) {
      isOpen = true;
      message = "Aberto agora · até 15h";
    } else if (hour < 12) {
      message = "Fechado · Abre hoje às 12h";
    } else {
      message = "Fechado · Abre quarta às 19h";
    }
  } else {
    // Segunda e Terça: Fechado
    message = "Fechado · Abre quarta às 19h";
  }

  badge.classList.remove("is-open", "is-closed");
  badge.classList.add(isOpen ? "is-open" : "is-closed");
  textEl.textContent = message;
}

/* ==========================================================================
   4. Cardápio Interativo (Abas + Busca global sem acentos)
   ========================================================================== */
function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function formatPrice(value) {
  return `R$ ${value}`;
}

function renderCardItem(item, categoryBadge) {
  const badges = [];
  if (categoryBadge) {
    badges.push(`<span class="menu-badge is-cat">${categoryBadge}</span>`);
  }
  if (item.badge) {
    badges.push(`<span class="menu-badge">${item.badge}</span>`);
  }
  if (item.veg) {
    badges.push(`<span class="menu-badge is-veg">Vegetariano</span>`);
  }

  const metaHtml = badges.length
    ? `<div class="menu-dish-meta">${badges.join("")}</div>`
    : "";

  const descHtml = item.desc ? `<p>${item.desc}</p>` : "";

  return `
    <article class="menu-dish">
      <div>
        <div class="menu-dish-head">
          <h3>${item.name}</h3>
          <span class="menu-dish-price">${formatPrice(item.price)}</span>
        </div>
        ${metaHtml}
        ${descHtml}
      </div>
    </article>
  `;
}

function renderCompactItem(item) {
  const descHtml = item.desc
    ? `<span class="menu-compact-desc">${item.desc}</span>`
    : "";

  return `
    <div class="menu-compact-row">
      <div class="menu-compact-info">
        <span class="menu-compact-name">${item.name}</span>
        ${descHtml}
      </div>
      <span class="menu-compact-price">${formatPrice(item.price)}</span>
    </div>
  `;
}

function initMenuSystem() {
  const tabs = document.querySelectorAll(".menu-tab");
  const panel = document.getElementById("menuPanel");
  const searchInput = document.getElementById("menuSearch");
  const searchClear = document.getElementById("menuSearchClear");
  const countEl = document.getElementById("menuCount");
  const spotImg = document.getElementById("menuSpotlightImg");
  const spotTitle = document.getElementById("menuSpotlightTitle");
  const spotText = document.getElementById("menuSpotlightText");

  if (!tabs.length || !panel) return;

  let activeCategory = "antipasti";

  const updateSpotlight = (category) => {
    if (!spotImg || !spotTitle || !spotText || !category.spotlight) return;
    spotImg.dataset.fb = "";
    spotImg.dataset.fallback = category.spotlight.fallback;
    spotImg.src = category.spotlight.img;
    spotImg.alt = category.spotlight.alt;
    spotTitle.textContent = category.spotlight.title;
    spotText.textContent = category.spotlight.text;
  };

  const renderCategory = (categoryKey) => {
    const category = MENU_DATA[categoryKey];
    if (!category) return;

    let totalItems = 0;

    panel.innerHTML = category.groups
      .map((group) => {
        totalItems += group.items.length;
        const noteHtml = group.note
          ? `<p class="menu-group-note">${group.note}</p>`
          : "";

        const contentHtml =
          group.layout === "compact"
            ? `<div class="menu-list-compact">${group.items
                .map((item) => renderCompactItem(item))
                .join("")}</div>`
            : `<div class="menu-panel">${group.items
                .map((item) => renderCardItem(item))
                .join("")}</div>`;

        return `
          <div class="menu-group">
            <div class="menu-group-header">
              <h3 class="menu-group-title">${group.title}</h3>
              <span class="menu-group-sub">${group.sub}</span>
            </div>
            ${noteHtml}
            ${contentHtml}
          </div>
        `;
      })
      .join("");

    if (countEl) {
      countEl.textContent = `${totalItems} ${totalItems === 1 ? "opção" : "opções"} nesta seção`;
    }

    updateSpotlight(category);
  };

  const renderSearch = (rawQuery) => {
    const query = normalizeText(rawQuery);
    const matches = [];

    Object.values(MENU_DATA).forEach((category) => {
      category.groups.forEach((group) => {
        group.items.forEach((item) => {
          const haystack = normalizeText(
            `${item.name} ${item.desc || ""} ${group.title} ${group.sub} ${item.veg ? "vegetariano" : ""}`
          );
          if (haystack.includes(query)) {
            matches.push({ item, groupTitle: group.title });
          }
        });
      });
    });

    if (!matches.length) {
      panel.innerHTML = `
        <div class="menu-empty">
          <i class="ph ph-magnifying-glass" aria-hidden="true"></i>
          <p>Nenhum item encontrado para <strong>“${rawQuery.replace(/</g, "&lt;")}”</strong>. Experimente buscar por burrata, nhoque, camarão, pato, cordeiro ou pistache.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetMenuSearch">Ver todo o cardápio</button>
        </div>
      `;

      const resetBtn = document.getElementById("resetMenuSearch");
      if (resetBtn && searchInput) {
        resetBtn.addEventListener("click", () => {
          searchInput.value = "";
          if (searchClear) searchClear.hidden = true;
          renderCategory(activeCategory);
          searchInput.focus();
        });
      }

      if (countEl) countEl.textContent = "0 resultados";
      return;
    }

    panel.innerHTML = `
      <div class="menu-group">
        <div class="menu-group-header">
          <h3 class="menu-group-title">Resultados da busca</h3>
          <span class="menu-group-sub">${matches.length} ${matches.length === 1 ? "item" : "itens"}</span>
        </div>
        <div class="menu-panel">
          ${matches.map((m) => renderCardItem(m.item, m.groupTitle)).join("")}
        </div>
      </div>
    `;

    if (countEl) {
      countEl.textContent = `${matches.length} ${matches.length === 1 ? "resultado encontrado" : "resultados encontrados"}`;
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category;
      tabs.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });

      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      if (searchInput && searchInput.value) {
        searchInput.value = "";
        if (searchClear) searchClear.hidden = true;
      }

      renderCategory(activeCategory);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const val = searchInput.value.trim();
      if (searchClear) searchClear.hidden = !val;

      if (val.length >= 2) {
        renderSearch(val);
      } else {
        renderCategory(activeCategory);
      }
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchClear.hidden = true;
      renderCategory(activeCategory);
      searchInput.focus();
    });
  }

  renderCategory(activeCategory);
}

/* ==========================================================================
   5. Lightbox para ampliar fotografias reais
   ========================================================================== */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  let lastTrigger = null;

  const openLightbox = (trigger) => {
    const img = trigger.querySelector("img");
    if (!img) return;

    lastTrigger = trigger;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = trigger.dataset.caption || img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   6. Organizador de Reserva (Regras oficiais: confirmação no fixo + dúvidas WhatsApp)
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const nomeInput = document.getElementById("resNome");
  const telInput = document.getElementById("resTelefone");
  const dataInput = document.getElementById("resData");
  const horarioSelect = document.getElementById("resHorario");
  const errNome = document.getElementById("errNome");
  const errTelefone = document.getElementById("errTelefone");
  const errData = document.getElementById("errData");
  const feedback = document.getElementById("formFeedback");
  const summaryBox = document.getElementById("reservationSummary");
  const summaryText = document.getElementById("summaryText");
  const summaryWhatsappLink = document.getElementById("summaryWhatsappLink");
  const copySummaryBtn = document.getElementById("copySummaryBtn");

  if (!form || !nomeInput || !telInput || !dataInput || !horarioSelect) return;

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dataInput.min = `${yyyy}-${mm}-${dd}`;

  const getWeekdayFromISO = (isoDate) => {
    const parts = isoDate.split("-").map(Number);
    if (parts.length !== 3) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]).getDay();
  };

  const formatDateBR = (isoDate) => {
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  };

  const weekdayNames = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];

  dataInput.addEventListener("change", () => {
    errData.textContent = "";
    dataInput.removeAttribute("aria-invalid");
    feedback.hidden = true;
    feedback.classList.remove("is-warning");

    if (!dataInput.value) return;
    const weekday = getWeekdayFromISO(dataInput.value);

    if (weekday === 1 || weekday === 2) {
      feedback.textContent =
        "A Cantina Breda di Piave não abre às segundas e terças-feiras. Escolha uma data entre quarta e domingo.";
      feedback.classList.add("is-warning");
      feedback.hidden = false;
    } else if (weekday === 0) {
      horarioSelect.value = "12:00 (Almoço de Domingo)";
      feedback.textContent =
        "Aos domingos servimos almoço das 12h às 15h. Ajustamos o horário sugerido para você.";
      feedback.hidden = false;
    } else if (weekday === 3 || weekday === 4) {
      if (horarioSelect.value.includes("Domingo")) {
        horarioSelect.value = "20:00 (Jantar)";
      }
      feedback.textContent =
        "Às quartas e quintas-feiras funcionamos das 19h às 23h.";
      feedback.hidden = false;
    } else if (horarioSelect.value.includes("Domingo")) {
      horarioSelect.value = "20:00 (Jantar)";
    }
  });

  if (copySummaryBtn && summaryText) {
    copySummaryBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(summaryText.textContent);
        copySummaryBtn.innerHTML =
          '<i class="ph ph-check" aria-hidden="true"></i> Copiado';
        setTimeout(() => {
          copySummaryBtn.innerHTML =
            '<i class="ph ph-copy" aria-hidden="true"></i> Copiar dados';
        }, 2200);
      } catch {
        copySummaryBtn.textContent = "Selecione o texto acima";
      }
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let valid = true;
    errNome.textContent = "";
    if (errTelefone) errTelefone.textContent = "";
    errData.textContent = "";
    nomeInput.removeAttribute("aria-invalid");
    telInput.removeAttribute("aria-invalid");
    dataInput.removeAttribute("aria-invalid");
    feedback.hidden = true;
    feedback.classList.remove("is-warning");

    const nome = nomeInput.value.trim();
    const telefone = telInput.value.trim();
    const telefoneDigits = telefone.replace(/\D/g, "");
    const data = dataInput.value;

    if (nome.length < 2) {
      errNome.textContent = "Informe seu nome para registrar a reserva.";
      nomeInput.setAttribute("aria-invalid", "true");
      valid = false;
    }

    if (telefoneDigits.length < 8) {
      if (errTelefone) {
        errTelefone.textContent =
          "Informe um telefone válido (a reserva fica no seu nome e telefone).";
      }
      telInput.setAttribute("aria-invalid", "true");
      valid = false;
    }

    let weekday = null;
    if (!data) {
      errData.textContent = "Selecione a data desejada.";
      dataInput.setAttribute("aria-invalid", "true");
      valid = false;
    } else {
      weekday = getWeekdayFromISO(data);
      if (weekday === 1 || weekday === 2) {
        errData.textContent =
          "Fechamos às segundas e terças. Selecione entre quarta e domingo.";
        dataInput.setAttribute("aria-invalid", "true");
        valid = false;
      }
    }

    if (!valid) return;

    const pessoas = document.getElementById("resPessoas").value;
    const horario = horarioSelect.value;
    const ambiente = document.getElementById("resAmbiente").value;
    const obs = document.getElementById("resObs").value.trim();
    const diaSemana = weekday !== null ? weekdayNames[weekday] : "";

    const linhasResumo = [
      `Nome: ${nome}`,
      `Telefone: ${telefone}`,
      `Data: ${formatDateBR(data)} (${diaSemana})`,
      `Horário: ${horario}`,
      `Pessoas: ${pessoas}`,
      `Ambiente preferido: ${ambiente}`,
    ];

    if (obs) {
      linhasResumo.push(`Observação: ${obs}`);
    }

    const resumoFinal = linhasResumo.join("\n");

    const msgWhatsapp = [
      `Olá, ${CANTINA_CONFIG.nome}! Tenho uma dúvida antes de confirmar minha reserva pelo telefone fixo:`,
      ``,
      resumoFinal,
    ].join("\n");

    if (summaryText && summaryBox && summaryWhatsappLink) {
      summaryText.textContent = resumoFinal;
      summaryWhatsappLink.href = `https://wa.me/${CANTINA_CONFIG.whatsapp}?text=${encodeURIComponent(
        msgWhatsapp
      )}`;
      summaryBox.hidden = false;
      summaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    feedback.textContent =
      "Dados organizados! Agora ligue no fixo (19) 3648-2918 para confirmar sua reserva com a equipe (tolerância de 15 min, exceto datas comemorativas).";
    feedback.hidden = false;
  });
}

/* ==========================================================================
   7. Animação suave de entrada no scroll (respeita prefers-reduced-motion)
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   8. Ano dinâmico no rodapé
   ========================================================================== */
function initCurrentYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = String(new Date().getFullYear());
}
