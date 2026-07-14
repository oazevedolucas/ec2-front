// Conteúdo institucional — extraído e reorganizado do material da EC2 Soluções.

export const CONTACT = {
  whatsappNumber: '5518997455718',
  whatsappDisplay: '(18) 99745-5718',
  email: 'ec2.solucoes@gmail.com',
  region: 'Atendimento região SP',
}

export const waLink = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`

export const mailLink = () =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}`

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Sistemas', href: '#sistemas' },
  { label: 'Contato', href: '#contato' },
]

export const HERO_CHECKS = [
  'Integração entre Secretarias',
  'Adequação total à LRF e E-Social',
  'Segurança de Dados de Nível Bancário',
]

export const DIFERENCIAIS = [
  {
    index: '01',
    title: 'Suporte Altamente Especializado',
    text: 'Atendimento rápido, humanizado e focado nas especificidades do setor público. Não deixe sua gestão parada esperando soluções.',
  },
  {
    index: '02',
    title: 'Parceria e Confiança',
    text: 'Acompanhamos sua prefeitura ou autarquia de ponta a ponta: do planejamento e migração à capacitação de todos os servidores locais.',
  },
  {
    index: '03',
    title: 'Inovação e Tecnologia',
    text: 'Sistemas modernos em conformidade com as legislações federais e municipais mais recentes, garantindo segurança jurídica e eficácia fiscal.',
  },
]

export const STATS = [
  { value: 100, suffix: '%', label: 'Em conformidade com a legislação fiscal federal' },
  { value: 24, suffix: '/7', label: 'Segurança e disponibilidade em servidores na nuvem' },
  { text: 'Dedicado', label: 'Suporte técnico local e consultivo' },
]

// Módulos Fiorilli Software — códigos, nomes e descrições.
export const SISTEMAS = [
  {
    code: 'SCPI',
    name: 'Contabilidade Pública Integrada',
    area: 'Finanças',
    desc: 'Orçamento, contabilidade e balanços em um instrumento prático de gestão da Administração Pública Municipal. De 3 usuários em 1997 a mais de 2.137 em 2018 — o maior atestado do seu custo/benefício.',
    href: 'https://fiorilli.com.br/?service=scpi-sistema-de-contabilidade-publica-integrado',
  },
  {
    code: 'SIP',
    name: 'Sistema Integrado de Pessoal',
    area: 'RH & Folha',
    desc: 'Gerenciamento completo da Folha de Pagamentos e do RH. Multi-empresa, multitarefa e multiusuário, com permissões por tela e acesso criptografado. Relatórios totalmente personalizáveis.',
    href: 'https://fiorilli.com.br/?service=sip-sistema-integrado-de-pessoal',
  },
  {
    code: 'SIA',
    name: 'Sistema Integrado de Arrecadação',
    area: 'Tributos',
    desc: 'Controle detalhado e seguro de toda a arrecadação de receitas municipais. Adaptável às regras de qualquer Código Tributário Municipal para calcular e controlar tributos e preços públicos.',
    href: 'https://fiorilli.com.br/?service=sia-sistema-integrado-de-arrecadacao',
  },
  {
    code: 'SIS',
    name: 'Sistema Integrado de Saúde',
    area: 'Saúde',
    desc: 'Controle do atendimento ambulatorial de unidades e postos de saúde. Atende às normas do SUS (NOB-96) com múltiplas UPS interligadas e integração ao CADSUS / DATASUS.',
    href: 'https://fiorilli.com.br/?service=sis-sistema-integrado-de-saude',
  },
  {
    code: 'SAS',
    name: 'Sistema de Assistência Social',
    area: 'Social',
    desc: 'Gerencia e simplifica os serviços da Assistência Social: projetos e programas sociais, benefícios, visitas domiciliares, atendimentos, encaminhamentos, contratos e subvenções.',
    href: 'https://fiorilli.com.br/?service=sas-sistema-de-assistencia-social',
  },
  {
    code: 'SSE',
    name: 'Sistema de Secretaria',
    area: 'Protocolo',
    desc: 'Controla protocolos, trâmites e documentação da instituição, com pareceres, editor próprio para decretos e ofícios, agenda de compromissos e consulta rápida de processos.',
    href: 'https://fiorilli.com.br/?service=sse-sisterma-de-secretaria',
  },
  {
    code: 'SIE',
    name: 'Sistema Integrado de Ensino',
    area: 'Educação',
    desc: 'Gerencia de forma unificada as instituições de ensino do município: notas, faltas de alunos e professores, atribuição de aulas e formulação de horários em banco de dados único.',
    href: 'https://fiorilli.com.br/?service=sie-sistema-integrado-de-ensino',
  },
  {
    code: 'SBB',
    name: 'Sistema de Biblioteca',
    area: 'Cultura',
    desc: 'Rapidez, organização e controle do cadastro de todo o acervo bibliográfico, com gestão de empréstimos e controles inerentes à Biblioteca Pública ou Escolar.',
    href: 'https://fiorilli.com.br/?service=sbb-sistema-de-biblioteca',
  },
  {
    code: 'SOP',
    name: 'Sistema de Ouvidoria',
    area: 'Cidadão',
    desc: 'Cadastra e acompanha trâmites e providências dos atendimentos ao cidadão — presencial, internet, correio, caixas coletoras ou telefone — como ferramenta auxiliar da Ouvidoria.',
    href: 'https://fiorilli.com.br/?service=sop-sistema-de-ouvidoria',
  },
  {
    code: 'SCIM',
    name: 'Controle Interno Municipal',
    area: 'Controladoria',
    desc: 'Auxilia a fiscalização e orientação da Controladoria Municipal e, junto ao controle externo dos Tribunais de Contas, apoia a Câmara no cumprimento da LRF (LC nº 101/00).',
    href: 'https://fiorilli.com.br/?service=scim-sistema-de-controle-interno-municipal-2',
  },
]
