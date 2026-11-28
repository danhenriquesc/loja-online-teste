import type { MetadataRoute } from "next";
import { loja } from "./marca";
import { formatarNota } from "./format";

/* ------------------------------------------------------------------ */
/* Catálogo da Nemu — dados de exemplo (substituir pelos produtos e   */
/* fotos reais quando existirem). Todos os valores de produto vivem   */
/* exclusivamente aqui, nunca espalhados pelo código.                  */
/* ------------------------------------------------------------------ */

export const categorias = [
  { slug: "adesivos", nome: "Adesivos" },
  { slug: "cartelas", nome: "Cartelas de adesivos" },
  { slug: "prints", nome: "Prints" },
  { slug: "marcadores", nome: "Marcadores de página" },
  { slug: "imas", nome: "Ímãs" },
  { slug: "porta-retratos", nome: "Porta-retratos de cerâmica" },
] as const;

export type CategoriaSlug = (typeof categorias)[number]["slug"];

export interface Avaliacao {
  /** Dados de exemplo — não são avaliações de clientes reais. */
  simulado: true;
  autor: string;
  nota: 4 | 5;
  texto: string;
  data: string; // ISO (yyyy-mm-dd)
}

export interface Produto {
  slug: string;
  nome: string;
  /** Preço em reais (ex.: 6.9 = R$ 6,90) */
  preco: number;
  categoria: CategoriaSlug;
  descricaoCurta: string;
  descricaoLonga: string;
  /** Ordem curada manualmente na home (destaques primeiro). */
  ordem: number;
  destaque: boolean;
  /** Ficha técnica (dimensões, quantidade de peças, material etc). */
  especificacoes: { rotulo: string; valor: string }[];
  /** Fotos provisórias de banco livre (Pexels) — substituir pelas fotos
   * reais dos produtos antes do lançamento. */
  imagens: { src?: string; alt: string }[];
  avaliacoes: Avaliacao[];
}

/* Avaliações de exemplo — marcas simulado:true em todas. */
const av = (
  autor: string,
  nota: 4 | 5,
  texto: string,
  data: string,
): Avaliacao => ({ simulado: true, autor, nota, texto, data });

export const produtos: Produto[] = [
  {
    slug: "adesivo-estrela-guia",
    nome: "Adesivo Estrela Guia",
    preco: 6.9,
    categoria: "adesivos",
    descricaoCurta: "Uma estrela alegre para colar e recomeçar.",
    descricaoLonga:
      "A Estrela Guia é nosso adesivo símbolo: brilhante por fora, fofa por dentro. Vinyl resistente à água com acabamento matte. Cola bem em cadernos, laptops e garrafas. Vendido em unidade.",
    ordem: 1,
    destaque: true,
    especificacoes: [{ rotulo: "Dimensões", valor: "6 × 6 cm" }, { rotulo: "Material", valor: "vinil fosco resistente à água" }, { rotulo: "Acabamento", valor: "recorte individual, cola removível" }],
    imagens: [{ src: "/fotos/adesivo-estrela-guia-1.jpg", alt: "Adesivo em formato de estrela com brilho dourado" }],
    avaliacoes: [
      av("Luiza", 5, "Minha garrafa ficou com a cara de personagem principal.", "2026-10-02"),
      av("Pedro M.", 5, "Chegou bem embalado e é lindo demais.", "2026-10-15"),
      av("Camila", 4, "Fofíssimo, só achei um pouquinho menor do que imaginei.", "2026-10-21"),
    ],
  },
  {
    slug: "kit-adesivos-caderninho",
    nome: "Kit Adesivos Caderninho (10 un)",
    preco: 12.9,
    categoria: "adesivos",
    descricaoCurta: "Dez mini adesivos para encher o caderno de alegria.",
    descricaoLonga:
      "Dez mini adesivos com motivos de caderno, caneta, xícara de café e companhia. Perfeitos para decorar planner, agenda e bullet journal. Vinyl matte com recorte preciso.",
    ordem: 2,
    destaque: true,
    especificacoes: [{ rotulo: "Conteúdo", valor: "10 mini adesivos" }, { rotulo: "Dimensões da embalagem", valor: "12 × 18 cm" }, { rotulo: "Material", valor: "vinil fosco" }],
    imagens: [{ src: "/fotos/kit-adesivos-caderninho-1.jpg", alt: "Folha com dez mini adesivos de temas de estudo e café" }],
    avaliacoes: [
      av("Bia", 5, "O kit rende muito, já usei no planner inteiro.", "2026-09-28"),
      av("Rafael", 5, "Qualidade boa e desenhos muito fofos.", "2026-10-08"),
      av("Amanda", 5, "Amei cada detalhe, vou comprar de novo.", "2026-10-19"),
      av("Tom", 5, "Chegou rápido e em perfeito estado.", "2026-10-25"),
    ],
  },
  {
    slug: "cartela-flores-do-cerrado",
    nome: 'Cartela "Flores do Cerrado"',
    preco: 9.9,
    categoria: "cartelas",
    descricaoCurta: "Cartela com 12 adesivos inspirados nas flores do cerrado.",
    descricaoLonga:
      "Doze adesivos com paleta quente inspirada na flora do cerrado: ipê, sempre-viva, lobeira e mais. Cartela inteira para você recortar como quiser. Vinyl resistente com cola que não marca.",
    ordem: 3,
    destaque: true,
    especificacoes: [{ rotulo: "Conteúdo", valor: "12 adesivos em cartela" }, { rotulo: "Dimensões da cartela", valor: "15 × 21 cm (A5)" }, { rotulo: "Material", valor: "vinil com cola que não marca" }],
    imagens: [{ src: "/fotos/cartela-flores-do-cerrado-1.jpg", alt: "Cartela de adesivos com flores coloridas do cerrado" }],
    avaliacoes: [
      av("Isadora", 5, "As cores são ainda mais bonitas ao vivo.", "2026-10-05"),
      av("Marcos", 5, "Tema lindo e recorte impecável.", "2026-10-12"),
      av("Nina S.", 4, "Adorei o tema, queria uma cartela maior ainda.", "2026-10-23"),
    ],
  },
  {
    slug: "cartela-fase-lua",
    nome: 'Cartela "Fase Lua"',
    preco: 9.9,
    categoria: "cartelas",
    descricaoCurta: "As fases da lua em adesivos para acompanhar seus ciclos.",
    descricaoLonga:
      "Ciclo lunar completo em adesivos prateados e azuis: nova, crescente, cheia e minguante. Lindo em cadernos de registro, espelhos e lettering. Vinyl com detalhe metalizado.",
    ordem: 5,
    destaque: false,
    especificacoes: [{ rotulo: "Conteúdo", valor: "4 adesivos (nova, crescente, cheia, minguante)" }, { rotulo: "Diâmetro de cada adesivo", valor: "5 cm" }, { rotulo: "Material", valor: "vinil com detalhe metalizado" }],
    imagens: [{ src: "/fotos/cartela-fase-lua-1.jpg", alt: "Cartela de adesivos com as fases da lua em tons prateados" }],
    avaliacoes: [
      av("Helena", 5, "Coloquei no meu diário de ciclos, ficou perfeito.", "2026-09-30"),
      av("Duda", 5, "O metalizado é lindo, brilha sem ser exagerado.", "2026-10-17"),
      av("Rodrigo", 5, "Colei na janela do quarto, virou decoração fixa.", "2026-10-24"),
    ],
  },
  {
    slug: "print-a5-cafe-coado",
    nome: 'Print A5 "Café Coado"',
    preco: 24.9,
    categoria: "prints",
    descricaoCurta: "Print ilustrado A5 para arotar e sorrir de manhã.",
    descricaoLonga:
      "Ilustração original da Nemu em papel couché fosco 300g, tamanho A5 (14,8 x 21 cm). Cores quentes de manhã de domingo. Vai sem moldura, do jeitinho que a arte pede.",
    ordem: 4,
    destaque: true,
    especificacoes: [{ rotulo: "Dimensões", valor: "14,8 × 21 cm (A5)" }, { rotulo: "Papel", valor: "couché fosco 300 g/m²" }, { rotulo: "Impressão", valor: "off-set, cores fiéis ao original" }],
    imagens: [{ src: "/fotos/print-a5-cafe-coado-1.jpg", alt: "Print A5 ilustrado com um coador de café e xícara fumegante" }],
    avaliacoes: [
      av("Carla", 5, "A ilustração é charmosa e o papel tem um toque ótimo.", "2026-10-03"),
      av("Jota", 5, "Comprei de presente e fiz questão de pedir outro pra mim.", "2026-10-14"),
      av("Leticia", 4, "Lindo, chega levemente menor do que eu esperava de A5.", "2026-10-20"),
      av("Vitor", 5, "Emoldurei e virou o destaque da minha cozinha.", "2026-10-27"),
    ],
  },
  {
    slug: "print-a4-cidade-de-papel",
    nome: 'Print A4 "Cidade de Papel"',
    preco: 34.9,
    categoria: "prints",
    descricaoCurta: "Uma cidade inteira desenhada como origami, em A4.",
    descricaoLonga:
      "Nossa ilustração mais ambiciosa: uma cidade inteira como se fosse feita de papel dobrado. Print A4 (21 x 29,7 cm) em papel couché fosco 300g, com margem para moldura.",
    ordem: 7,
    destaque: false,
    especificacoes: [{ rotulo: "Dimensões", valor: "21 × 29,7 cm (A4)" }, { rotulo: "Papel", valor: "couché fosco 300 g/m²" }, { rotulo: "Margem", valor: "1,5 cm para moldura" }],
    imagens: [{ src: "/fotos/print-a4-cidade-de-papel-1.jpg", alt: "Print A4 com ilustração de cidade em estilo origami" }],
    avaliacoes: [
      av("Bruna", 5, "Nível de detalhe impressionante, fico olhando e descobrindo coisas.", "2026-09-25"),
      av("Caio", 5, "Riqueza de detalhes absurda. Vale cada real.", "2026-10-09"),
      av("Alice", 4, "Arte belíssima, embalagem podia ser mais reforçada.", "2026-10-22"),
    ],
  },
  {
    slug: "marcador-passarinho",
    nome: "Marcador Passarinho (pack 3)",
    preco: 11.9,
    categoria: "marcadores",
    descricaoCurta: "Três passarinhos de papel-cartão para marcar onde você parou.",
    descricaoLonga:
      "Pack com três marcadores de página em papel-cartão 300g, com furo e fita de algodão colorida. Presente certeiro para quem lê (ou finge que lê).",
    ordem: 6,
    destaque: true,
    especificacoes: [{ rotulo: "Conteúdo", valor: "3 marcadores" }, { rotulo: "Dimensões de cada um", valor: "5 × 16 cm" }, { rotulo: "Material", valor: "papel-cartão 300 g/m² com fita de algodão" }],
    imagens: [{ src: "/fotos/marcador-passarinho-1.jpg", alt: "Três marcadores de página em formato de passarinho com fitas coloridas" }],
    avaliacoes: [
      av("Sofia", 5, "As fitas dão um charme extra, amei.", "2026-10-01"),
      av("Igor", 5, "Bem acetinado e firme, não amassa a página.", "2026-10-11"),
      av("Renata", 5, "Presenteei três amigas e todas adoraram.", "2026-10-18"),
      av("Léo", 4, "Só queria mais cores de fita no pack.", "2026-10-26"),
    ],
  },
  {
    slug: "marcador-palavras-alegres",
    nome: "Marcador Palavras Alegres (pack 5)",
    preco: 14.9,
    categoria: "marcadores",
    descricaoCurta: "Cinco marcadores com palavras para dar bom dia ao seu livro.",
    descricaoLonga:
      "Cinco marcadores de papel-cartão com uma palavra alegre de cada: ânimo, calma, vamos, mimo e tchans. Para marcar páginas, receitas e projetos.",
    ordem: 8,
    destaque: false,
    especificacoes: [{ rotulo: "Conteúdo", valor: "5 marcadores" }, { rotulo: "Dimensões de cada um", valor: "4 × 14 cm" }, { rotulo: "Material", valor: "papel-cartão 300 g/m²" }],
    imagens: [{ src: "/fotos/marcador-palavras-alegres-1.jpg", alt: "Cinco marcadores com as palavras ânimo, calma, vamos, mimo e tchans" }],
    avaliacoes: [
      av("Manu", 5, "A palavra 'calma' salvou minha leitura de domingo.", "2026-10-06"),
      av("Téo", 5, "Barato, útil e fofo. Combo perfeito.", "2026-10-16"),
      av("Bárbara L.", 5, "Uso até para marcar receitas no caderno.", "2026-10-24"),
    ],
  },
  {
    slug: "ima-frases-de-geladeira",
    nome: "Ímã Frases de Geladeira (pack 6)",
    preco: 16.9,
    categoria: "imas",
    descricaoCurta: "Seis ímãs com frases para a geladeira destravar o dia.",
    descricaoLonga:
      "Seis ímãs redondos de 32 mm impressos em epóxi, brilho de botão de doce. Frases curtas de bom humor para geladeira, quadro branco ou painel de metal. Chega em caixinha de papelão kraft.",
    ordem: 9,
    destaque: false,
    especificacoes: [{ rotulo: "Conteúdo", valor: "6 ímãs redondos" }, { rotulo: "Diâmetro", valor: "3,2 cm cada" }, { rotulo: "Acabamento", valor: "resina epóxi com brilho" }],
    imagens: [{ src: "/fotos/ima-frases-de-geladeira-1.jpg", alt: "Seis ímãs redondos com frases de bom humor sobre fundo colorido" }],
    avaliacoes: [
      av("Yara", 5, "Geladeira nova, humor novo. O brilho epóxi é lindo.", "2026-09-27"),
      av("Fê", 5, "Meus recadinhos na geladeira agora têm estilo.", "2026-10-07"),
      av("Otávio", 4, "Fortes e bonitos; caixinha podia vir com mais frases.", "2026-10-21"),
    ],
  },
  {
    slug: "porta-retrato-ceramica-janela",
    nome: "Porta-retrato Cerâmica Janela 10x15",
    preco: 49.9,
    categoria: "porta-retratos",
    descricaoCurta: "Porta-retrato de cerâmica artesanal que vira moldura e berço da memória.",
    descricaoLonga:
      "Peça única moldada à mão em cerâmica queimada, com base estável e recorte 10x15 cm. Acabamento natural da argila, levemente orgânico, com um toque de tinta colorida no contorno. Como toda peça artesanal, cada uma sai um pouquinho diferente — e é isso que a gente ama.",
    ordem: 10,
    destaque: false,
    especificacoes: [{ rotulo: "Foto", valor: "10 × 15 cm" }, { rotulo: "Dimensões da peça", valor: "13 × 19 cm" }, { rotulo: "Material", valor: "cerâmica queimada moldada à mão" }, { rotulo: "Base", valor: "estável, com feltro antiderrapante" }],
    imagens: [{ src: "/fotos/porta-retrato-ceramica-janela-1.jpg", alt: "Porta-retrato de cerâmica artesanal com recorte 10x15 e base estável" }],
    avaliacoes: [
      av("Laura", 5, "Peça com alma. A mãe chorou ao receber.", "2026-10-04"),
      av("Gui", 5, "Peso bom, acabamento caprichado, virou meu presente padrão.", "2026-10-13"),
      av("Paula", 5, "Cada detalhe mostra que é feito à mão. Amei.", "2026-10-19"),
      av("Zé", 4, "Linda peça, chega com variação natural de tom da argila.", "2026-10-28"),
      av("Mari", 5, "Comprei duas: uma pra mim, outra pro coração.", "2026-10-29"),
    ],
  },
];

/* ------------------------------ Helpers ------------------------------ */

export function produtoPorSlug(slug: string): Produto | undefined {
  return produtos.find((p) => p.slug === slug);
}

/** Ordem curada manualmente (campo ordem, destaques primeiro). */
export function produtosOrdenados(): Produto[] {
  return [...produtos].sort((a, b) => a.ordem - b.ordem);
}

export function nomeCategoria(slug: string): string {
  return categorias.find((c) => c.slug === slug)?.nome ?? slug;
}

/** Média calculada a partir das avaliações — nunca digitada à mão. */
export function notaMedia(produto: Produto): number {
  if (produto.avaliacoes.length === 0) return 0;
  const soma = produto.avaliacoes.reduce((t, a) => t + a.nota, 0);
  return soma / produto.avaliacoes.length;
}

export function notaMediaFormatada(produto: Produto): string {
  return formatarNota(notaMedia(produto));
}

export function produtosPorCategoria(slug: CategoriaSlug): Produto[] {
  return produtosOrdenados().filter((p) => p.categoria === slug);
}

export function urlProduto(produto: Produto): string {
  return `${loja.siteUrl}/produto/${produto.slug}`;
}

export function caminhosProdutos(): MetadataRoute.Sitemap[number][] {
  return produtos.map((p) => ({
    url: urlProduto(p),
    changeFrequency: "weekly" as const,
    priority: p.destaque ? 0.9 : 0.7,
  }));
}