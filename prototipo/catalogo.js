(() => {
  const stores = [
    {
      id: "atelier-barro-papel",
      name: "Ateliê Barro & Papel",
      artisan: "Fernanda Souza",
      city: "Campinas",
      state: "SP",
      shortDescription: "Cerâmicas, papelaria botânica e peças para casa feitas à mão em pequenos lotes.",
      story: "O Ateliê Barro & Papel nasceu em Campinas da vontade de unir modelagem manual em argila, encadernação artesanal e ilustrações inspiradas na flora brasileira. Cada peça passa por secagem lenta e acabamento cuidadoso para levar aconchego e autenticidade ao dia a dia.",
      banner: {
        src: "https://images.pexels.com/photos/7262744/pexels-photo-7262744.jpeg?auto=compress&w=1200&h=520&dpr=1",
        alt: "Peças de cerâmica artesanal sobre mesa de madeira em oficina",
        credit: "https://www.pexels.com/photo/handmade-pottery-on-table-in-workshop-7262744/"
      },
      theme: {
        isDefault: true,
        paper: "#fbf8f2",
        paperGlow: "rgba(234, 215, 187, .22)",
        surface: "#fffefa",
        line: "#e9e4da",
        accent: "#bb6248",
        accentDark: "#954a36",
        accentSoft: "#fff9f3",
        accentBorder: "#e8cbbd",
        heroStart: "#7d4031",
        heroEnd: "#b9654b",
        eyebrow: "#f2d5be",
        subtitle: "#fae7d8"
      }
    },
    {
      id: "fios-do-sol",
      name: "Fios do Sol",
      artisan: "Lia Martins",
      city: "Salvador",
      state: "BA",
      shortDescription: "Crochê autoral, amigurumis e acessórios feitos ponto a ponto com fios naturais.",
      story: "Criado em Salvador por Lia Martins, o ateliê Fios do Sol transforma novelos de algodão e detalhes delicados em bolsas, brincos leves e amigurumis afetivos. Trabalhamos sem pressa, valorizando pontos tradicionais do crochê combinados a cores intensas e contemporâneas.",
      banner: {
        src: "https://images.pexels.com/photos/5788376/pexels-photo-5788376.jpeg?auto=compress&w=1200&h=520&dpr=1",
        alt: "Cesto trançado com fios de lã borgonha e agulhas de madeira sob luz quente",
        credit: "https://www.pexels.com/photo/cozy-wicker-basket-filled-with-burgundy-yarn-and-wooden-knitting-needles-in-warm-sunlight-5788376/"
      },
      theme: {
        isDefault: false,
        paper: "#fbf4f6",
        paperGlow: "rgba(180, 108, 128, .18)",
        surface: "#fffbfc",
        line: "#eadde1",
        accent: "#7e3547",
        accentDark: "#5e2433",
        accentSoft: "#fdf3f6",
        accentBorder: "#e2c0c9",
        heroStart: "#521f2d",
        heroEnd: "#8b3c50",
        eyebrow: "#f3d5dc",
        subtitle: "#fce8ed"
      }
    },
    {
      id: "casa-da-mata",
      name: "Casa da Mata",
      artisan: "Caio Nascimento",
      city: "Curitiba",
      state: "PR",
      shortDescription: "Velas botânicas, sabonetes naturais e têxteis em tear para rituais de calma.",
      story: "Em Curitiba, Caio Nascimento conduz a Casa da Mata com foco em matérias-primas vegetais e processos de baixo impacto. Das velas aromáticas em cera vegetal aos sabonetes com ervas e mantas de tear manual, tudo é pensado para criar pausas tranquilas dentro de casa.",
      banner: {
        src: "https://images.pexels.com/photos/10155373/pexels-photo-10155373.jpeg?auto=compress&w=1200&h=520&dpr=1",
        alt: "Sabonetes artesanais e folhas verdes de eucalipto em cesto trançado",
        credit: "https://www.pexels.com/photo/green-leaves-and-soaps-on-brown-woven-basket-10155373/"
      },
      theme: {
        isDefault: false,
        paper: "#f3f7f1",
        paperGlow: "rgba(130, 160, 120, .20)",
        surface: "#fcfefb",
        line: "#dce5d8",
        accent: "#486644",
        accentDark: "#334b30",
        accentSoft: "#f2f7ef",
        accentBorder: "#c4d6be",
        heroStart: "#2c4129",
        heroEnd: "#4e6d4a",
        eyebrow: "#d9ead4",
        subtitle: "#eef6eb"
      }
    },
    {
      id: "oficina-vila-azul",
      name: "Oficina Vila Azul",
      artisan: "Pedro Alves",
      city: "Belo Horizonte",
      state: "MG",
      shortDescription: "Peças em madeira, costura afetiva e sabores artesanais feitos em família.",
      story: "No bairro onde funciona a Oficina Vila Azul, em Belo Horizonte, Pedro Alves reúne madeira entalhada, costura criativa para pets e receitas de geleias em pequenos lotes. O cuidado com a pintura manual e o acabamento simples guia cada criação da oficina.",
      banner: {
        src: "https://images.pexels.com/photos/20674251/pexels-photo-20674251.jpeg?auto=compress&w=1200&h=520&dpr=1",
        alt: "Mãos de artesão pintando detalhes em azul sobre peça artesanal",
        credit: "https://www.pexels.com/photo/close-up-of-blue-pottery-painting-in-progress-20674251/"
      },
      theme: {
        isDefault: false,
        paper: "#f2f6fa",
        paperGlow: "rgba(96, 138, 180, .18)",
        surface: "#fbfdff",
        line: "#dbe4ee",
        accent: "#2f5675",
        accentDark: "#203e57",
        accentSoft: "#f1f6fb",
        accentBorder: "#bfd1e2",
        heroStart: "#1d384f",
        heroEnd: "#335d80",
        eyebrow: "#d4e4f4",
        subtitle: "#ebf3fb"
      }
    },
    {
      id: "artesaos-bikeparts",
      name: "Artesão's Bikeparts",
      plan: "basic",
      artisan: "Artesão de teste",
      city: "Taboão da Serra",
      state: "SP",
      shortDescription: "Peças customizadas para bicicletas, feitas com atenção aos detalhes e materiais de qualidade.",
      story: "Artesão de teste transforma peças de bicicleta em obras personalizadas em Taboão da Serra. Cada componente é escolhido com cuidado, garantindo qualidade e durabilidade, enquanto o acabamento artesanal reflete a paixão pelo ciclismo.",
      banner: {
        src: "https://images.pexels.com/photos/2883462/pexels-photo-2883462.jpeg?auto=compress&w=1200&h=520&dpr=1",
        alt: "Mãos de artesão criando peças de bicicleta",
        credit: "https://www.pexels.com/photo/close-up-of-hands-repairing-a-bicycle-2883462/"
      },
      theme: {
        isDefault: false,
        paper: "#f3f7f1",
        paperGlow: "rgba(130, 160, 120, .20)",
        surface: "#fcfefb",
        line: "#dce5d8",
        accent: "#486644",
        accentDark: "#334b30",
        accentSoft: "#f2f7ef",
        accentBorder: "#c4d6be",
        heroStart: "#2c4129",
        heroEnd: "#4e6d4a",
        eyebrow: "#d9ead4",
        subtitle: "#eef6eb"
      }
    }
  ];

  const customization = window.AtelieStoreCustomization && window.AtelieStoreCustomization.get();
  const customStore = stores.find((store) => store.id === "artesaos-bikeparts");
  if (customization && customStore) {
    customStore.name = customization.name;
    customStore.shortDescription = customization.shortDescription;
    customStore.story = customization.story;
    if (customization.color) customStore.theme = window.AtelieStoreCustomization.theme(customization.color);
    if (customization.banner) {
      customStore.banner = { src: customization.banner, alt: `Banner de ${customization.name}`, credit: "" };
    }
  }
  const storeMap = new Map(stores.map((store) => [store.id, store]));

  const rawProducts = [
    {
      id: "vaso",
      storeId: "atelier-barro-papel",
      name: "Vaso orgânico em cerâmica",
      price: 89.9,
      productionTime: "5 a 7 dias úteis",
      productionMin: 5,
      productionMax: 7,
      category: "Casa & decoração",
      art: "art-ceramic",
      image: "https://images.pexels.com/photos/7119222/pexels-photo-7119222.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/7119222/pexels-photo-7119222.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/7119222/pexels-photo-7119222.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Dois vasos de cerâmica artesanal com textura",
      photoPage: "https://www.pexels.com/photo/ceramic-vases-on-a-white-surface-7119222/",
      photoAuthor: "Ivan S",
      label: "Feito à mão",
      description: "Vaso moldado e esmaltado à mão, com formas orgânicas e pequenas variações que tornam cada peça única.",
      photos: [
        { src: "https://images.pexels.com/photos/7119222/pexels-photo-7119222.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Vasos de cerâmica artesanal com textura", credit: "https://www.pexels.com/photo/ceramic-vases-on-a-white-surface-7119222/", caption: "Vasos artesanais em cerâmica" },
        { src: "https://images.pexels.com/photos/29286721/pexels-photo-29286721.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Vasos de cerâmica artesanal expostos em um ateliê", credit: "https://www.pexels.com/search/handmade%20ceramic%20vase/", caption: "Cerâmicas em um ateliê artesanal" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "bolsa",
      storeId: "fios-do-sol",
      name: "Bolsa de crochê Aurora",
      price: 148,
      productionTime: "7 a 10 dias úteis",
      productionMin: 7,
      productionMax: 10,
      category: "Acessórios",
      art: "art-crochet",
      image: "https://images.pexels.com/photos/30224898/pexels-photo-30224898.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/30224898/pexels-photo-30224898.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/30224898/pexels-photo-30224898.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Bolsa de crochê com bordado floral sobre uma manta",
      photoPage: "https://www.pexels.com/photo/handmade-crochet-bag-on-picnic-blanket-30224898/",
      photoAuthor: "Nur Tok",
      label: "Peça única",
      description: "Bolsa de crochê feita ponto a ponto com fio de algodão. Uma peça leve, colorida e feita para acompanhar seus dias.",
      photos: [
        { src: "https://images.pexels.com/photos/30224898/pexels-photo-30224898.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Bolsa de crochê com bordado floral sobre uma manta", credit: "https://www.pexels.com/photo/handmade-crochet-bag-on-picnic-blanket-30224898/", caption: "Bolsa artesanal de crochê" },
        { src: "https://images.pexels.com/photos/10820406/pexels-photo-10820406.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Bolsa de crochê feita à mão com detalhes em couro", credit: "https://www.pexels.com/search/handmade%20crochet%20bag/", caption: "Detalhes de uma bolsa feita à mão" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "vela",
      storeId: "casa-da-mata",
      name: "Vela botânica de lavanda",
      price: 56,
      productionTime: "2 a 3 dias úteis",
      productionMin: 2,
      productionMax: 3,
      category: "Velas & aromas",
      art: "art-candle",
      image: "https://images.pexels.com/photos/39277498/pexels-photo-39277498.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/39277498/pexels-photo-39277498.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/39277498/pexels-photo-39277498.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Velas aromáticas de lavanda com flores artificiais",
      photoPage: "https://www.pexels.com/photo/lavender-themed-aromatherapy-candle-arrangement-39277498/",
      photoAuthor: "Tamanna Rumee",
      label: "Feito em pequenos lotes",
      description: "Vela artesanal de cera vegetal com aroma suave de lavanda, produzida em pequenos lotes.",
      photos: [
        { src: "https://images.pexels.com/photos/39277498/pexels-photo-39277498.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Velas aromáticas de lavanda com flores artificiais", credit: "https://www.pexels.com/photo/lavender-themed-aromatherapy-candle-arrangement-39277498/", caption: "Vela botânica de lavanda" },
        { src: "https://images.pexels.com/photos/16039589/pexels-photo-16039589.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Duas velas roxas sobre uma bandeja", credit: "https://www.pexels.com/search/lavender%20candle/", caption: "Velas aromáticas em tons de lavanda" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "brincos",
      storeId: "fios-do-sol",
      name: "Brincos Folha dourada",
      price: 72,
      productionTime: "3 a 5 dias úteis",
      productionMin: 3,
      productionMax: 5,
      category: "Acessórios",
      art: "art-jewelry",
      image: "https://images.pexels.com/photos/33737455/pexels-photo-33737455.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/33737455/pexels-photo-33737455.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/33737455/pexels-photo-33737455.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Brincos artesanais em exposição sobre tecido escuro",
      photoPage: "https://www.pexels.com/photo/handcrafted-bohemian-earrings-display-on-black-velvet-33737455/",
      photoAuthor: "Engin Akyurt",
      label: "Design autoral",
      description: "Brincos leves com desenho inspirado nas formas da natureza, finalizados à mão.",
      photos: [
        { src: "https://images.pexels.com/photos/33737455/pexels-photo-33737455.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Brincos artesanais em exposição sobre tecido escuro", credit: "https://www.pexels.com/photo/handcrafted-bohemian-earrings-display-on-black-velvet-33737455/", caption: "Brincos artesanais em exposição" },
        { src: "https://images.pexels.com/photos/9704263/pexels-photo-9704263.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Close de brincos feitos à mão com contas", credit: "https://www.pexels.com/search/handmade%20earrings/", caption: "Detalhe de brincos com contas" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "caderno",
      storeId: "atelier-barro-papel",
      name: "Caderno artesanal Botânica",
      price: 64,
      productionTime: "3 a 5 dias úteis",
      productionMin: 3,
      productionMax: 5,
      category: "Papelaria",
      art: "art-paper",
      image: "https://images.pexels.com/photos/7657386/pexels-photo-7657386.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/7657386/pexels-photo-7657386.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/7657386/pexels-photo-7657386.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Caderno aberto com caneta e carimbo de madeira",
      photoPage: "https://www.pexels.com/photo/close-up-shot-of-a-ballpen-on-a-notebook-7657386/",
      photoAuthor: "Cup of Couple",
      label: "Feito à mão",
      description: "Caderno artesanal com capa ilustrada, encadernação manual e papel de alta gramatura.",
      photos: [
        { src: "https://images.pexels.com/photos/7657386/pexels-photo-7657386.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Caderno aberto com caneta e carimbo de madeira", credit: "https://www.pexels.com/photo/close-up-shot-of-a-ballpen-on-a-notebook-7657386/", caption: "Caderno e materiais de papelaria" },
        { src: "https://images.pexels.com/photos/5861185/pexels-photo-5861185.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Pessoa escrevendo em um caderno", credit: "https://www.pexels.com/search/handmade%20notebook/", caption: "Caderno em uso" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "manta",
      storeId: "casa-da-mata",
      name: "Manta de algodão Raízes",
      price: 219,
      productionTime: "10 a 15 dias úteis",
      productionMin: 10,
      productionMax: 15,
      category: "Casa & decoração",
      art: "art-textile",
      image: "https://images.pexels.com/photos/29610590/pexels-photo-29610590.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/29610590/pexels-photo-29610590.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/29610590/pexels-photo-29610590.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Detalhe de tecido bege com textura e franjas",
      photoPage: "https://www.pexels.com/photo/close-up-of-soft-beige-textile-with-fringes-29610590/",
      photoAuthor: "Wolf Art",
      label: "Feito sob encomenda",
      description: "Manta de algodão produzida em tear manual. Cores e pequenos detalhes podem variar de uma peça para outra.",
      photos: [
        { src: "https://images.pexels.com/photos/29610590/pexels-photo-29610590.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Detalhe de tecido bege com textura e franjas", credit: "https://www.pexels.com/photo/close-up-of-soft-beige-textile-with-fringes-29610590/", caption: "Textura de tecido com franjas" },
        { src: "https://images.pexels.com/photos/16805285/pexels-photo-16805285.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Manta texturizada em uma cesta ao lado de uma planta", credit: "https://www.pexels.com/search/cotton%20throw%20blanket/", caption: "Manta de algodão em composição de decoração" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "sabonete",
      storeId: "casa-da-mata",
      name: "Kit de sabonetes botânicos",
      price: 42,
      productionTime: "3 a 5 dias úteis",
      productionMin: 3,
      productionMax: 5,
      category: "Autocuidado",
      art: "art-selfcare",
      image: "https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Sabonetes artesanais alinhados sobre uma superfície clara",
      photoPage: "https://www.pexels.com/photo/photo-of-bar-soaps-on-white-surface-6621470/",
      photoAuthor: "Gabby K",
      label: "Feito em pequenos lotes",
      description: "Kit demonstrativo de sabonetes artesanais com ingredientes botânicos e aromas suaves.",
      photos: [
        { src: "https://images.pexels.com/photos/6621470/pexels-photo-6621470.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Sabonetes artesanais alinhados sobre uma superfície clara", credit: "https://www.pexels.com/photo/photo-of-bar-soaps-on-white-surface-6621470/", caption: "Sabonetes artesanais em barra" },
        { src: "https://images.pexels.com/photos/10155373/pexels-photo-10155373.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Sabonetes e folhas de eucalipto em uma cesta", credit: "https://www.pexels.com/photo/green-leaves-and-soaps-on-brown-woven-basket-10155373/", caption: "Sabonetes artesanais com folhas de eucalipto" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "gravura",
      storeId: "atelier-barro-papel",
      name: "Conjunto de gravuras botânicas",
      price: 95,
      productionTime: "5 a 7 dias úteis",
      productionMin: 5,
      productionMax: 7,
      category: "Arte & ilustração",
      art: "art-print",
      image: "https://images.pexels.com/photos/39654138/pexels-photo-39654138.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/39654138/pexels-photo-39654138.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/39654138/pexels-photo-39654138.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Gravuras emolduradas expostas em uma feira de arte",
      photoPage: "https://www.pexels.com/photo/framed-prints-pricing-display-at-art-fair-39654138/",
      photoAuthor: "Eddie O",
      label: "Arte autoral",
      description: "Conjunto demonstrativo de gravuras inspiradas em folhas e formas da natureza, impressas em papel de alta gramatura.",
      photos: [
        { src: "https://images.pexels.com/photos/39654138/pexels-photo-39654138.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Gravuras emolduradas expostas em uma feira de arte", credit: "https://www.pexels.com/photo/framed-prints-pricing-display-at-art-fair-39654138/", caption: "Gravuras autorais em exposição" },
        { src: "https://images.pexels.com/photos/11774231/pexels-photo-11774231.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Ilustrações e gravuras expostas em uma parede", credit: "https://www.pexels.com/photo/one-line-painting-and-cyanotype-photos-on-a-wall-11774231/", caption: "Ilustrações e cianotipias" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "brinquedo",
      storeId: "oficina-vila-azul",
      name: "Animais de madeira coloridos",
      price: 79.9,
      productionTime: "5 a 7 dias úteis",
      productionMin: 5,
      productionMax: 7,
      category: "Brinquedos",
      art: "art-wood",
      image: "https://images.pexels.com/photos/3663060/pexels-photo-3663060.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/3663060/pexels-photo-3663060.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/3663060/pexels-photo-3663060.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Pequenas figuras de animais esculpidas em madeira",
      photoPage: "https://www.pexels.com/photo/brown-wooden-animal-figurines-on-white-table-3663060/",
      photoAuthor: "cottonbro studio",
      label: "Feito à mão",
      description: "Brinquedo demonstrativo feito em madeira, com formas simples e acabamento manual para brincadeiras criativas.",
      photos: [
        { src: "https://images.pexels.com/photos/3663060/pexels-photo-3663060.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Pequenas figuras de animais esculpidas em madeira", credit: "https://www.pexels.com/photo/brown-wooden-animal-figurines-on-white-table-3663060/", caption: "Figuras artesanais de animais em madeira" },
        { src: "https://images.pexels.com/photos/3662942/pexels-photo-3662942.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Criança segurando um brinquedo de polvo de madeira", credit: "https://www.pexels.com/photo/girl-holding-a-wooden-octopus-3662942/", caption: "Brinquedo de madeira em uso" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "amigurumi",
      storeId: "fios-do-sol",
      name: "Amigurumi Bichinho do bosque",
      price: 89,
      productionTime: "7 a 10 dias úteis",
      productionMin: 7,
      productionMax: 10,
      category: "Brinquedos",
      art: "art-plush",
      image: "https://images.pexels.com/photos/39342612/pexels-photo-39342612.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/39342612/pexels-photo-39342612.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/39342612/pexels-photo-39342612.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Bichinhos coloridos feitos de crochê",
      photoPage: "https://www.pexels.com/photo/colorful-handmade-crochet-animal-toys-39342612/",
      photoAuthor: "Valentin Ivantsov",
      label: "Feito à mão",
      description: "Bichinho de amigurumi feito em crochê, com enchimento macio e detalhes bordados.",
      photos: [
        { src: "https://images.pexels.com/photos/39342612/pexels-photo-39342612.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Bichinhos coloridos feitos de crochê", credit: "https://www.pexels.com/photo/colorful-handmade-crochet-animal-toys-39342612/", caption: "Bichinhos de crochê feitos à mão" },
        { src: "https://images.pexels.com/photos/38664135/pexels-photo-38664135.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Boneca de gato feita em crochê com saia florida", credit: "https://www.pexels.com/photo/handcrafted-crocheted-cat-doll-with-flower-skirt-38664135/", caption: "Boneca artesanal de crochê" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "bandana",
      storeId: "oficina-vila-azul",
      name: "Bandana pet Jardim",
      price: 38,
      productionTime: "2 a 3 dias úteis",
      productionMin: 2,
      productionMax: 3,
      category: "Pets",
      art: "art-pet",
      image: "https://images.pexels.com/photos/16282805/pexels-photo-16282805.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/16282805/pexels-photo-16282805.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/16282805/pexels-photo-16282805.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Cachorro usando uma bandana estampada",
      photoPage: "https://www.pexels.com/photo/portrait-of-a-brown-dog-wearing-a-bandana-16282805/",
      photoAuthor: "MS J Pereira",
      label: "Feito sob encomenda",
      description: "Bandana demonstrativa costurada à mão, com estampa floral e tamanhos ajustáveis para pets.",
      photos: [
        { src: "https://images.pexels.com/photos/16282805/pexels-photo-16282805.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Cachorro usando uma bandana estampada", credit: "https://www.pexels.com/photo/portrait-of-a-brown-dog-wearing-a-bandana-16282805/", caption: "Bandana para pets" },
        { src: "https://images.pexels.com/photos/31561093/pexels-photo-31561093.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Cachorro usando bandana colorida dentro de casa", credit: "https://www.pexels.com/photo/adorable-dog-with-colorful-bandana-indoors-31561093/", caption: "Bandana colorida para cachorro" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "geleia",
      storeId: "oficina-vila-azul",
      name: "Geleia artesanal de frutas vermelhas",
      price: 32,
      productionTime: "3 a 5 dias úteis",
      productionMin: 3,
      productionMax: 5,
      category: "Gastronomia",
      art: "art-food",
      image: "https://images.pexels.com/photos/7586251/pexels-photo-7586251.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/7586251/pexels-photo-7586251.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/7586251/pexels-photo-7586251.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Potes de geleia artesanal cobertos com papel kraft",
      photoPage: "https://www.pexels.com/photo/stacked-jams-covered-in-kraft-paper-7586251/",
      photoAuthor: "Liana Horodetska",
      label: "Produção artesanal",
      description: "Geleia demonstrativa de frutas vermelhas preparada em pequenos lotes e embalada em pote de vidro.",
      photos: [
        { src: "https://images.pexels.com/photos/7586251/pexels-photo-7586251.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Potes de geleia artesanal cobertos com papel kraft", credit: "https://www.pexels.com/photo/stacked-jams-covered-in-kraft-paper-7586251/", caption: "Potes de geleia artesanal" },
        { src: "https://images.pexels.com/photos/9160297/pexels-photo-9160297.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Potes de geleia de frutas sobre uma mesa", credit: "https://www.pexels.com/photo/glass-jars-with-jams-on-table-9160297/", caption: "Geleias artesanais em potes de vidro" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "suporte-macrame",
      storeId: "atelier-barro-papel",
      name: "Suporte de macramê para plantas",
      price: 69,
      productionTime: "5 a 7 dias úteis",
      productionMin: 5,
      productionMax: 7,
      category: "Jardim & plantas",
      art: "art-plant",
      image: "https://images.pexels.com/photos/30684650/pexels-photo-30684650.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/30684650/pexels-photo-30684650.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/30684650/pexels-photo-30684650.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Plantas em suportes suspensos de macramê",
      photoPage: "https://www.pexels.com/photo/hanging-potted-indoor-plants-in-macrame-holders-30684650/",
      photoAuthor: "Diana Reyes",
      label: "Feito à mão",
      description: "Suporte artesanal trançado em macramê para valorizar plantas em ambientes internos.",
      photos: [
        { src: "https://images.pexels.com/photos/30684650/pexels-photo-30684650.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Plantas em suportes suspensos de macramê", credit: "https://www.pexels.com/photo/hanging-potted-indoor-plants-in-macrame-holders-30684650/", caption: "Plantas suspensas em macramê" },
        { src: "https://images.pexels.com/photos/36564995/pexels-photo-36564995.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Suportes de macramê com plantas em ambiente interno", credit: "https://www.pexels.com/photo/elegant-indoor-hanging-macrame-plant-holders-36564995/", caption: "Suportes de macramê em ambiente interno" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    },
    {
      id: "suporte-ciclocomputador",
      storeId: "artesaos-bikeparts",
      name: "Suporte para ciclocomputador",
      price: 69,
      productionTime: "1 a 2 dias úteis",
      productionMin: 1,
      productionMax: 2,
      category: "Ciclismo",
      art: "art-bike",
      image: "https://images.pexels.com/photos/19186643/pexels-photo-19186643.jpeg?auto=compress&w=800&h=600&dpr=1",
      detailImage: "https://images.pexels.com/photos/19186643/pexels-photo-19186643.jpeg?auto=compress&w=1000&h=900&dpr=1",
      thumbImage: "https://images.pexels.com/photos/19186643/pexels-photo-19186643.jpeg?auto=compress&w=400&h=400&dpr=1",
      imageAlt: "Suporte para ciclocomputador em bicicleta",
      photoPage: "https://www.pexels.com/photo/smart-phone-on-a-bike-19186643/",
      photoAuthor: "Masood Aslami",
      label: "Impresso em ABS",
      description: "Suporte para ciclocomputador, impresso em ABS, garantindo leveza, resistência e praticidade.",
      photos: [
        { src: "https://images.pexels.com/photos/19186643/pexels-photo-19186643.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Suporte para ciclocomputador em bicicleta", credit: "https://www.pexels.com/photo/smart-phone-on-a-bike-19186643/", caption: "Suporte para ciclocomputador" },
        { src: "https://images.pexels.com/photos/11037123/pexels-photo-11037123.jpeg?auto=compress&w=1000&h=900&dpr=1", alt: "Suporte para ciclocomputador em bicicleta", credit: "https://www.pexels.com/photo/a-handlebar-of-a-bicycle-11037123/", caption: "Suporte para ciclocomputador" }
      ],
      dimensions: {
        weight: "50g",
        width: "10cm",
        height: "5cm",
        depth: "3cm"
      }
    }
  ];

  function applySessionProduct(product, custom) {
    const photo = custom.photos[0];
    const productionTime = custom.productionMax === 0 ? "Pronta entrega"
      : custom.productionMin === custom.productionMax ? `${custom.productionMax} dias úteis`
      : `${custom.productionMin} a ${custom.productionMax} dias úteis`;
    return {
      ...product,
      id: custom.id, storeId: "artesaos-bikeparts", name: custom.name,
      description: custom.description, category: custom.category, price: custom.priceCents / 100,
      productionMin: custom.productionMin, productionMax: custom.productionMax, productionTime,
      image: photo.src, detailImage: photo.src, thumbImage: photo.src, imageAlt: photo.alt,
      photoPage: photo.credit, photoAuthor: photo.credit ? (product.photoAuthor || "Pexels") : "",
      photos: custom.photos, art: product.art || "art-bike", label: custom.label || product.label || "Feito à mão",
      dimensions: custom.dimensions || product.dimensions
    };
  }
  const overrides = window.AtelieProductSession ? window.AtelieProductSession.get() : [];
  const sessionProducts = rawProducts.map((product) => {
    const custom = overrides.find((item) => item.id === product.id);
    return custom ? applySessionProduct(product, custom) : product;
  });
  const added = overrides.find((item) => item.id === "produto-temporario");
  if (added) sessionProducts.push(applySessionProduct({}, added));

  const products = sessionProducts.map((product) => {
    const store = storeMap.get(product.storeId);
    return {
      ...product,
      artisan: store ? store.artisan : "",
      storeName: store ? store.name : "",
      storeState: store ? store.state : "",
      maker: store ? `${store.artisan} · ${store.city}, ${store.state}` : ""
    };
  });

  const productMap = new Map(products.map((product) => [product.id, product]));

  window.AtelieCatalog = Object.freeze({
    stores,
    products,
    getStoreById(storeId) {
      return storeMap.get(storeId) || null;
    },
    getProductById(productId) {
      return productMap.get(productId) || null;
    },
    getProductsByStoreId(storeId) {
      return products.filter((product) => product.storeId === storeId);
    },
    getBaseProductById(productId) {
      return rawProducts.find((product) => product.id === productId) || null;
    },
    applySessionProduct
  });
})();
