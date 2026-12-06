export type PillarIconKey =
  | "compass"
  | "users"
  | "graduationCap"
  | "award"
  | "sparkles"
  | "heartHandshake";

export interface ContactLink {
  url: string;
  label: string;
  display: string;
}

export interface WhatsAppContact extends ContactLink {
  number: string;
}

export interface InstagramContact extends ContactLink {
  handle: string;
}

export interface Contacts {
  email: string;
  linkedin: ContactLink;
  whatsapp?: WhatsAppContact;
  instagram?: InstagramContact;
}

export interface DigitalPresenceMetric {
  value: string;
  label: string;
  detail?: string;
  isSageBadge?: boolean;
}

export interface Pillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: PillarIconKey;
  sageTag?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  sageBadge?: string;
  summary?: string;
  achievements: string[];
  skillsHighlight?: string;
  focusAreas: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  category: string;
  period: string;
  grade?: string;
  modules?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  category: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
  proficiencySteps: 1 | 2 | 3 | 4;
}

export interface RecommendationItem {
  id: string;
  author: string;
  initials: string;
  role: string;
  relationship: string;
  date: string;
  highlight: string;
  paragraphs: string[];
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NatallyProfileData {
  profile: {
    name: string;
    firstName: string;
    lastName: string;
    monogram: string;
    pronouns: string;
    currentRole: string;
    currentCompany: string;
    positioning: string;
    positioningItems: string[];
    heroStatement: string;
    heroSummary: string;
    location: string;
    shortLocation: string;
    followersDisplay: string;
    connectionsDisplay: string;
    photo: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    gptwBadge: {
      label: string;
      period: string;
      fullLabel: string;
    };
  };
  seo: {
    title: string;
    description: string;
    siteName: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
  };
  navigation: NavItem[];
  contacts: Contacts;
  digitalPresence: DigitalPresenceMetric[];
  about: {
    eyebrow: string;
    title: string;
    quote: string;
    quoteAttribution: string;
    paragraphs: string[];
    credentialsSummary: {
      label: string;
      value: string;
    }[];
  };
  pillars: {
    eyebrow: string;
    title: string;
    intro: string;
    items: Pillar[];
  };
  experiences: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ExperienceItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    intro: string;
    items: EducationItem[];
  };
  certifications: CertificationItem[];
  keyCompetencies: string[];
  languages: LanguageItem[];
  recommendations: {
    eyebrow: string;
    title: string;
    intro: string;
    sourceNote: string;
    items: RecommendationItem[];
  };
  contactSection: {
    eyebrow: string;
    title: string;
    intro: string;
    availabilityNote: string;
    subjectSuggestions: string[];
  };
}

export const natallyData: NatallyProfileData = {
  profile: {
    name: "Natally Barreto",
    firstName: "Natally",
    lastName: "Barreto",
    monogram: "NB",
    pronouns: "ela/dela",
    currentRole: "HR Coordinator",
    currentCompany: "Expro",
    positioning:
      "HR Coordinator | RH Estratégico & DHO | Treinamento e Desenvolvimento | Análise Comportamental | Gestão de Pessoas | Profissional Coaching",
    positioningItems: [
      "HR Coordinator",
      "RH Estratégico & DHO",
      "Treinamento e Desenvolvimento",
      "Análise Comportamental",
      "Gestão de Pessoas",
      "Profissional Coaching",
    ],
    heroStatement: "Conectando pessoas, cultura e resultados sustentáveis.",
    heroSummary:
      "Coordenadora de Recursos Humanos na Expro, multinacional do setor de óleo e gás, apoiando operações e lideranças da região Nordeste e conduzindo projetos de abrangência LATAM em cultura organizacional, DHO e Great Place to Work (GPTW).",
    location: "Aracaju, Sergipe, Brasil",
    shortLocation: "Aracaju, SE",
    followersDisplay: "4.468 seguidores",
    connectionsDisplay: "Mais de 500 conexões",
    photo: {
      src: "/images/natally-perfil.jpeg",
      alt: "Retrato profissional de Natally Barreto, HR Coordinator especializada em RH Estratégico e DHO",
      width: 400,
      height: 400,
    },
    gptwBadge: {
      label: "Great Place To Work Certificada",
      period: "JUL 2026-JUL 2027 LATAM",
      fullLabel: "Great Place To Work Certificada (JUL 2026-JUL 2027 LATAM)",
    },
  },

  seo: {
    title: "Natally Barreto — HR Coordinator | RH Estratégico & DHO",
    description:
      "Apresentação executiva de Natally Barreto, HR Coordinator na Expro. Especialista em RH Estratégico & DHO, Treinamento e Desenvolvimento, Análise Comportamental (Profiler/DISC), Gestão de Pessoas, Profissional Coaching, GPTW LATAM e DEI em Aracaju, Sergipe.",
    siteName: "Natally Barreto",
    keywords: [
      "Natally Barreto",
      "HR Coordinator",
      "RH Estratégico",
      "DHO",
      "Desenvolvimento Humano e Organizacional",
      "Treinamento e Desenvolvimento",
      "Análise Comportamental Profiler",
      "Gestão de Pessoas",
      "Profissional Coaching",
      "Great Place To Work",
      "GPTW LATAM",
      "DEI",
      "Expro",
      "Aracaju",
      "Sergipe",
    ],
    ogTitle: "Natally Barreto | HR Coordinator · RH Estratégico & DHO",
    ogDescription:
      "HR Coordinator na Expro (Great Place To Work Certificada JUL 2026-JUL 2027 LATAM). RH Estratégico & DHO, Treinamento e Desenvolvimento, Análise Comportamental, Gestão de Pessoas e Profissional Coaching.",
  },

  navigation: [
    { label: "Sobre", href: "#sobre" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Trajetória", href: "#trajetoria" },
    { label: "Formação", href: "#formacao" },
    { label: "Recomendações", href: "#recomendacoes" },
  ],

  contacts: {
    email: "natally.araujobarreto@gmail.com",
    linkedin: {
      url: "https://www.linkedin.com/in/natally-barreto-87a2131a8",
      label: "LinkedIn",
      display: "in/natally-barreto",
    },
    whatsapp: {
      url: "https://wa.me/5579999322012",
      label: "WhatsApp",
      display: "(79) 99932-2012",
      number: "5579999322012",
    },
    instagram: {
      url: "https://www.instagram.com/natally.barreto/",
      label: "Instagram",
      display: "@natally.barreto",
      handle: "@natally.barreto",
    },
  },

  digitalPresence: [
    {
      value: "4.468",
      label: "Seguidores no LinkedIn",
      detail: "Presença ativa em RH, cultura e carreira",
    },
    {
      value: "+500",
      label: "Mais de 500 conexões",
      detail: "Rede profissional no Nordeste e LATAM",
    },
    {
      value: "GPTW",
      label: "Great Place To Work Certificada",
      detail: "JUL 2026-JUL 2027 LATAM",
      isSageBadge: true,
    },
    {
      value: "LATAM",
      label: "Projetos de RH",
      detail: "Operações Nordeste e escopo regional",
      isSageBadge: true,
    },
  ],

  about: {
    eyebrow: "01 · Sobre & Propósito",
    title: "RH estratégico que gera valor real ao negócio e às pessoas.",
    quote:
      "Acredito que um RH estratégico exerce um papel fundamental na geração de valor para o negócio, conectando pessoas, cultura e resultados.",
    quoteAttribution: "Propósito de atuação executiva",
    paragraphs: [
      "Atuo como Coordenadora de Recursos Humanos na Expro, multinacional do setor de óleo e gás, apoiando as operações e as lideranças da região Nordeste na implementação de estratégias de gestão de pessoas alinhadas aos objetivos do negócio e à excelência operacional.",
      "Minha atuação abrange Recrutamento & Seleção, Desenvolvimento Humano, Treinamento & Desenvolvimento, Gestão de Talentos e condução de projetos de abrangência LATAM, além de iniciativas voltadas ao fortalecimento da cultura organizacional, engajamento dos colaboradores e programas relacionados ao Great Place to Work (GPTW).",
      "Ao longo da minha trajetória, desenvolvi experiência na atração e retenção de talentos, apoio às lideranças, estruturação de processos de Recursos Humanos e implementação de programas de desenvolvimento, contribuindo para a construção de equipes de alta performance e para o alcance de resultados sustentáveis.",
      "Sou graduada em Gestão de Recursos Humanos, Analista Comportamental Profiler, Professional Coach e pós-graduada em Gestão de Pessoas e Recursos Humanos, com atuação voltada ao desenvolvimento de lideranças, gestão de talentos e fortalecimento da cultura organizacional.",
      "Acredito que um RH estratégico exerce um papel fundamental na geração de valor para o negócio, conectando pessoas, cultura e resultados. Meu propósito é apoiar líderes e equipes na construção de ambientes de trabalho seguros, colaborativos e de alta performance, promovendo o desenvolvimento contínuo e contribuindo para o crescimento sustentável da organização.",
    ],
    credentialsSummary: [
      { label: "Base atual", value: "Expro · Operações Nordeste & Projetos LATAM" },
      { label: "Certificação", value: "Great Place To Work (JUL 2026-JUL 2027 LATAM)" },
      { label: "Formação executiva", value: "MBA em Gestão de Pessoas e Recursos Humanos" },
      { label: "Especialização", value: "Acessibilidade, Diversidade e Inclusão · Profiler · Coaching" },
    ],
  },

  pillars: {
    eyebrow: "02 · Especialidades",
    title: "Pilares de Atuação",
    intro:
      "Seis frentes integradas que unem visão de negócio, método e sensibilidade humana para sustentar cultura, liderança e performance.",
    items: [
      {
        id: "rh-estrategico-bp",
        number: "01",
        title: "RH Estratégico & Business Partner",
        subtitle: "Alinhamento entre gente, operação e negócio",
        description:
          "Parceria próxima com lideranças na condução de projetos de abrangência LATAM, estruturação de processos de RH e decisões estratégicas orientadas à excelência operacional.",
        highlights: [
          "Projetos LATAM",
          "Apoio às lideranças",
          "Estruturação de processos",
        ],
        icon: "compass",
        sageTag: "Projetos LATAM",
      },
      {
        id: "atracao-selecao",
        number: "02",
        title: "Atração & Seleção de Talentos",
        subtitle: "Precisão técnica e aderência cultural",
        description:
          "Condução completa de processos seletivos para posições operacionais, comerciais e estratégicas — de estagiários ao nível sênior — com entrevistas por competências e avaliação de fit cultural.",
        highlights: [
          "Estagiários a Sênior",
          "Entrevistas por competências",
          "Fit cultural",
        ],
        icon: "users",
      },
      {
        id: "treinamento-lideranca",
        number: "03",
        title: "Treinamento, Desenvolvimento & Liderança",
        subtitle: "Evolução contínua de times e gestores",
        description:
          "Levantamento de necessidades de treinamento, desenho de trilhas e capacitações estratégicas alinhadas às demandas das áreas e programas focados no desenvolvimento de líderes.",
        highlights: [
          "Levantamento de necessidades",
          "Capacitações estratégicas",
          "Desenvolvimento de líderes",
        ],
        icon: "graduationCap",
      },
      {
        id: "cultura-engajamento-gptw",
        number: "04",
        title: "Cultura Organizacional, Engajamento & GPTW",
        subtitle: "Ambientes de confiança e marca empregadora",
        description:
          "Estratégias de clima organizacional e programas Great Place to Work (GPTW), fortalecimento de Employer Branding, endomarketing e cuidado ativo com a experiência do colaborador.",
        highlights: [
          "Clima organizacional",
          "Employer Branding",
          "Endomarketing & EX",
        ],
        icon: "award",
        sageTag: "GPTW LATAM",
      },
      {
        id: "analise-comportamental-coaching",
        number: "05",
        title: "Análise Comportamental & Coaching",
        subtitle: "Autoconhecimento aplicado à performance",
        description:
          "Aplicação das metodologias Profiler e DISC em seleção, mapeamento de potencial e desenvolvimento humano, apoiando decisões mais assertivas e trajetórias de crescimento.",
        highlights: [
          "Metodologia Profiler",
          "Avaliação DISC",
          "Desenvolvimento humano",
        ],
        icon: "sparkles",
      },
      {
        id: "diversidade-equidade-inclusao",
        number: "06",
        title: "Diversidade, Equidade & Inclusão",
        subtitle: "Pertencimento como base de inovação",
        description:
          "Especialista em Acessibilidade, Diversidade e Inclusão, com atuação prática em núcleo de DEI, disseminação de boas práticas e construção de espaços psicologicamente seguros.",
        highlights: [
          "Especialista em DEI",
          "Núcleo de Diversidade",
          "Comunicação inclusiva",
        ],
        icon: "heartHandshake",
      },
    ],
  },

  experiences: {
    eyebrow: "03 · Experiência",
    title: "Trajetória Profissional",
    intro:
      "Atuação consistente em ambientes corporativos de alta exigência — de serviços financeiros e telecomunicações a multinacional do setor de óleo e gás.",
    items: [
      {
        id: "expro",
        company: "Expro",
        role: "HR Coordinator",
        employmentType: "Tempo integral",
        period: "mai. de 2026 - o momento",
        duration: "8 meses",
        location: "Aracaju, Sergipe, Brasil · No local",
        isCurrent: true,
        sageBadge: "GPTW Certificada · JUL 2026-JUL 2027 LATAM",
        summary:
          "Coordenação de Recursos Humanos apoiando as operações e lideranças da região Nordeste em multinacional de óleo e gás, atuando nas frentes centrais de gente, cultura e projetos LATAM.",
        achievements: [
          "Talent Acquisition",
          "Learning & Development",
          "Employee Engagement",
          "Organizational Development",
          "Leadership Support",
          "Recruitment & Selection",
          "HR Projects",
        ],
        focusAreas: [
          "Operações Nordeste",
          "Projetos LATAM",
          "Great Place To Work (GPTW)",
        ],
      },
      {
        id: "brisanet",
        company: "Brisanet Telecomunicações",
        role: "Analista de RH Pleno | Atração & Seleção",
        employmentType: "Tempo integral",
        period: "mai. de 2025 - mai. de 2026",
        duration: "1 ano 1 mês",
        location: "Aracaju, Sergipe, Brasil · No local",
        sageBadge: "Clima Organizacional · GPTW",
        achievements: [
          "Condução de processos seletivos para diversos níveis hierárquicos, com foco em posições Comerciais e Operacionais nas regionais de SE, BA e AL;",
          "Planejamento e execução de estratégias voltadas à melhoria de indicadores de clima organizacional (GPTW);",
          "Desenvolvimento e aplicação de treinamentos voltados à sazonalidade e às necessidades estratégicas das áreas;",
          "Criação e implementação de ações de Employer Branding, fortalecendo a marca empregadora e o engajamento interno;",
          "Gestão de parcerias e relacionamento com instituições e parceiros locais para apoio em ações comerciais e de atração de talentos.",
        ],
        skillsHighlight:
          "Entrevistas por competências, Avaliação comportamental e mais 10 competências",
        focusAreas: [
          "Regionais SE · BA · AL",
          "Clima (GPTW)",
          "Employer Branding",
          "Treinamentos Estratégicos",
        ],
      },
      {
        id: "mulvi",
        company: "Mulvi",
        role: "Assistente III de Recrutamento e Seleção | Treinamento e Desenvolvimento",
        employmentType: "Tempo integral",
        period: "set. de 2021 - jan. de 2025",
        duration: "3 anos 5 meses",
        location: "Aracaju, Sergipe, Brasil · No local",
        achievements: [
          "Recrutamento e seleção de candidatos para vagas de diversas áreas da empresa, desde estagiários até o nível sênior;",
          "Confecção de Job Description;",
          "Estratégias de atração;",
          "Realização de entrevistas de mapeamento de competências e fit cultural;",
          "Planejamento e direcionamento de processos seletivos interno;",
          "Aplicação de questionário, avaliação DISC ou Dinâmica;",
          "Análise de perfil comportamental (Profiler);",
          "Planejamento e gerenciamento de projetos de capacitação e desenvolvimento de colaboradores;",
          "Avaliação de experiência do colaborador;",
          "Planejamento de Ações de engajamento e Endomarketing;",
          "Desenvolver estratégias e fazer o levantamento de necessidades de treinamento;",
          "Gerenciamento de projetos para o desenvolvimento de líderes;",
          "Integrante do Núcleo de Diversidade, Inclusão e Equidade, realizando ações para disseminar conteúdos e tornar um ambiente mais diverso e inclusivo.",
        ],
        skillsHighlight:
          "Recrutamento, Planejamento de projetos e mais 14 competências",
        focusAreas: [
          "R&S (Estagiários a Sênior)",
          "Profiler & DISC",
          "T&D e Liderança",
          "Endomarketing",
          "Núcleo de DEI",
        ],
      },
    ],
  },

  education: {
    eyebrow: "04 · Formação & Credenciais",
    title: "Formação Acadêmica & Qualificações",
    intro:
      "Formação contínua e detalhada integrando gestão estratégica de pessoas, psicologia das organizações, análise comportamental, coaching e diversidade e inclusão.",
    items: [
      {
        id: "mba-focus",
        institution: "Faculdade Focus",
        degree:
          "Master of Business Administration - MBA, Gestão de Pessoas e Recursos Humanos",
        category: "Pós-graduação · MBA",
        period: "jan. de 2025 – jan. de 2026",
        modules: [
          "Gestão de Pessoas",
          "Comportamento e cultura organizacional",
          "Gestão por competência",
          "Recrutamento e seleção de pessoas",
          "Treinamento e desenvolvimento de pessoas",
          "Avaliação do desempenho",
          "Psicologia das Organizações e desafios da Gestão contemporânea",
          "RH Fundamentos e processos",
          "Gestão de remuneração e benefícios em cargos e salários",
        ],
      },
      {
        id: "pos-unise",
        institution: "Faculdade UNISE",
        degree:
          "Pós-graduação Lato Sensu - Especialização, Acessibilidade, Diversidade e Inclusão",
        category: "Especialização · DEI",
        period: "set. de 2022 – mar. de 2023",
        modules: [
          "Diversidade, Equidade e Inclusão no mercado de trabalho",
          "Aspectos Legais para Diversidade e Inclusão",
          "Múltiplas formas de acessibilidade e inclusão",
          "Psicologia e diversidade",
          "Comunicação Organizacional Inclusiva",
          "Formação da equipe para o atendimento inclusivo",
          "Gestão de Pessoas com foco em Diversidade e Inclusão",
          "Condições ergonômicas e mobilidade",
        ],
      },
      {
        id: "graduacao-jardins",
        institution: "Faculdade Jardins",
        degree:
          "Tecnólogo, Human Resources Management/Personnel Administration, General",
        category: "Graduação · Tecnólogo",
        period: "2019 – 2021",
      },
      {
        id: "sensum-profiler",
        institution: "Instituto Sensum",
        degree: "Formação Analista Comportamental - Profiler, Coaching",
        category: "Formação Especializada",
        period: "2020 – 2020",
        grade: "Nível de formação: A",
      },
      {
        id: "ibc-coaching",
        institution: "Instituto Brasileiro de Coaching - IBC",
        degree: "Formação e Certificação em Coaching, Desenvolvimento humano",
        category: "Certificação em Coaching",
        period: "jan. de 2019 – mar. de 2019",
        grade: "Nível de formação: A",
      },
    ],
  },

  certifications: [
    {
      id: "rh-40-agil",
      title: "Formação Ágil — RH 4.0: Digital Agile & Transforming Business Partner",
      category: "RH Estratégico & Ágil",
    },
    {
      id: "oratoria-persuasiva",
      title: "Oratória Persuasiva / Orador Expert",
      category: "Comunicação Executiva",
    },
    {
      id: "rs-comportamental",
      title: "Recrutamento e Seleção Comportamental",
      category: "Atração de Talentos",
    },
    {
      id: "rs-alta-performance",
      title: "Recrutamento e Seleção para Alta Performance 2.0",
      category: "Atração de Talentos",
    },
    {
      id: "lgpd-20h",
      title: "Privacidade de Dados — LGPD (20h)",
      category: "Governança & Compliance",
    },
  ],

  keyCompetencies: [
    "Atração de Talentos Global",
    "Desenvolvimento de Liderança",
    "Comunicação Empresarial",
    "Gestão de Clima (GPTW)",
    "Employer Branding",
    "Análise Comportamental (Profiler/DISC)",
    "DEI",
  ],

  languages: [
    {
      id: "pt",
      name: "Português",
      level: "Nativo",
      proficiencySteps: 4,
    },
    {
      id: "en",
      name: "English - Conquer English",
      level: "Nível básico",
      proficiencySteps: 1,
    },
    {
      id: "es",
      name: "Espanhol",
      level: "Nível básico",
      proficiencySteps: 1,
    },
  ],

  recommendations: {
    eyebrow: "05 · Reconhecimento",
    title: "Recomendações Recebidas",
    intro:
      "Depoimentos reais de colegas, lideranças e profissionais que compartilharam projetos, processos e entregas ao lado de Natally.",
    sourceNote: "Recomendações recebidas no LinkedIn",
    items: [
      {
        id: "isadora-poerschke",
        author: "Isadora Poerschke",
        initials: "IP",
        role: "Assistente da empresa Banese Card",
        relationship:
          "Natally era sênior em relação a Isadora, mas não supervisionava Isadora diretamente · 1 ano e 4 meses no Programa Jovem Aprendiz",
        date: "6 de fevereiro de 2025",
        highlight:
          "Sempre focada em equilibrar as necessidades da empresa com o bem-estar da equipe.",
        featured: true,
        paragraphs: [
          "Tive a oportunidade de trabalhar com Natally por 1 ano e 4 meses na pasta de Gestão de Pessoas durante o Programa Jovem Aprendiz. Período no qual aprendi imensamente com ela!",
          "Natally tem uma postura admirável e uma visão incrível da área, sempre focada em equilibrar as necessidades da empresa com o bem-estar da equipe, ela sabe criar conexões e desenvolver atividades que envolvem pessoas.",
          "Embora ela não fosse minha líder direta, e sim uma colega de cargo superior, aprendi muito com suas atitudes e forma de conduzir os processos seletivos e o relacionamento com a equipe. Ela é uma referência quando se trata de recrutamento, sempre buscando o melhor para a empresa! Sua abordagem humana e profissionalismo fizeram toda a diferença no ambiente de trabalho e me influenciaram de uma forma que mudou minha perspectiva no âmbito corporativo.",
        ],
      },
      {
        id: "luiz-felipe",
        author: "Luiz Felipe",
        initials: "LF",
        role: "Social Media Analytics | Paid Traffic Manager | Web Developer",
        relationship: "Luiz trabalhou na mesma equipe que Natally",
        date: "30 de janeiro de 2025",
        highlight:
          "Sua proatividade e responsabilidade fazem dela uma peça-chave em qualquer equipe.",
        featured: true,
        paragraphs: [
          "Tive o privilégio de trabalhar com Natally, posso dizer com toda certeza que ela é uma profissional exemplar. Sempre focada, dedicada e comprometida com cada desafio, Natally veste a camisa da empresa como poucos.",
          "Sua proatividade e responsabilidade fazem dela uma peça-chave em qualquer equipe. Além do seu talento e competência técnica, ela tem uma postura profissional impecável e está sempre em busca dos melhores resultados. Trabalhar ao seu lado foi uma experiência enriquecedora, e tenho certeza de que ela agregará muito valor a qualquer lugar por onde passar.",
        ],
      },
      {
        id: "beatriz-tacahashi",
        author: "Beatriz Tacahashi",
        initials: "BT",
        role: "Marketing Digital & Comunicação | Videomaker Mobile Real Time | Jornalista (DRT) | Estratégia de Conteúdo | Social Media | Produção Audiovisual",
        relationship: "Beatriz trabalhou na mesma equipe que Natally",
        date: "7 de fevereiro de 2025",
        highlight:
          "Empática, compreensiva, muito proativa e sempre trazendo ótimas soluções.",
        paragraphs: [
          "Natally é uma profissional excelente de se trabalhar! Além de ser sempre profissional, é também empática e compreensiva, sempre trazendo ótimas soluções para as diversas situações. Fácil de lidar e muito proativa, com certeza foi uma pessoa que amei trabalhar junto!",
        ],
      },
      {
        id: "robison-oliveira",
        author: "Robison Silva de Oliveira",
        initials: "RO",
        role: "LATAM Sales Support Manager | Ohio University | GCP Cloud Engineer | GCP Security Engineer | GCP Workspace Administrator | Fortinet - FCA - FCF | Sales Specialist Datadog | IBM Instana Certified",
        relationship:
          "Robison era sênior em relação a Natally, mas não supervisionava Natally diretamente",
        date: "30 de janeiro de 2025",
        highlight:
          "Ótima comunicação, criativa, dinâmica e comprometida com o propósito.",
        paragraphs: [
          "Natally é uma excelente profissional, tem uma ótima comunicação, criativa e dinâmica. Comprometida com suas entregas e sempre busca entender o propósito para realizar com excelência seu trabalho.",
        ],
      },
      {
        id: "joao-neto",
        author: "João Neto",
        initials: "JN",
        role: "Especialista em FP&A | Planejamento Financeiro | Budget | Forecast | Business Partner | Power BI | SQL",
        relationship:
          "João trabalhou com Natally por 1 ano no BaneseCard, em equipes diferentes",
        date: "30 de janeiro de 2025",
        highlight:
          "Consegue unir técnica e sensibilidade para transformar carreiras e ajudar empresas a crescerem.",
        paragraphs: [
          "Trabalhei com a Natally por um ano no BaneseCard, e além de uma excelente profissional, ela se tornou uma grande amiga. Ela tem uma bagagem enorme em recrutamento e RH, conhece muito da área e sabe exatamente como conectar as pessoas certas às oportunidades certas.",
          "O que mais me impressiona nela é a forma como consegue unir técnica e sensibilidade. Ela não vê recrutamento só como um processo, mas como uma maneira de transformar carreiras e ajudar empresas a crescerem com as pessoas certas — sempre com muita ética e compromisso.",
        ],
      },
    ],
  },

  contactSection: {
    eyebrow: "06 · Contato",
    title: "Vamos construir conexões que transformam.",
    intro:
      "Aberta a conversas estratégicas sobre Gestão de Pessoas, DHO, cultura organizacional, projetos de RH, parcerias corporativas e networking executivo.",
    availabilityNote: "Aracaju, Sergipe, Brasil · Atuação regional Nordeste & LATAM",
    subjectSuggestions: [
      "Projeto de RH & DHO",
      "Networking Executivo",
      "Palestra ou Mentoria",
      "Cultura & GPTW",
    ],
  },
};
