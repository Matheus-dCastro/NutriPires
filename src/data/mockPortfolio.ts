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
    headline: 'Nutrição baseada em *evidências*, acolhimento e *ciência* aplicada à vida real.',
    shortBio:
      'Estudante de Nutrição dedicada à pesquisa clínica, educação alimentar e projetos de extensão universitária. Transformo evidência científica em informação acessível e gentil.',
    aboutText:
      'Acredito que nutrir vai muito além de contar calorias: envolve cultura, rotina, autonomia e ciência atualizada. Durante a graduação, venho construindo uma trajetória multidisciplinar entre iniciação científica, monitoria em avaliação nutricional e vivências em estágios supervisionados.\n\nEste portfólio reúne meus projetos acadêmicos, materiais educativos desenvolvidos na universidade e experiências práticas — tudo atualizado dinamicamente conforme minha jornada até a formatura evolui.',
    university: 'Bacharelado em Nutrição — Universidade Federal',
    city: 'Belo Horizonte, MG',
    availabilityLabel: 'Aberta a estágios, iniciação científica e projetos educativos',
    currentSemester: 7,
    totalSemesters: 8,
    graduationForecast: 'Dez/2026',
    avatarUrl: '',
    cvUrl: '',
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
      showArticles: true,
      showGallery: true,
      showTestimonials: true,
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
  articles: [
    {
      id: 'art-1',
      title: 'Como ler a nova rotulagem nutricional frontal sem cair em mitos',
      category: 'Rotulagem & Consumo',
      readTime: '3 min',
      publishedLabel: 'Out 2025',
      summary:
        'Entenda o que significam as lupas da ANVISA para açúcares adicionados, gordura saturada e sódio — e por que a lista de ingredientes continua sendo sua maior aliada.',
      content:
        'A nova rotulagem frontal (a lupa preta na frente das embalagens) foi um avanço importante para decisões mais conscientes no supermercado. Porém, um alimento sem lupa não é automaticamente nutritivo, assim como um alimento com lupa não precisa ser demonizado.\n\nO segredo está em olhar o conjunto: a lista de ingredientes vem sempre em ordem decrescente de quantidade. Quanto mais reconhecíveis forem os ingredientes (como farinha integral, cacau, aveia, azeite) e menor a presença de aditivos cosméticos, mais próximo de um alimento minimamente processado ele está.\n\nNa prática, usar o Guia Alimentar para a População Brasileira como bússola simplifica escolhas sem gerar ansiedade.',
      referencesText:
        'ANVISA — RDC nº 429/2020 e IN nº 75/2020; Ministério da Saúde — Guia Alimentar para a População Brasileira.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'art-2',
      title: 'Fibras solúveis e microbiota: o que a ciência realmente mostra',
      category: 'Nutrição Clínica',
      readTime: '4 min',
      publishedLabel: 'Nov 2025',
      summary:
        'Por que a variedade de alimentos vegetais ao longo da semana importa tanto quanto a quantidade total de fibras no prato.',
      content:
        'Bactérias benéficas intestinais fermentam diferentes tipos de fibras prebióticas, produzindo ácidos graxos de cadeia curta (como o butirato), essenciais para a integridade da barreira intestinal e modulação inflamatória.\n\nMais do que suplementar isoladamente, estudos observacionais e clínicos apontam que diversificar fontes naturais — leguminosas (feijão, lentilha, grão-de-bico), frutas com casca, aveia, sementes e hortaliças variadas — promove maior riqueza microbiana.\n\nPequenas trocas consistentes no dia a dia costumam gerar resultados muito mais sustentáveis do que protocolos restritivos.',
      referencesText:
        'Makki K. et al., Cell Host & Microbe (2018); Diretrizes de Nutrição e Microbiota Intestinal.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'art-3',
      title: 'Por que dietas restritivas aumentam o episódio de comer emocional',
      category: 'Comportamento Alimentar',
      readTime: '3 min',
      publishedLabel: 'Dez 2025',
      summary:
        'A relação entre privação calórica severa, culpa alimentar e a importância de construir autonomia com acolhimento.',
      content:
        'Quando a alimentação é guiada exclusivamente por proibições rígidas, o cérebro interpreta a restrição como escassez, aumentando o foco atencional em alimentos altamente palatáveis.\n\nAo trabalhar sinais internos de fome e saciedade junto à organização prática das refeições, o indivíduo recupera a confiança nas próprias escolhas e reduz o ciclo restrição–exagero–culpa.',
      referencesText:
        'Alvarenga M. et al., Nutrição Comportamental (2ª ed.); Tribole E. & Resch E., Intuitive Eating.',
      sortOrder: 3,
      isPublished: true,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Oficina "Descomplicando Rótulos"',
      caption: 'Dinâmica prática com embalagens reais realizada com estudantes do ensino médio na rede pública.',
      eventLabel: 'Extensão Universitária • 2025',
      imageUrl: '',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'gal-2',
      title: 'Apresentação Oral na Mostra de Iniciação Científica',
      caption: 'Exposição dos resultados preliminares sobre consumo alimentar em universitários.',
      eventLabel: 'Congresso Acadêmico • 2025',
      imageUrl: '',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'gal-3',
      title: 'Aula Prática de Antropometria (Monitoria)',
      caption: 'Apoio aos alunos do 4º período em avaliação de dobras cutâneas e bioimpedância.',
      eventLabel: 'Monitoria • 2024',
      imageUrl: '',
      sortOrder: 3,
      isPublished: true,
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      authorName: 'Profa. Dra. Helena Vasconcelos',
      authorRole: 'Orientadora de Iniciação Científica',
      institution: 'Departamento de Nutrição — Universidade Federal',
      quote:
        'Bruna une rigor metodológico raro na graduação com uma sensibilidade admirável para comunicar ciência. Sua dedicação na coleta e análise de dados elevou a qualidade do nosso grupo de pesquisa.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'test-2',
      authorName: 'Nut. Camila Ribeiro (CRN-9)',
      authorRole: 'Nutricionista RT • Supervisora de Estágio',
      institution: 'Restaurante Universitário (UAN)',
      quote:
        'Durante o estágio supervisionado, demonstrou proatividade, organização impecável nas fichas técnicas e liderou uma campanha educativa que reduziu concretamente o desperdício no refeitório.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'test-3',
      authorName: 'Coord. Marcos Vinícius',
      authorRole: 'Coordenação Pedagógica',
      institution: 'Escola Estadual Horizonte',
      quote:
        'A oficina sobre rotulagem nutricional encantou os alunos do ensino médio. A cartilha entregue pela Bruna segue sendo utilizada pelos professores de biologia até hoje.',
      sortOrder: 3,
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
