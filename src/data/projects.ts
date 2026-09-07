import type { Lang, Localized } from '../contexts/lang'

export type Accent = 'lime' | 'pink' | 'white' | 'neutral'

export interface CaseSection {
  image: string
  title: Localized<string>
  description: Localized<string>
}

export interface Project {
  id: number
  slug: string
  title: Localized<string>
  year: string
  category: Localized<string>
  keyword: Localized<string>
  tabLeft: string
  tags: Localized<string[]>
  description: Localized<string>
  longDescription: Localized<string>
  cover: string
  oldUrl: string
  liveUrl?: string
  role: Localized<string>
  deliverables: Localized<string[]>
  accent: Accent
  gallery?: string[]
  caseStudy?: CaseSection[]
  fullPreview?: {
    desktop?: string
    mobile?: string
  }
  galleryBg?: string
}

export interface LocalizedCaseSection {
  image: string
  title: string
  description: string
}

export interface LocalizedProject {
  id: number
  slug: string
  title: string
  year: string
  category: string
  keyword: string
  tabLeft: string
  tags: string[]
  description: string
  longDescription: string
  cover: string
  oldUrl: string
  liveUrl?: string
  role: string
  deliverables: string[]
  accent: Accent
  gallery?: string[]
  caseStudy?: LocalizedCaseSection[]
  fullPreview?: {
    desktop?: string
    mobile?: string
  }
  galleryBg?: string
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'pecas-graficas',
    title: { pt: 'Criativos', en: 'Creative Work' },
    year: '2022 — 2026',
    category: { pt: 'Branding', en: 'Branding' },
    keyword: { pt: 'DESIGN GRÁFICO', en: 'GRAPHIC DESIGN' },
    tabLeft: '3%',
    tags: {
      pt: ['Social Media', 'E-mail Marketing', 'Multi-cliente'],
      en: ['Social Media', 'Email Marketing', 'Multi-client'],
    },
    description: {
      pt: 'Direção criativa pra múltiplos clientes desde 2022 — campanhas de social media, e-mail marketing e conteúdo recorrente. Cada marca com seu sistema visual replicável e voz própria.',
      en: 'Creative direction for multiple clients since 2022 — social media campaigns, email marketing, and recurring content. Each brand with its own replicable visual system and voice.',
    },
    longDescription: {
      pt: 'Direção criativa contínua pra múltiplos clientes desde 2022 — campanhas de lançamento, peças de social media, e-mail marketing, conteúdo recorrente e sistemas visuais aplicados. Cada cliente exige uma voz própria e um sistema replicável: o trabalho é fazer cada marca ficar reconhecível dentro do ruído do feed e da inbox, sem trair a estratégia. Volume, consistência e adaptação entre tons radicalmente diferentes — do editorial ao performático, do sofisticado ao espontâneo.',
      en: 'Ongoing creative direction for multiple clients since 2022 — launch campaigns, social media assets, email marketing, recurring content, and applied visual systems. Each client requires their own voice and a replicable system: the job is making each brand recognizable inside the noise of the feed and inbox, without betraying strategy. Volume, consistency, and adaptation across radically different tones — from editorial to performance, from sophisticated to spontaneous.',
    },
    cover: 'https://cdn.myportfolio.com/47fe971d-a65e-45a7-afba-3ca6fcea238c/60570813-114b-4d2f-bc3c-4c83afb58531_carw_202x158x1920.jpg?h=c92dc8f9cf90d55c7705085414f9a6bc',
    oldUrl: 'https://mlkb.myportfolio.com/social-media',
    role: { pt: 'Graphic Design', en: 'Graphic Design' },
    deliverables: {
      pt: ['Posts', 'Campanhas', 'E-mails'],
      en: ['Posts', 'Campaigns', 'Emails'],
    },
    accent: 'white',
  },
  {
    id: 2,
    slug: 'fenty-beauty',
    title: { pt: 'Fenty Beauty', en: 'Fenty Beauty' },
    year: '2025',
    category: { pt: 'Landing Page', en: 'Landing Page' },
    keyword: { pt: 'LANDING PAGE', en: 'LANDING PAGE' },
    tabLeft: '28%',
    tags: {
      pt: ['E-commerce', 'Beauty', 'Editorial'],
      en: ['E-commerce', 'Beauty', 'Editorial'],
    },
    description: {
      pt: 'Landing page conceitual para a Fenty Beauty com foco em storytelling de produto e estética editorial de luxo. Explorei transições de imagem, tipografia serif imponente e paleta inspirada nos tons da própria marca.',
      en: 'Conceptual landing page for Fenty Beauty focused on product storytelling and editorial luxury aesthetics. Explored image transitions, imposing serif typography, and a palette pulled from the brand\'s own tones.',
    },
    longDescription: {
      pt: 'Projeto conceitual de redesign da landing page da Fenty Beauty, marca da Rihanna. O objetivo foi traduzir a atitude da marca — diversidade, ousadia e luxo democrático — em uma experiência web cinematográfica. Trabalhei o ritmo da página com transições de imagem fullscreen, tipografia serif em escala editorial, e uma paleta cromática extraída diretamente dos packagings dos produtos. A versão final foi prototipada em Framer e está disponível no link abaixo.',
      en: 'Conceptual redesign of the Fenty Beauty landing page, Rihanna\'s brand. The goal was to translate the brand\'s attitude — diversity, boldness, and democratic luxury — into a cinematic web experience. I paced the page with fullscreen image transitions, editorial-scale serif typography, and a color palette pulled directly from the product packaging. The final version was prototyped in Framer and is available at the link below.',
    },
    cover: 'https://cdn.myportfolio.com/47fe971d-a65e-45a7-afba-3ca6fcea238c/03a10940-2b1e-4bed-8c4c-f0cf44203ac6_carw_202x158x1920.png?h=c82285b685adb23774ed42f1fc9603a3',
    oldUrl: 'https://mlkb.myportfolio.com/fenty-beauty-landing-page',
    liveUrl: 'https://fenty.framer.website/',
    role: { pt: 'Design & Art Direction', en: 'Design & Art Direction' },
    deliverables: {
      pt: ['UI Design', 'Wireframes', 'Prototype'],
      en: ['UI Design', 'Wireframes', 'Prototype'],
    },
    accent: 'pink',
    galleryBg: '#0C0014',
    gallery: [
      '/projects/fenty/01-hero.png',
      '/projects/fenty/08-description.png',
      '/projects/fenty/02-main-goal.png',
      '/projects/fenty/03-moodboard.png',
      '/projects/fenty/04-info-architecture.png',
      '/projects/fenty/05-design-process.png',
      '/projects/fenty/06-typography-colors.png',
      '/projects/fenty/07-landing-page.png',
      '/projects/fenty/09-thank-you.png',
    ],
  },
  {
    id: 5,
    slug: 'ovomaltine-proteina',
    title: { pt: 'Protein Crisp Ovomaltine', en: 'Protein Crisp Ovomaltine' },
    year: '2026',
    category: { pt: 'Landing Page', en: 'Landing Page' },
    keyword: { pt: 'LANDING PAGE', en: 'LANDING PAGE' },
    tabLeft: '40%',
    tags: {
      pt: ['Landing Page', 'Copywriting', 'E-commerce'],
      en: ['Landing Page', 'Copywriting', 'E-commerce'],
    },
    description: {
      pt: 'Landing page pra ação exclusiva da Integralmedica — receber a Protein Crisp Ovomaltine recém-saída da fábrica. Copy e design com narrativa "da produção à primeira mordida" e mecânica de CEP pra reforçar exclusividade.',
      en: 'Landing page for an exclusive Integralmedica action — receive the Protein Crisp Ovomaltine straight from the factory. Copy and design with a "from production to first bite" narrative and a ZIP-code mechanic to reinforce exclusivity.',
    },
    longDescription: {
      pt: 'Landing page pra ação exclusiva da Integralmedica na Grande São Paulo — permitir que o consumidor receba a Protein Crisp Ovomaltine recém-saída da fábrica, antes da distribuição tradicional. Trabalhei copy e design da página inteira, transformando uma logística restrita em experiência de valor. A estética preto/vermelho e a tipografia bold reforçam a sensação de edição limitada e proximidade com a linha de fábrica — copy e hierarquia foram desenhadas juntas, com cada seção resolvendo uma etapa da persuasão sem redundância.',
      en: 'Landing page for an exclusive Integralmedica action in Greater São Paulo — letting customers receive the Protein Crisp Ovomaltine straight from the factory, before traditional distribution. I worked on the copy and design of the whole page, turning restricted logistics into a value experience. The black/red aesthetic and bold typography reinforce the sense of limited edition and proximity to the production line — copy and hierarchy were designed together, with each section solving a step of persuasion without redundancy.',
    },
    cover: '/projects/ovomaltine-proteina/01-hero.png',
    oldUrl: '',
    role: { pt: 'Copy & UI Design', en: 'Copy & UI Design' },
    deliverables: {
      pt: ['Copywriting', 'UI Design', 'Art Direction'],
      en: ['Copywriting', 'UI Design', 'Art Direction'],
    },
    accent: 'pink',
    galleryBg: '#0A0000',
    fullPreview: {
      desktop: '/projects/ovomaltine-proteina/full-desktop.png',
      mobile: '/projects/ovomaltine-proteina/full-mobile.png',
    },
    caseStudy: [
      {
        image: '/projects/ovomaltine-proteina/01-hero.png',
        title: {
          pt: 'Hero — Da fábrica direto para você',
          en: 'Hero — From the factory straight to you',
        },
        description: {
          pt: 'Abertura direta: headline afirmativa + verificador de CEP no primeiro dobra e vídeo curto do produto. A ideia foi criar tração imediata — comunicar a oferta e já pedir a ação (CEP) sem forçar o usuário a rolar pra entender.',
          en: 'Direct opening: affirmative headline + ZIP-code checker above the fold and a short product video. The idea was to create immediate traction — communicate the offer and ask for the action (ZIP code) without forcing the user to scroll to understand.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/02-experiencia-exclusiva.png',
        title: {
          pt: 'Uma experiência exclusiva Integralmedica',
          en: 'An exclusive Integralmedica experience',
        },
        description: {
          pt: 'Contextualização emocional da proposta: não é só uma compra, é acesso a um momento que quase ninguém vê. A imagem da barrinha na mão comunica proximidade e escala real, evitando o hero shot institucional que distancia.',
          en: 'Emotional context for the offer: it\'s not just a purchase, it\'s access to a moment almost nobody sees. The image of the bar in-hand communicates proximity and real scale, avoiding the distant institutional hero shot.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/03-timeline-fabrica.png',
        title: {
          pt: 'Da produção à primeira mordida',
          en: 'From production to first bite',
        },
        description: {
          pt: 'Visualização da jornada em 4 estágios (Produção → Separação → Envio → Primeira mordida). Ancora a promessa abstrata em algo tangível — o consumidor vê o caminho e entende o valor concreto do "recém-saída da fábrica".',
          en: 'Journey visualization in 4 stages (Production → Sorting → Shipping → First bite). Anchors the abstract promise in something tangible — the customer sees the path and understands the concrete value of "straight from the factory".',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/04-como-funciona.png',
        title: {
          pt: 'Como funciona — 3 passos',
          en: 'How it works — 3 steps',
        },
        description: {
          pt: 'Passo a passo objetivo (quantidade → CEP → recebimento) sobre fundo vermelho vibrante pra quebrar o ritmo escuro das seções anteriores. Remove fricção mental: se parece fácil de fazer, parece fácil de comprar.',
          en: 'Objective step-by-step (quantity → ZIP → delivery) over a vibrant red background to break the dark rhythm of previous sections. Removes mental friction: if it looks easy to do, it looks easy to buy.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/05-produto.png',
        title: {
          pt: 'Card de produto & escassez',
          en: 'Product card & scarcity',
        },
        description: {
          pt: 'Momento da conversão. Card completo com preço em destaque, seletor de sabor e ancoragem de escassez ("Lote limitado"). Tudo o que o usuário precisa pra decidir sem sair da seção.',
          en: 'Conversion moment. Full card with prominent pricing, flavor selector, and scarcity anchor ("Limited batch"). Everything the user needs to decide without leaving the section.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/06-cep.png',
        title: {
          pt: 'Verificador de CEP',
          en: 'ZIP-code checker',
        },
        description: {
          pt: 'Repetição estratégica do formulário do hero. Não é redundância: é uma segunda oportunidade de conversão pra quem chegou até aqui sem ter preenchido antes, agora já convencido pela narrativa.',
          en: 'Strategic repetition of the hero form. Not redundancy: a second conversion opportunity for anyone who got here without filling it in before, now convinced by the narrative.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/07-faq.png',
        title: {
          pt: 'FAQ — objeções mapeadas',
          en: 'FAQ — mapped objections',
        },
        description: {
          pt: 'Cobre as 3 dúvidas previsíveis: "é diferente do produto tradicional?", "por que só Grande São Paulo?", "posso comprar mais de uma caixa?". Cada resposta remove uma barreira específica antes do CTA final.',
          en: 'Covers the 3 predictable questions: "is it different from the regular product?", "why only Greater São Paulo?", "can I buy more than one box?". Each answer removes a specific barrier before the final CTA.',
        },
      },
      {
        image: '/projects/ovomaltine-proteina/08-cta-final.png',
        title: {
          pt: 'CTA final — a fábrica abriu as portas',
          en: 'Final CTA — the factory opened its doors',
        },
        description: {
          pt: 'Fechamento retomando a headline principal com virada de tom: "A fábrica abriu as portas. Agora é a sua vez." Dá circularidade à narrativa e reforça o convite com o mesmo peso da abertura.',
          en: 'Closing that returns to the main headline with a tonal shift: "The factory opened its doors. Now it\'s your turn." Gives circularity to the narrative and reinforces the invitation with the same weight as the opening.',
        },
      },
    ],
  },
  {
    id: 3,
    slug: 'catmatch',
    title: { pt: 'CatMatch', en: 'CatMatch' },
    year: '2023',
    category: { pt: 'UI/UX', en: 'UI/UX' },
    keyword: { pt: 'MOBILE / UX', en: 'MOBILE / UX' },
    tabLeft: '52%',
    tags: {
      pt: ['Mobile App', 'Pets', 'Social'],
      en: ['Mobile App', 'Pets', 'Social'],
    },
    description: {
      pt: 'Plataforma de adoção de gatos com sistema de match, perfil de temperamento e onboarding lúdico. Um projeto que une design funcional com propósito social.',
      en: 'Cat adoption platform with a matching system, temperament profile, and playful onboarding. A project that pairs functional design with social purpose.',
    },
    longDescription: {
      pt: 'CatMatch é uma plataforma de adoção responsável de gatos que aplica a lógica de "match" pra conectar tutores e felinos com base em temperamento, energia e estilo de vida. O onboarding é lúdico mas funcional: cada pergunta alimenta um algoritmo de compatibilidade. Trabalhei o design com foco em acessibilidade emocional — cada gato tem ficha completa, fotos reais e histórico, sem mascarar dificuldades.',
      en: 'CatMatch is a responsible cat adoption platform that applies "match" logic to connect owners and cats based on temperament, energy, and lifestyle. Onboarding is playful yet functional: each question feeds a compatibility algorithm. I focused the design on emotional accessibility — every cat has a full profile, real photos, and history, with no masking of challenges.',
    },
    cover: 'https://cdn.myportfolio.com/47fe971d-a65e-45a7-afba-3ca6fcea238c/44676983-4627-402a-aabe-8af96cc62a65_rwc_0x24x2700x2110x1920.png?h=6ca7d0bcf312d468f64d791e79f27485',
    oldUrl: 'https://mlkb.myportfolio.com/catmatch-uiux',
    role: { pt: 'Product Design', en: 'Product Design' },
    deliverables: {
      pt: ['UX Research', 'UI Design', 'Prototype'],
      en: ['UX Research', 'UI Design', 'Prototype'],
    },
    accent: 'lime',
  },
  {
    id: 4,
    slug: 'smooti',
    title: { pt: 'Smooti', en: 'Smooti' },
    year: '2023',
    category: { pt: 'Branding', en: 'Branding' },
    keyword: { pt: 'ID VISUAL', en: 'VISUAL ID' },
    tabLeft: '76%',
    tags: {
      pt: ['Identidade Visual', 'Logo', 'F&B'],
      en: ['Visual Identity', 'Logo', 'F&B'],
    },
    description: {
      pt: 'Identidade visual completa para marca de smoothies artesanais. Paleta vibrante, sistema modular e aplicações do Instagram ao ponto físico — branding pra marca ser lembrada.',
      en: 'Full visual identity for an artisanal smoothie brand. Vibrant palette, modular system, and applications from Instagram to the physical spot — branding built to be remembered.',
    },
    longDescription: {
      pt: 'Identidade visual completa pra Smooti, marca de smoothies artesanais. Construí um sistema visual modular: logo principal + variações, paleta vibrante derivada das frutas reais usadas no produto, tipografia mista (display imponente + sans humanista) e biblioteca de aplicações que cobre do Instagram ao copo físico. O briefing era simples: "queremos parecer fresco sem virar mais uma marca de juice clichê" — e o sistema foi montado pra escalar sem perder personalidade.',
      en: 'Full visual identity for Smooti, an artisanal smoothie brand. I built a modular visual system: primary logo + variations, vibrant palette derived from the actual fruits used in the product, mixed typography (imposing display + humanist sans), and an application library covering everything from Instagram to the physical cup. The brief was simple: "we want to feel fresh without becoming another clichéd juice brand" — and the system was built to scale without losing personality.',
    },
    cover: 'https://cdn.myportfolio.com/47fe971d-a65e-45a7-afba-3ca6fcea238c/e8f6a76d-708d-4fee-9993-6fceedea12c4_rwc_186x0x1023x800x1023.png?h=2a5b7cbce01d404d7030205b1ee100a5',
    oldUrl: 'https://mlkb.myportfolio.com/smooti-1',
    role: { pt: 'Brand Identity', en: 'Brand Identity' },
    deliverables: {
      pt: ['Logo', 'Manual', 'Aplicações'],
      en: ['Logo', 'Guidelines', 'Applications'],
    },
    accent: 'white',
    galleryBg: '#FFF8E5',
    gallery: [
      '/projects/smooti/01-case-study.jpg',
    ],
  },
]

export const accentBgColor: Record<Accent, string> = {
  lime: '#9BE800',
  pink: '#FF3399',
  white: '#F5F1EB',
  neutral: '#1A1A1A',
}

export const isDarkAccent = (a: Accent) => a === 'neutral' || a === 'pink'

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function resolveProject(p: Project, lang: Lang): LocalizedProject {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title[lang],
    year: p.year,
    category: p.category[lang],
    keyword: p.keyword[lang],
    tabLeft: p.tabLeft,
    tags: p.tags[lang],
    description: p.description[lang],
    longDescription: p.longDescription[lang],
    cover: p.cover,
    oldUrl: p.oldUrl,
    liveUrl: p.liveUrl,
    role: p.role[lang],
    deliverables: p.deliverables[lang],
    accent: p.accent,
    gallery: p.gallery,
    caseStudy: p.caseStudy?.map((s) => ({
      image: s.image,
      title: s.title[lang],
      description: s.description[lang],
    })),
    fullPreview: p.fullPreview,
    galleryBg: p.galleryBg,
  }
}

export function getLocalizedProjects(lang: Lang): LocalizedProject[] {
  return projects.map((p) => resolveProject(p, lang))
}

export function getLocalizedProjectBySlug(slug: string, lang: Lang): LocalizedProject | undefined {
  const p = getProjectBySlug(slug)
  return p ? resolveProject(p, lang) : undefined
}
