import type { Lang, Localized } from '../contexts/lang'

export type CriativoCategory = 'anuncios' | 'feed' | 'email-marketing'

export type SlideFormat = 'square' | 'portrait'

export interface CriativoRow {
  label?: Localized<string>
  format: SlideFormat
  pieces: string[]
}

export interface CriativoCampaign {
  id: string
  client: string
  title: Localized<string>
  year: string
  description?: Localized<string>
  master?: string
  rows: CriativoRow[]
}

export interface CategoryMeta {
  slug: CriativoCategory
  name: Localized<string>
  tagline: Localized<string>
  description: Localized<string>
  accent: 'lime' | 'pink' | 'white'
  previewImage?: string
}

export interface LocalizedCriativoRow {
  label?: string
  format: SlideFormat
  pieces: string[]
}

export interface LocalizedCriativoCampaign {
  id: string
  client: string
  title: string
  year: string
  description?: string
  master?: string
  rows: LocalizedCriativoRow[]
}

export interface LocalizedCategoryMeta {
  slug: CriativoCategory
  name: string
  tagline: string
  description: string
  accent: 'lime' | 'pink' | 'white'
  previewImage?: string
}

export const categoryOrder: CriativoCategory[] = ['feed', 'anuncios', 'email-marketing']

export const categoryMeta: Record<CriativoCategory, CategoryMeta> = {
  anuncios: {
    slug: 'anuncios',
    name: { pt: 'Anúncios', en: 'Ads' },
    tagline: {
      pt: 'Criativo performático para mídia paga',
      en: 'Performance creative for paid media',
    },
    description: {
      pt: 'Campanhas de tráfego pago — direção criativa, copy e desdobramentos pra Meta Ads, TikTok Ads e demais plataformas.',
      en: 'Paid traffic campaigns — creative direction, copy, and variants for Meta Ads, TikTok Ads, and other platforms.',
    },
    accent: 'lime',
    previewImage: '/criativos/ads/ada-nutraceuticos-dia-das-maes/master.png',
  },
  feed: {
    slug: 'feed',
    name: { pt: 'Criativos para Feed', en: 'Feed Creatives' },
    tagline: {
      pt: 'Conteúdo orgânico e identidade no feed',
      en: 'Organic content and brand identity in the feed',
    },
    description: {
      pt: 'Peças contínuas pra social media — posts, carrosséis e identidade visual aplicada no feed das marcas.',
      en: 'Ongoing social media assets — posts, carousels, and visual identity applied to brand feeds.',
    },
    accent: 'pink',
    previewImage: '/criativos/feed/forsun/feed-01.png',
  },
  'email-marketing': {
    slug: 'email-marketing',
    name: { pt: 'E-mail Marketing', en: 'Email Marketing' },
    tagline: {
      pt: 'Templates e campanhas de nutrição',
      en: 'Templates and nurture campaigns',
    },
    description: {
      pt: 'Templates e disparos pra nutrição de base, lançamentos e relacionamento — design pensado pra inbox.',
      en: 'Templates and sends for lead nurturing, launches, and relationship — design crafted for the inbox.',
    },
    accent: 'white',
    previewImage: '/criativos/email-marketing/ada-nutraceuticos-regua-crm/01-boas-vindas-desconto.png',
  },
}

export const campaignsByCategory: Record<CriativoCategory, CriativoCampaign[]> = {
  anuncios: [
    {
      id: 'mari-maria-black-friday',
      client: 'Mari Maria Makeup',
      title: { pt: 'Black Friday', en: 'Black Friday' },
      year: '2026',
      description: {
        pt: 'Criativos de Black Friday pra Mari Maria Makeup: 6 peças com o "até 70% OFF" como protagonista, alternando entre tipografia gigante, produto em destaque e oferta com preço. Laranja da marca no comando, fundo neutro e as faixas com o logo amarrando a campanha.',
        en: 'Black Friday creatives for Mari Maria Makeup: 6 pieces with "up to 70% OFF" front and center, alternating between oversized type, hero product shots, and price-led offers. The brand\'s orange leads, on a neutral ground, with logo bands tying the campaign together.',
      },
      rows: [
        {
          format: 'square',
          pieces: Array.from({ length: 6 }, (_, i) =>
            `/criativos/ads/mari-maria-black-friday/feed-${String(i + 1).padStart(2, '0')}.png`,
          ),
        },
      ],
    },
    {
      id: 'francis-relancamento-classicos',
      client: 'Francis',
      title: { pt: 'Re-lançamento dos Clássicos', en: 'Classics Relaunch' },
      year: '2026',
      description: {
        pt: 'Direção criativa pro re-lançamento da linha de clássicos da Francis — sistema com 5 peças pro feed e 5 desdobramentos verticais pra stories, com tratamento visual dos produtos e hierarquia tipográfica destacando o retorno dos favoritos.',
        en: 'Creative direction for the relaunch of Francis\' classics line — a system with 5 feed pieces and 5 vertical stories variants, with product visual treatment and typographic hierarchy highlighting the return of the favorites.',
      },
      rows: [
        {
          label: { pt: 'Feed', en: 'Feed' },
          format: 'square',
          pieces: [
            '/criativos/ads/francis/feed-01.png',
            '/criativos/ads/francis/feed-02.png',
            '/criativos/ads/francis/feed-03.png',
            '/criativos/ads/francis/feed-04.png',
            '/criativos/ads/francis/feed-05.png',
          ],
        },
        {
          label: { pt: 'Stories', en: 'Stories' },
          format: 'portrait',
          pieces: [
            '/criativos/ads/francis/story-01.png',
            '/criativos/ads/francis/story-02.png',
            '/criativos/ads/francis/story-03.png',
            '/criativos/ads/francis/story-04.png',
            '/criativos/ads/francis/story-05.png',
          ],
        },
      ],
    },
    {
      id: 'voltys-eletrolitos',
      client: 'Voltys',
      title: { pt: 'Campanha de Eletrólitos', en: 'Electrolytes Campaign' },
      year: '2026',
      description: {
        pt: 'Direção criativa pra mídia paga da Voltys (eletrólitos) — posicionamento "zero excessos, tudo o que precisa". Sistema com 10 ads pro feed e 10 desdobramentos verticais pra stories, mantendo a paleta clean e a hierarquia tipográfica da marca.',
        en: 'Creative direction for Voltys (electrolytes) paid media — positioning "zero excess, everything you need". System with 10 feed ads and 10 vertical stories variants, keeping the brand\'s clean palette and typographic hierarchy.',
      },
      rows: [
        {
          label: { pt: 'Feed', en: 'Feed' },
          format: 'square',
          pieces: Array.from({ length: 10 }, (_, i) =>
            `/criativos/ads/voltys/feed-${String(i + 1).padStart(2, '0')}.png`,
          ),
        },
        {
          label: { pt: 'Stories', en: 'Stories' },
          format: 'portrait',
          pieces: Array.from({ length: 10 }, (_, i) =>
            `/criativos/ads/voltys/story-${String(i + 1).padStart(2, '0')}.png`,
          ),
        },
      ],
    },
    {
      id: 'ada-dia-das-maes',
      client: 'ADA Nutracêuticos',
      title: { pt: 'Campanha do Dia das Mães', en: 'Mother\'s Day Campaign' },
      year: '2026',
      description: {
        pt: 'Direção criativa pra campanha de Dia das Mães — 4 combos especiais com brinde, cada um pensado pra um perfil de consumidora. Layout mãe + desdobramentos individuais.',
        en: 'Creative direction for the Mother\'s Day campaign — 4 special combos with gifts, each designed for a customer profile. Master layout + individual variants.',
      },
      master: '/criativos/ads/ada-nutraceuticos-dia-das-maes/master.png',
      rows: [
        {
          format: 'square',
          pieces: [
            '/criativos/ads/ada-nutraceuticos-dia-das-maes/combo-01.png',
            '/criativos/ads/ada-nutraceuticos-dia-das-maes/combo-02.png',
            '/criativos/ads/ada-nutraceuticos-dia-das-maes/combo-03.png',
            '/criativos/ads/ada-nutraceuticos-dia-das-maes/combo-04.png',
          ],
        },
      ],
    },
  ],
  feed: [
    {
      id: 'belle-acessories',
      client: 'Belle Acessórios',
      title: { pt: 'Peças Avulsas', en: 'Standalone Pieces' },
      year: '2023',
      description: {
        pt: 'Criativos avulsos pra Belle Acessórios — direção de imagem com foco em material natural (mármore, ouro, pérola) e copy editorial pra comunicar valor sem perder a leveza do feed.',
        en: 'Standalone creatives for Belle Acessórios — image direction focused on natural materials (marble, gold, pearl) and editorial copy to communicate value without losing feed lightness.',
      },
      rows: [
        {
          label: { pt: 'Feed', en: 'Feed' },
          format: 'square',
          pieces: [
            '/criativos/feed/belle-acessories/feed-01.png',
            '/criativos/feed/belle-acessories/feed-02.png',
          ],
        },
        {
          label: { pt: 'Stories', en: 'Stories' },
          format: 'portrait',
          pieces: [
            '/criativos/feed/belle-acessories/story-01.jpg',
            '/criativos/feed/belle-acessories/story-02.jpg',
          ],
        },
      ],
    },
    {
      id: 'forsun-feed',
      client: 'Forsun',
      title: { pt: 'Identidade no Feed', en: 'Feed Identity' },
      year: '2025',
      description: {
        pt: 'Direção visual contínua pra Forsun no Instagram — posts e stories alinhados, do conceito ao desdobramento. Sistema replicável pra alimentar feed e stories com a mesma voz.',
        en: 'Ongoing visual direction for Forsun on Instagram — aligned posts and stories, from concept to variant. Replicable system to feed both feed and stories with the same voice.',
      },
      rows: [
        {
          label: { pt: 'Feed', en: 'Feed' },
          format: 'square',
          pieces: Array.from({ length: 20 }, (_, i) =>
            `/criativos/feed/forsun/feed-${String(i + 1).padStart(2, '0')}.png`,
          ),
        },
        {
          label: { pt: 'Stories', en: 'Stories' },
          format: 'portrait',
          pieces: Array.from({ length: 20 }, (_, i) =>
            `/criativos/feed/forsun/story-${String(i + 1).padStart(2, '0')}.png`,
          ),
        },
      ],
    },
  ],
  'email-marketing': [
    {
      id: 'rezzet-waitlist',
      client: 'Rezzet',
      title: { pt: 'Régua de Waitlist', en: 'Waitlist Flow' },
      year: '2026',
      description: {
        pt: 'Design de 3 disparos pra waitlist da Rezzet, marca canadense de comida natural pra cachorro, antes da loja abrir: boas-vindas, nutrição com o programa de indicação e o aviso de pré-lançamento com a data. Identidade com verde-limão, tipografia manuscrita e recortes de foto pra deixar o e-mail com cara de marca, não de newsletter.',
        en: 'Design of 3 sends for the waitlist of Rezzet, a Canadian real-food brand for dogs, ahead of the store launch: welcome, nurture with the referral program, and the pre-launch notice with the date. Lime green, handwritten type, and photo cutouts to make the emails feel like the brand, not a newsletter.',
      },
      rows: [
        {
          format: 'portrait',
          pieces: [
            '/criativos/email-marketing/rezzet/01-boas-vindas.png',
            '/criativos/email-marketing/rezzet/02-nutricao.png',
            '/criativos/email-marketing/rezzet/03-pre-lancamento.png',
          ],
        },
      ],
    },
    {
      id: 'francis-emails-sortidos',
      client: 'Francis',
      title: { pt: 'E-mails Sortidos', en: 'Assorted Emails' },
      year: '2026',
      description: {
        pt: 'Design de e-mails avulsos pra Francis — peças independentes com direção visual alinhada à marca, cada uma pensada pra um disparo pontual.',
        en: 'Standalone email designs for Francis — independent pieces with visual direction aligned to the brand, each crafted for a one-off send.',
      },
      rows: [
        {
          format: 'portrait',
          pieces: [
            '/criativos/email-marketing/francis/01.png',
            '/criativos/email-marketing/francis/02.png',
            '/criativos/email-marketing/francis/03.png',
            '/criativos/email-marketing/francis/04.png',
          ],
        },
      ],
    },
    {
      id: 'oficina-de-inverno',
      client: 'Oficina de Inverno',
      title: { pt: 'E-mails Editoriais', en: 'Editorial Emails' },
      year: '2026',
      description: {
        pt: 'Design e direção visual de e-mails pra Oficina de Inverno — guias de camadas (layering), edições por cor e envios com foco em produto. Layout editorial pensado pra realçar tecidos, texturas e paleta da marca.',
        en: 'Design and art direction of emails for Oficina de Inverno — layering guides, color edits, and product-focused sends. Editorial layout crafted to highlight fabrics, textures, and the brand\'s palette.',
      },
      rows: [
        {
          format: 'portrait',
          pieces: [
            '/criativos/email-marketing/oficina-de-inverno/01-camadas-inverno-a.png',
            '/criativos/email-marketing/oficina-de-inverno/02-camadas-inverno-b.png',
            '/criativos/email-marketing/oficina-de-inverno/03-shop-by-color-caramelo.png',
            '/criativos/email-marketing/oficina-de-inverno/04-cardigans.png',
          ],
        },
      ],
    },
    {
      id: 'qix-winback',
      client: 'QIX',
      title: { pt: 'Régua de Winback', en: 'Winback Flow' },
      year: '2026',
      description: {
        pt: 'Design de 3 disparos pro fluxo de winback da QIX — escalonados a 4, 7 e 90 dias, com cupom progressivo, gatilhos de urgência e CTA de WhatsApp. Foco no visual dos e-mails, alinhado à identidade da marca.',
        en: 'Design of 3 emails for QIX\'s winback flow — spaced at 4, 7, and 90 days, with progressive coupons, urgency triggers, and a WhatsApp CTA. Focus on the emails\' visuals, aligned to the brand identity.',
      },
      rows: [
        {
          format: 'portrait',
          pieces: [
            '/criativos/email-marketing/qix/01-04-dias.png',
            '/criativos/email-marketing/qix/02-07-dias.png',
            '/criativos/email-marketing/qix/03-90-dias.png',
          ],
        },
      ],
    },
    {
      id: 'ada-regua-crm',
      client: 'ADA Nutracêuticos',
      title: { pt: 'Régua de E-mail Marketing', en: 'CRM Email Flow' },
      year: '2026',
      description: {
        pt: 'Design de 6 templates pra régua de CRM da ADA — do boas-vindas com cashback até reativação por aniversário, indicação de amigo e atualização de plataforma. Foco no visual dos e-mails, pensado pra inbox.',
        en: 'Design of 6 templates for ADA\'s CRM flow — from cashback welcome to birthday reactivation, friend referral, and platform update. Focus on email visuals, crafted for the inbox.',
      },
      rows: [
        {
          format: 'portrait',
          pieces: [
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/01-boas-vindas-desconto.png',
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/02-boas-vindas-health-points.png',
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/03-agradecimento-pedido.png',
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/04-aniversario.png',
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/05-indicacao-amigo.png',
            '/criativos/email-marketing/ada-nutraceuticos-regua-crm/06-adaclinconnect.png',
          ],
        },
      ],
    },
  ],
}

export function resolveCategoryMeta(meta: CategoryMeta, lang: Lang): LocalizedCategoryMeta {
  return {
    slug: meta.slug,
    name: meta.name[lang],
    tagline: meta.tagline[lang],
    description: meta.description[lang],
    accent: meta.accent,
    previewImage: meta.previewImage,
  }
}

export function resolveCampaign(c: CriativoCampaign, lang: Lang): LocalizedCriativoCampaign {
  return {
    id: c.id,
    client: c.client,
    title: c.title[lang],
    year: c.year,
    description: c.description?.[lang],
    master: c.master,
    rows: c.rows.map((r) => ({
      label: r.label?.[lang],
      format: r.format,
      pieces: r.pieces,
    })),
  }
}

export function getLocalizedCategoryMeta(lang: Lang): Record<CriativoCategory, LocalizedCategoryMeta> {
  return Object.fromEntries(
    (Object.keys(categoryMeta) as CriativoCategory[]).map((key) => [
      key,
      resolveCategoryMeta(categoryMeta[key], lang),
    ]),
  ) as Record<CriativoCategory, LocalizedCategoryMeta>
}

export function getLocalizedCampaignsByCategory(lang: Lang): Record<CriativoCategory, LocalizedCriativoCampaign[]> {
  return Object.fromEntries(
    (Object.keys(campaignsByCategory) as CriativoCategory[]).map((key) => [
      key,
      campaignsByCategory[key].map((c) => resolveCampaign(c, lang)),
    ]),
  ) as Record<CriativoCategory, LocalizedCriativoCampaign[]>
}
