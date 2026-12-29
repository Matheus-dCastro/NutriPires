import type {
  ContactInquiry,
  PatientRecord,
  PortfolioData,
} from '../types/portfolio';

export const MOCK_PORTFOLIO: PortfolioData = {
  profile: {
    id: 1,
    brandName: 'NutriPires',
    fullName: 'Bruna Pires',
    academicBadge: 'Graduanda em Nutrição • 7º Semestre',
    headline: 'Nutrição baseada em evidências, acolhimento e ciência aplicada à vida real.',
    shortBio:
      'Estudante de Nutrição dedicada à pesquisa clínica, educação alimentar e projetos de extensão universitária. Transformo evidência científica em informação acessível e gentil.',
    aboutText:
      'Acredito que nutrir vai muito além de contar calorias: envolve cultura, rotina, autonomia e ciência atualizada. Durante a graduação, venho construindo uma trajetória multidisciplinar entre iniciação científica, monitoria em avaliação nutricional e vivências em estágios supervisionados.\n\nEste portfólio reúne meus projetos acadêmicos, materiais educativos desenvolvidos na universidade e experiências práticas — tudo atualizado dinamicamente conforme minha jornada até a formatura evolui.',
    university: 'Bacharelado em Nutrição — Universidade Federal',
    city: 'Belo Horizonte, MG',
    availabilityLabel: 'Aberta a estágios, iniciação científica e projetos educativos',
    avatarUrl: '',
    contactEmail: 'contato.nutripires@gmail.com',
    whatsappUrl: 'https://wa.me/5500000000000',
    instagramUrl: 'https://instagram.com/nutripires',
    linkedinUrl: 'https://linkedin.com/in/nutripires',
    lattesUrl: 'http://lattes.cnpq.br/',
    ethicalNotice:
      'Nota ética: Como graduanda em Nutrição, este portfólio apresenta exclusivamente produções acadêmicas, projetos de extensão, estágios supervisionados e conteúdos educativos. Atendimentos clínicos individuais só podem ser realizados por profissionais registrados no CRN.',
    sectionsConfig: {
      showAbout: true,
      showServices: true,
      showAcademic: true,
      showProjects: true,
      showContact: true,
    },
  },
  services: [
    {
      id: 'srv-1',
      title: 'Oficinas & Palestras de Educação Alimentar',
      description:
        'Ações educativas para escolas, empresas, academias e eventos comunitários com linguagem leve, prática e baseada em evidências.',
      deliverable: 'Presencial ou Online',
      ctaLabel: 'Solicitar proposta',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'srv-2',
      title: 'Materiais Educativos, Cartilhas & E-books',
      description:
        'Elaboração de guias visuais, lâminas informativas, cardápios ilustrativos e conteúdos didáticos para clínicas, marcas e projetos sociais.',
      deliverable: 'PDF / Material Visual',
      ctaLabel: 'Orçar material',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'srv-3',
      title: 'Conteúdo Científico para Marcas & Redes Sociais',
      description:
        'Redação técnica, curadoria de artigos científicos e roteiros educativos com responsabilidade nutricional e sem terrorismo alimentar.',
      deliverable: 'Redação & Curadoria',
      ctaLabel: 'Conversar sobre parceria',
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'srv-4',
      title: 'Apoio em Estágios, UAN & Projetos de Pesquisa',
      description:
        'Colaboração supervisionada em unidades de alimentação, levantamento de dados, fichas técnicas, boas práticas e iniciação científica.',
      deliverable: 'Estágio / Colaboração',
      ctaLabel: 'Enviar oportunidade',
      sortOrder: 4,
      isPublished: true,
    },
  ],
  interestAreas: [
    {
      id: 'area-1',
      title: 'Nutrição Clínica & Dietoterapia',
      description:
        'Aprofundamento em avaliação nutricional, condutas baseadas em diretrizes e cuidado centrado no paciente.',
      icon: 'heart',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'area-2',
      title: 'Comportamento Alimentar',
      description:
        'Abordagem gentil e sem terrorismo nutricional, respeitando sinais internos de fome, saciedade e contexto social.',
      icon: 'leaf',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'area-3',
      title: 'Educação Alimentar e Nutricional',
      description:
        'Criação de oficinas, cartilhas e materiais visuais que tornam a ciência da nutrição clara para escolas e comunidades.',
      icon: 'users',
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'area-4',
      title: 'Pesquisa & Evidência Científica',
      description:
        'Leitura crítica de ensaios clínicos, revisão de literatura e atuação em grupo de iniciação científica.',
      icon: 'microscope',
      sortOrder: 4,
      isPublished: true,
    },
  ],
  academicItems: [
    {
      id: 'acad-1',
      kind: 'graduacao',
      title: 'Bacharelado em Nutrição',
      institution: 'Universidade Federal — Faculdade de Saúde',
      period: '2023 – Previsão 2026',
      description:
        'Formação integral com foco em nutrição clínica, saúde coletiva, tecnologia de alimentos e gestão de unidades de alimentação.',
      highlights: ['Coeficiente de rendimento 9,3', '7º período em andamento'],
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'acad-2',
      kind: 'iniciacao',
      title: 'Iniciação Científica — Consumo de Ultraprocessados em Universitários',
      institution: 'Núcleo de Estudos em Epidemiologia Nutricional',
      period: '2025 – Atual',
      description:
        'Coleta de recordatórios alimentares de 24h, tabulação estatística e elaboração de resumo expandido para congresso nacional.',
      highlights: ['Bolsa PIBIC', 'Análise de dados alimentares', 'Coautoria de artigo em preparo'],
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'acad-3',
      kind: 'monitoria',
      title: 'Monitora de Avaliação Nutricional',
      institution: 'Departamento de Nutrição',
      period: '2024 – 2025',
      description:
        'Apoio a turmas do 4º período em aulas práticas de antropometria, dobras cutâneas, bioimpedância e interpretação de curvas de crescimento.',
      highlights: ['Aulas práticas supervisionadas', 'Criação de guia ilustrado de antropometria'],
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'acad-4',
      kind: 'curso',
      title: 'Interpretação de Exames Laboratoriais na Prática Nutricional',
      institution: 'Curso de Extensão — 40h',
      period: '2025',
      description:
        'Correlação entre marcadores bioquímicos, deficiências nutricionais e raciocínio clínico interdisciplinar.',
      highlights: ['Certificado 40h', 'Estudos de caso'],
      sortOrder: 4,
      isPublished: true,
    },
  ],
  projects: [
    {
      id: 'proj-1',
      category: 'extensao',
      title: 'Oficina "Descomplicando Rótulos" na Rede Pública',
      subtitle: 'Educação Alimentar e Nutricional para adolescentes',
      institution: 'Projeto de Extensão Universitária',
      period: '2025',
      summary:
        'Série de oficinas interativas sobre a nova rotulagem nutricional frontal (lupa da ANVISA) aplicada a 120 estudantes do ensino médio.',
      details:
        'Desenvolvemos dinâmicas práticas com embalagens reais para ensinar a leitura da lista de ingredientes, identificação de açúcares adicionados e comparação crítica entre alimentos in natura, minimamente processados e ultraprocessados.\n\nO projeto resultou em uma cartilha digital gratuita adotada por professores de biologia da escola parceira.',
      tags: ['Rotulagem ANVISA', 'Educação Alimentar', 'Extensão'],
      coverUrl: '',
      externalUrl: '',
      featured: true,
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'proj-2',
      category: 'estagio',
      title: 'Estágio Supervisionado em Alimentação Coletiva (UAN)',
      subtitle: 'Controle higiênico-sanitário e redução de desperdício',
      institution: 'Restaurante Universitário',
      period: '2025',
      summary:
        'Acompanhamento de fichas técnicas, controle de temperatura, Boas Práticas de Fabricação e campanha educativa contra resto-ingestão.',
      details:
        'Atuação supervisionada por nutricionista RT no monitoramento de recebimento de hortifrúti, atualização de fichas técnicas de preparo e aplicação de checklist de Boas Práticas.\n\nImplementamos um painel visual semanal de resto-ingestão que ajudou a reduzir o desperdício no refeitório em 14% ao longo do mês.',
      tags: ['UAN', 'Boas Práticas', 'Sustentabilidade'],
      coverUrl: '',
      externalUrl: '',
      featured: true,
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'proj-3',
      category: 'pesquisa',
      title: 'Revisão Narrativa: Fibras Alimentares e Microbiota Intestinal',
      subtitle: 'Trabalho apresentado em Jornada Acadêmica de Nutrição',
      institution: 'Simpósio de Iniciação Científica',
      period: '2024',
      summary:
        'Síntese de evidências recentes sobre o papel de prebióticos naturais na modulação da microbiota e saúde metabólica.',
      details:
        'Levantamento bibliográfico nas bases PubMed e SciELO (2019–2024) avaliando intervenções dietéticas ricas em fibras solúveis e alimentos fermentados.\n\nTrabalho selecionado para apresentação oral na Mostra Acadêmica de Saúde.',
      tags: ['Microbiota', 'Revisão Bibliográfica', 'Nutrição Clínica'],
      coverUrl: '',
      externalUrl: '',
      featured: false,
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'proj-4',
      category: 'material',
      title: 'Guia Visual de Porções e Montagem de Prato Equilibrado',
      subtitle: 'Material educativo para ações comunitárias',
      institution: 'Liga Acadêmica de Nutrição e Saúde Coletiva',
      period: '2025',
      summary:
        'Infográfico acessível baseado no Guia Alimentar para a População Brasileira, pensado para impressão e distribuição em UBS.',
      details:
        'Material desenvolvido com linguagem inclusiva e exemplos de alimentos regionais de baixo custo, priorizando combinações práticas do dia a dia brasileiro (arroz, feijão, legumes da estação e fontes proteicas acessíveis).',
      tags: ['Guia Alimentar', 'Saúde Coletiva', 'Infográfico'],
      coverUrl: '',
      externalUrl: '',
      featured: false,
      sortOrder: 4,
      isPublished: true,
    },
  ],
};

// Dados fictícios de demonstração para o módulo de Pacientes (mantidos APENAS em memória no Modo Demo)
export const MOCK_PATIENTS: PatientRecord[] = [
  {
    id: 'pat-demo-1',
    fullName: 'Mariana Souza (Exemplo)',
    age: 28,
    phone: '(31) 99999-0001',
    email: 'mariana.exemplo@email.com',
    goal: 'Reeducação alimentar e organização da rotina de refeições',
    weightKg: 68.5,
    heightCm: 165,
    status: 'ativo',
    notes:
      'Acompanhamento de estágio supervisionado. Relata dificuldade no café da manhã e baixa ingestão hídrica (~1,2L/dia).',
    nextFollowUp: '2027-01-15',
    updatedAt: '2026-12-28T14:00:00Z',
  },
  {
    id: 'pat-demo-2',
    fullName: 'Lucas Andrade (Exemplo)',
    age: 34,
    phone: '(31) 99999-0002',
    email: 'lucas.exemplo@email.com',
    goal: 'Melhora de performance em corrida e ganho de massa magra',
    weightKg: 76.0,
    heightCm: 178,
    status: 'acompanhamento',
    notes:
      'Boa adesão ao aporte proteico pós-treino. Avaliar ajuste de carboidratos antes dos treinos longos de sábado.',
    nextFollowUp: '2027-01-20',
    updatedAt: '2026-12-27T10:30:00Z',
  },
];

export const MOCK_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-demo-1',
    senderName: 'Coordenação Escola Horizonte (Exemplo)',
    senderContact: 'coordenacao@escolahorizonte.edu.br',
    subject: 'Oficinas & Palestras de Educação Alimentar',
    message:
      'Olá Bruna! Gostamos muito do seu projeto sobre rotulagem da ANVISA e gostaríamos de conversar sobre uma oficina para turmas do 9º ano.',
    isRead: false,
    createdAt: '2026-12-28T16:20:00Z',
  },
];
