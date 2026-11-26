export type ProductCategory = 'Todos' | 'PlayStation' | 'Xbox' | 'Nintendo' | 'Acessórios & VR';

export interface ProductVariant {
  id: string;
  label: string;
  pricePix: number;
  priceCard: number;
  stockNote: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, 'Todos'>;
  image: string;
  secondaryImage?: string;
  imageFocus?: string;
  shortSpec: string;
  availability: string;
  pricePix: number;
  priceCard: number;
  featured?: boolean;
  description: string;
  specs: string[];
  warranty: string;
  variants: ProductVariant[];
}

export const STORE_INFO = {
  name: 'TAG Games',
  phoneDisplay: '(11) 3227-5673',
  whatsappNumber: '551132275673',
  whatsappBaseUrl:
    'https://api.whatsapp.com/send/?phone=551132275673&text&type=phone_number&app_absent=0',
  instagramUrl: 'https://www.instagram.com/tag_games_?evlk=MWhkeXY3amZrajdpdw==',
  instagramHandle: '@tag_games_',
  youtubeUrl: 'https://m.youtube.com/@tag22',
  youtubeHandle: '@tag22',
  googleProfileUrl: 'https://share.google/hBlaExpdqMdkgwUZo',
  locationShort: 'Centro, São Paulo - SP',
  hours: 'Seg a Sáb · 09h às 18h',
  logoImage: '/assets/aistudio/unnamed_09d7ca1f.jpg',
};

export function buildWhatsAppLink(message: string): string {
  return `https://api.whatsapp.com/send/?phone=${STORE_INFO.whatsappNumber}&text=${encodeURIComponent(
    message
  )}&type=phone_number&app_absent=0`;
}

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export const HERO_SHOWCASE_SLIDES = [
  {
    id: 'ps5-pro',
    tabLabel: 'PS5 Pro 2TB',
    eyebrow: 'Edição Próxima Geração · Sony',
    title: 'PlayStation 5 Pro 2TB SSD',
    subtitle:
      'Desempenho extremo em 4K 120Hz, Ray Tracing avançado e estoque lacrado pronto para GTA 6 e grandes lançamentos.',
    priceLabel: 'A partir de R$ 5.890 no PIX',
    productId: 'ps5-pro-2tb',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
    focus: 'object-center',
  },
  {
    id: 'switch2-xbox',
    tabLabel: 'Switch 2 & Xbox',
    eyebrow: 'Lançamentos · Nintendo & Microsoft',
    title: 'Nintendo Switch 2 & Xbox Series X',
    subtitle:
      'Consoles lacrados com procedência verificada, garantia direta na loja e suporte especializado em São Paulo.',
    priceLabel: 'Switch 2 R$ 4.190 · Series X R$ 4.090',
    productId: 'nintendo-switch-2',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    focus: 'object-center',
  },
  {
    id: 'loja-estoque',
    tabLabel: 'Loja Física',
    eyebrow: 'TAG Games · Centro de São Paulo',
    title: 'Estoque Real e Atendimento Humano',
    subtitle:
      'Mais de uma década conectando jogadores aos melhores consoles, controles originais e edições de colecionador.',
    priceLabel: 'Retirada imediata ou envio seguro',
    productId: 'ps5-slim-bundle',
    image: '/assets/aistudio/unnamed__5__62b4299d.webp',
    focus: 'object-center',
  },
];

export interface FlagshipConsole {
  id: string;
  productId: string;
  shortName: string;
  brandLine: string;
  headline: string;
  summary: string;
  image: string;
  imageFocus: string;
  highlights: { label: string; value: string }[];
  pricePix: number;
  priceCard: number;
}

export const FLAGSHIP_CONSOLES: FlagshipConsole[] = [
  {
    id: 'flag-ps5-pro',
    productId: 'ps5-pro-2tb',
    shortName: 'PS5 Pro 2TB',
    brandLine: 'Sony PlayStation · Edição Topo de Linha',
    headline: 'O console mais rápido já feito para jogar em 4K real.',
    summary:
      'Com 2TB de SSD ultrarrápido, GPU dedicada com Ray Tracing avançado e PSSR por IA, o PS5 Pro entrega fidelidade visual máxima sem abrir mão dos 60 ou 120 quadros por segundo.',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
    imageFocus: 'object-center',
    highlights: [
      { label: 'Armazenamento', value: '2TB SSD' },
      { label: 'Saída de Vídeo', value: '4K / 120Hz' },
      { label: 'Conectividade', value: 'Wi-Fi 7' },
    ],
    pricePix: 5890,
    priceCard: 6490,
  },
  {
    id: 'flag-ps5-slim',
    productId: 'ps5-slim-bundle',
    shortName: 'PS5 Slim',
    brandLine: 'Sony PlayStation · Bundles Exclusivos',
    headline: 'Design compacto com Astro Bot e Gran Turismo 7 prontos para jogar.',
    summary:
      'Disponível nas versões Digital e com Leitor de Disco 4K UHD. Ideal para quem busca entrar na geração PlayStation 5 com pacote completo de jogos e DualSense original.',
    image: '/assets/aistudio/unnamed__2__ae789c34.webp',
    imageFocus: 'object-right',
    highlights: [
      { label: 'Armazenamento', value: '1TB SSD' },
      { label: 'Controle', value: 'DualSense' },
      { label: 'Garantia', value: '12 Meses' },
    ],
    pricePix: 3590,
    priceCard: 3960,
  },
  {
    id: 'flag-switch-2',
    productId: 'nintendo-switch-2',
    shortName: 'Switch 2',
    brandLine: 'Nintendo · Nova Geração Híbrida',
    headline: 'Nova tela ampla, Joy-Con magnéticos e Dock 4K para sua sala.',
    summary:
      'A evolução do portátil mais amado do mundo chegou à TAG Games. Leve os exclusivos Nintendo no bolso e conecte na TV em alta definição com resposta instantânea.',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    imageFocus: 'object-center',
    highlights: [
      { label: 'Acoplamento', value: 'Magnético' },
      { label: 'Modo TV', value: 'Dock 4K' },
      { label: 'Disponibilidade', value: 'Em Estoque' },
    ],
    pricePix: 4190,
    priceCard: 4590,
  },
  {
    id: 'flag-xbox-x',
    productId: 'xbox-series-x-1tb',
    shortName: 'Xbox Series X',
    brandLine: 'Microsoft · Robot White & Carbon Black',
    headline: '12 Teraflops de força bruta e Quick Resume instantâneo.',
    summary:
      'Rode os maiores títulos do Xbox Game Pass em 4K nativo até 120 FPS com áudio espacial Dolby Atmos e acabamento impecável na versão Robot White 1TB.',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    imageFocus: 'object-bottom',
    highlights: [
      { label: 'Potência GPU', value: '12 TFLOPS' },
      { label: 'Armazenamento', value: '1TB NVMe' },
      { label: 'Recurso', value: 'Quick Resume' },
    ],
    pricePix: 4090,
    priceCard: 4490,
  },
  {
    id: 'flag-colecionador',
    productId: 'ps5-edicoes-limitadas',
    shortName: 'Colecionador',
    brandLine: 'Edições Limitadas · 30º Aniversário & Ghost of Yōtei',
    headline: 'Edições raras de colecionador lacradas na caixa original.',
    summary:
      'Para quem coleciona história: PlayStation 5 30th Anniversary com visual clássico cinza PS1 e edição especial Ghost of Yōtei com acabamento artístico exclusivo.',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
    imageFocus: 'object-top',
    highlights: [
      { label: 'Condição', value: 'Lacrado' },
      { label: 'Controle', value: 'Temático' },
      { label: 'Lote', value: 'Limitado' },
    ],
    pricePix: 4990,
    priceCard: 5490,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ps5-pro-2tb',
    name: 'PlayStation 5 Pro 2TB SSD',
    brand: 'Sony',
    category: 'PlayStation',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
    secondaryImage:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    imageFocus: 'object-center',
    shortSpec: '2TB SSD · 4K 120Hz · Wi-Fi 7',
    availability: 'Pronta Entrega',
    pricePix: 5890,
    priceCard: 6490,
    featured: true,
    description:
      'O console mais poderoso da Sony, pronto para os grandes lançamentos em 4K com Ray Tracing avançado e PlayStation Spectral Super Resolution.',
    specs: [
      'Armazenamento interno SSD ultrarrápido de 2TB',
      'GPU aprimorada com Ray Tracing avançado e 4K/120Hz',
      'Acompanha 1 Controle DualSense sem fio original',
      'Compatível com leitor de disco acoplável (vendido separadamente)',
    ],
    warranty: '12 meses de garantia TAG Games com suporte técnico direto',
    variants: [
      {
        id: 'ps5-pro-std',
        label: 'Console 2TB Digital (Lacrado)',
        pricePix: 5890,
        priceCard: 6490,
        stockNote: 'Em estoque na loja',
      },
      {
        id: 'ps5-pro-drive',
        label: 'Kit 2TB + Leitor de Disco',
        pricePix: 6590,
        priceCard: 7250,
        stockNote: 'Últimas unidades',
      },
    ],
  },
  {
    id: 'nintendo-switch-2',
    name: 'Nintendo Switch 2',
    brand: 'Nintendo',
    category: 'Nintendo',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    secondaryImage: '/assets/aistudio/unnamed__6__04e16d5e.webp',
    imageFocus: 'object-center',
    shortSpec: 'Nova Geração · Joy-Con Magnético',
    availability: 'Em Estoque',
    pricePix: 4190,
    priceCard: 4590,
    featured: true,
    description:
      'A nova geração híbrida da Nintendo com tela maior de alta definição, novos controles magnéticos e retrocompatibilidade com sua biblioteca Switch.',
    specs: [
      'Tela ampliada com suporte a HDR e taxa fluida de quadros',
      'Novos controles Joy-Con com encaixe magnético',
      'Base Dock com saída 4K para TV',
      'Produto novo, lacrado e com procedência garantida',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'switch2-base',
        label: 'Edição Padrão Lacrada',
        pricePix: 4190,
        priceCard: 4590,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'switch2-bundle',
        label: 'Bundle Mario Kart World',
        pricePix: 4490,
        priceCard: 4920,
        stockNote: 'Sob consulta de lote',
      },
    ],
  },
  {
    id: 'ps5-slim-bundle',
    name: 'PlayStation 5 Slim 1TB + Bundle',
    brand: 'Sony',
    category: 'PlayStation',
    image: '/assets/aistudio/unnamed__2__ae789c34.webp',
    secondaryImage: '/assets/aistudio/unnamed__5__62b4299d.webp',
    imageFocus: 'object-right',
    shortSpec: '1TB SSD · Astro Bot + GT7',
    availability: 'Pronta Entrega',
    pricePix: 3590,
    priceCard: 3960,
    featured: true,
    description:
      'Design compacto com 1TB de armazenamento e pacotes exclusivos com Astro Bot e Gran Turismo 7 para começar jogando no mesmo dia.',
    specs: [
      'SSD de 1TB de alta velocidade',
      'Inclui 1 Controle DualSense Branco',
      'Opções Digital Edition ou com Leitor de Disco 4K UHD',
      'Cabos HDMI 2.1 e energia originais na caixa',
    ],
    warranty: '12 meses de garantia oficial e nota na loja',
    variants: [
      {
        id: 'ps5-slim-digital',
        label: 'Slim Digital 1TB (Astro Bot + GT7)',
        pricePix: 3590,
        priceCard: 3960,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'ps5-slim-disc',
        label: 'Slim com Leitor de Disco 1TB',
        pricePix: 3990,
        priceCard: 4390,
        stockNote: 'Pronta entrega',
      },
    ],
  },
  {
    id: 'ps5-edicoes-limitadas',
    name: 'PS5 Edição Limitada Colecionador',
    brand: 'Sony',
    category: 'PlayStation',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
    secondaryImage:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    imageFocus: 'object-top',
    shortSpec: '30º Aniversário · Ghost of Yōtei',
    availability: 'Edição Limitada',
    pricePix: 4990,
    priceCard: 5490,
    description:
      'Peças de colecionador lacradas na TAG Games: PlayStation 30th Anniversary Digital Edition e PS5 Ghost of Yōtei Limited Edition.',
    specs: [
      'Caixas e selos originais de colecionador',
      'DualSense temático exclusivo incluso na edição',
      'Itens raros com procedência verificada na loja',
      'Retirada presencial na loja física ou envio segurado',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'ps5-30th',
        label: '30th Anniversary Digital Edition',
        pricePix: 4990,
        priceCard: 5490,
        stockNote: 'Estoque reduzido',
      },
      {
        id: 'ps5-yotei',
        label: 'Ghost of Yōtei Limited Edition',
        pricePix: 4790,
        priceCard: 5280,
        stockNote: 'Estoque reduzido',
      },
    ],
  },
  {
    id: 'xbox-series-x-1tb',
    name: 'Xbox Series X 1TB Robot White',
    brand: 'Microsoft',
    category: 'Xbox',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    secondaryImage: '/assets/aistudio/unnamed__3__8ddb8555.webp',
    imageFocus: 'object-bottom',
    shortSpec: '1TB SSD · 4K Nativo · 120 FPS',
    availability: 'Pronta Entrega',
    pricePix: 4090,
    priceCard: 4490,
    description:
      'Potência máxima da linha Xbox em acabamento Robot White 1TB Digital ou Carbon Black com leitor, ideal para Game Pass em 4K nativo.',
    specs: [
      '12 Teraflops de processamento gráfico RDNA 2',
      'SSD NVMe de 1TB com Quick Resume instantâneo',
      'Acompanha controle sem fio Xbox original',
      'Suporte completo a Dolby Vision e Dolby Atmos',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'xsx-white',
        label: 'Series X 1TB Robot White Digital',
        pricePix: 4090,
        priceCard: 4490,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'xsx-black',
        label: 'Series X 1TB Carbon Black (Disco)',
        pricePix: 4390,
        priceCard: 4820,
        stockNote: 'Consultar lote',
      },
    ],
  },
  {
    id: 'xbox-series-s',
    name: 'Xbox Series S 512GB / 1TB',
    brand: 'Microsoft',
    category: 'Xbox',
    image: '/assets/aistudio/unnamed__6__04e16d5e.webp',
    secondaryImage: '/assets/aistudio/unnamed__4__27f90e22.webp',
    imageFocus: 'object-top',
    shortSpec: 'Compacto · Nova Geração · Game Pass',
    availability: 'Pronta Entrega',
    pricePix: 2390,
    priceCard: 2640,
    description:
      'O melhor custo-benefício para entrar na nova geração com SSD NVMe ultrarrápido, até 120 FPS e catálogo completo do Xbox Game Pass.',
    specs: [
      'Console totalmente digital e ultracompacto',
      'Resolução até 1440p com upscaling 4K',
      'Controle sem fio Xbox Robot White incluso',
      'Perfeito para jogar FIFA/EA FC, Warzone e GTA',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'xss-512',
        label: 'Series S 512GB Branco',
        pricePix: 2390,
        priceCard: 2640,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'xss-1tb',
        label: 'Series S 1TB',
        pricePix: 2790,
        priceCard: 3080,
        stockNote: 'Pronta entrega',
      },
    ],
  },
  {
    id: 'nintendo-switch-oled',
    name: 'Nintendo Switch OLED 64GB',
    brand: 'Nintendo',
    category: 'Nintendo',
    image: '/assets/aistudio/unnamed__6__04e16d5e.webp',
    secondaryImage: '/assets/aistudio/unnamed__5__62b4299d.webp',
    imageFocus: 'object-center',
    shortSpec: 'Tela OLED 7" · 64GB · Portátil e TV',
    availability: 'Pronta Entrega',
    pricePix: 2150,
    priceCard: 2380,
    description:
      'Tela OLED vibrante de 7 polegadas com contraste superior, suporte traseiro ajustável largo e áudio aprimorado para jogar onde quiser.',
    specs: [
      'Tela OLED de 7 polegadas com bordas finas',
      '64GB de memória interna expansível via microSD',
      'Base Dock com porta LAN integrada para jogo online estável',
      'Disponível nas versões Branco e Neon Azul/Vermelho',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'oled-branco',
        label: 'Switch OLED Branco',
        pricePix: 2150,
        priceCard: 2380,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'oled-neon',
        label: 'Switch OLED Neon',
        pricePix: 2150,
        priceCard: 2380,
        stockNote: 'Pronta entrega',
      },
    ],
  },
  {
    id: 'dualsense-edicoes',
    name: 'Controle DualSense & Edições Especiais',
    brand: 'Sony',
    category: 'Acessórios & VR',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    secondaryImage: '/assets/aistudio/unnamed__5__62b4299d.webp',
    imageFocus: 'object-right',
    shortSpec: 'Original Sony · Gatilhos Adaptáveis',
    availability: 'Várias Cores',
    pricePix: 449,
    priceCard: 499,
    description:
      'Parede completa de controles Sony DualSense originais: cores tradicionais e edições limitadas como Astro Bot, Cobalt Blue, Chroma e Ghost of Yōtei.',
    specs: [
      'Resposta tátil imersiva e gatilhos adaptáveis',
      'Microfone integrado e conector P2 para headset',
      'Compatível com PS5, PC e dispositivos móveis',
      '100% original Sony lacrado na caixa',
    ],
    warranty: '6 meses de garantia na loja',
    variants: [
      {
        id: 'ds-padrao',
        label: 'Branco / Midnight Black / Cobalt Blue',
        pricePix: 449,
        priceCard: 499,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'ds-especial',
        label: 'Edições Especiais (Astro Bot / 30th / Yōtei)',
        pricePix: 690,
        priceCard: 760,
        stockNote: 'Unidades limitadas',
      },
    ],
  },
  {
    id: 'psvr2-bundle',
    name: 'PlayStation VR2 & Headsets Gamer',
    brand: 'Sony · HyperX',
    category: 'Acessórios & VR',
    image: '/assets/aistudio/unnamed__3__8ddb8555.webp',
    secondaryImage:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
    imageFocus: 'object-right',
    shortSpec: 'OLED 4K HDR · Controles Sense',
    availability: 'Pronta Entrega',
    pricePix: 3490,
    priceCard: 3850,
    description:
      'Realidade virtual de nova geração para PS5 com telas OLED 4K HDR, rastreamento ocular e controles Sense, além da linha completa de headsets Pulse e HyperX.',
    specs: [
      'Resolução combinada 4000×2040 OLED HDR até 120Hz',
      'Rastreamento ocular inteligente e feedback no visor',
      'Inclui par de controles PlayStation VR2 Sense',
      'Headsets Sony Pulse 3D / Elite e HyperX disponíveis no balcão',
    ],
    warranty: '12 meses de garantia TAG Games',
    variants: [
      {
        id: 'psvr2-std',
        label: 'PlayStation VR2 Completo',
        pricePix: 3490,
        priceCard: 3850,
        stockNote: 'Pronta entrega',
      },
      {
        id: 'headset-pulse',
        label: 'Headset Sem Fio Pulse / HyperX Stinger',
        pricePix: 580,
        priceCard: 640,
        stockNote: 'Pronta entrega',
      },
    ],
  },
];

export const TRADE_IN_USED_OPTIONS = [
  { id: 'none', label: 'Sem aparelho na troca (Compra direta)', estimate: 0 },
  { id: 'ps4-slim', label: 'PlayStation 4 Slim 1TB (Completo)', estimate: 1250 },
  { id: 'ps4-pro', label: 'PlayStation 4 Pro 1TB (Completo)', estimate: 1650 },
  { id: 'xbox-one-s', label: 'Xbox One S / X (Completo)', estimate: 1100 },
  { id: 'xbox-series-s', label: 'Xbox Series S 512GB (Completo)', estimate: 1550 },
  { id: 'switch-oled', label: 'Nintendo Switch OLED (Completo)', estimate: 1400 },
  { id: 'ps5-slim-used', label: 'PlayStation 5 Padrão/Slim (Upgrade p/ Pro)', estimate: 2550 },
];

export const TRADE_IN_TARGET_OPTIONS = [
  { id: 'ps5-pro-2tb', name: 'PlayStation 5 Pro 2TB SSD', pricePix: 5890 },
  { id: 'ps5-slim-bundle', name: 'PlayStation 5 Slim 1TB + Bundle', pricePix: 3590 },
  { id: 'nintendo-switch-2', name: 'Nintendo Switch 2', pricePix: 4190 },
  { id: 'xbox-series-x-1tb', name: 'Xbox Series X 1TB Robot White', pricePix: 4090 },
];

export const STORE_GALLERY = [
  {
    id: 'gal-1',
    title: 'Estoque PS5 Pro e Edições de Colecionador',
    subtitle: 'PS5 Pro 2TB, Ghost of Yōtei e 30th Anniversary à pronta entrega',
    image:
      '/assets/aistudio/__GTA_6_T__CHEGANDO..._E_VOC__J__T__PREPARADO_____Se_voc__ainda_n_o_garantiu_seu_console_para_jogar_GTA_6__essa_pode_ser_a_hora_de_fazer_aqu_JPG__0ed689e6.jpg',
  },
  {
    id: 'gal-2',
    title: 'Nintendo Switch 2, Xbox Series X & DualSense',
    subtitle: 'Parede completa de controles originais e lançamentos lacrados',
    image:
      '/assets/aistudio/___PRE_OS_ATUALIZADOS_NA_TAG_GAMES______T__procurando_PS5_ou_Xbox_com_proced_ncia__garantia_e_suporte_de_verdade__Ent_o_vem_pra_TAG_Game_JPG__837da4f1.jpg',
  },
  {
    id: 'gal-3',
    title: 'Equipe TAG Games no Atendimento',
    subtitle: 'Atendimento consultivo direto no balcão para escolher seu setup',
    image: '/assets/aistudio/unnamed__5__62b4299d.webp',
  },
  {
    id: 'gal-4',
    title: 'Vitrine TAG Games · Centro de São Paulo',
    subtitle: 'Ambiente gamer equipado com telas de teste e catálogo completo',
    image: '/assets/aistudio/unnamed__3__8ddb8555.webp',
  },
  {
    id: 'gal-5',
    title: 'Balcão de Upgrades e Jogos Físicos',
    subtitle: 'Avaliação presencial justa para troca do seu console antigo',
    image: '/assets/aistudio/unnamed__2__ae789c34.webp',
  },
  {
    id: 'gal-6',
    title: 'Tradição TAG Games desde a geração PS4',
    subtitle: 'Anos de credibilidade, garantia real e pós-venda transparente',
    image: '/assets/aistudio/unnamed__1__1217c6f9.webp',
  },
];
