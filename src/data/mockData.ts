import { Service, Project, Testimonial } from '../types';

export const servicesData: Service[] = [
  {
    id: 'pos-obra-residencial-comercial',
    title: 'Limpeza Pós-Obra Residencial e Comercial',
    shortDescription: 'Remoção técnica minuciosa de poeira fina, resíduos de cimento, rejunte, restos de tinta, cola, argamassa e marcas de silicone em obras novas ou reformadas.',
    longDescription: 'Uma obra só está realmente pronta após a nossa limpeza pós-obra especializada. Atuamos de forma minuciosa com produtos de alta assepsia e equipamentos industriais para remover resíduos pesados e impregnados sem agredir acabamentos de alto padrão, porcelanatos, vidros, inox ou esquadrias.',
    iconName: 'Wrench',
    benefits: [
      'Remoção completa de névoa de gesso, resíduos de cimento e argamassa',
      'Eliminação técnica de respingos de tinta acrílica/esmalte, cola e rejunte',
      'Limpeza detalhada de esquadrias, trilhos, vidros e espelhos',
      'Preservação garantida de superfícies delicadas e acabamentos de alto padrão'
    ]
  },
  {
    id: 'pos-obra-industrial-galpoes',
    title: 'Limpeza Pós-Obra Industrial e Galpões',
    shortDescription: 'Higienização pesada para galpões, indústrias, depósitos e estruturas comerciais de grande porte pré e pós-construção.',
    longDescription: 'Estruturas industriais e galpões exigem maquinário de alta potência e equipes capacitadas para grandes extensões. Executamos raspagem técnica, lavagem sob alta pressão, descontaminação de pisos epóxi ou cimento queimado e higienização de estruturas elevadas com foco em segurança e prazos rígidos.',
    iconName: 'Building2',
    benefits: [
      'Lavadoras de alta pressão e varredeiras industriais de alta performance',
      'Limpeza técnica de estruturas metálicas e coberturas elevadas',
      'Tratamento e desincrustação de pisos industriais e epóxi',
      'Equipes treinadas com EPIs e total cumprimento de normas de segurança'
    ]
  },
  {
    id: 'pos-reforma',
    title: 'Limpeza Pós-Reforma e Adequações',
    shortDescription: 'Remoção rápida e profunda de pó fino acumulado em reformas parciais, substituição de pisos, pintura ou móveis planejados.',
    longDescription: 'Indicada para espaços que passaram por reformas residenciais ou comerciais. Eliminamos todo o pó ultrafino acumulado em frestas, luminárias, aparelhos de ar-condicionado e rodapés, deixando o ambiente limpo, higienizado e pronto para ocupação imediata.',
    iconName: 'Wrench',
    benefits: [
      'Aspiração técnica de poeira ultrafina com filtros de alta eficiência',
      'Higienização interna e externa de marcenarias e móveis novos',
      'Assepsia completa de luminárias, interruptores e acabamentos',
      'Execução rápida para liberação imediata do seu espaço'
    ]
  },
  {
    id: 'comercial-corporativo',
    title: 'Limpeza Corporativa, Escritórios e Clínicas',
    shortDescription: 'Atendimento especializado para escritórios, clínicas médicas, consultórios, escolas, lojas e salões comerciais.',
    longDescription: 'Nossa equipe atua com máximo profissionalismo e eficiência para manter seu negócio impecável. Realizamos a desinfecção profunda de estações de trabalho, recepções, sanitários, clínicas e salas de reunião em horários flexíveis (incluindo período noturno) para não interromper a operação da sua empresa.',
    iconName: 'Building2',
    benefits: [
      'Cronogramas flexíveis (noturno, madrugadas ou finais de semana)',
      'Equipe uniformizada, registrada, treinada e altamente discreta',
      'Uso de desinfetantes de alto padrão ecologicamente corretos',
      'Imagem corporativa fortalecida e ambiente 100% higienizado'
    ]
  },
  {
    id: 'condominios-grande-porte',
    title: 'Limpeza de Condomínios e Lojas de Grande Porte',
    shortDescription: 'Limpeza técnica para áreas comuns de condomínios residenciais e comerciais, shoppings e salões comerciais.',
    longDescription: 'Atendemos síndicos, administradoras e gestores de instalações com serviços de alto padrão. Realizamos lavagem técnica de halls, garagens, áreas de lazer, fachadas envidraçadas e áreas de circulação intensa, garantindo conservação contínua e valorização do patrimônio.',
    iconName: 'Building2',
    benefits: [
      'Revitalização de pisos de garagem, pedras e áreas comuns',
      'Limpeza técnica de vidros, esquadrias e fachadas',
      'Supervisão direta e cronograma operacional sob medida',
      'Garantia de segurança e pontualidade na execução'
    ]
  },
  {
    id: 'pre-pos-mudanca',
    title: 'Limpeza Pré e Pós-Mudança Profissional',
    shortDescription: 'Assepsia profunda e preparação completa de imóveis residenciais ou comerciais desocupados antes ou após a mudança.',
    longDescription: 'Cuidamos de toda a higienização do novo imóvel antes da chegada da mobília ou realizamos a limpeza profunda do imóvel desocupado para devolução de chaves à imobiliária, garantindo uma transição tranquila e livre de preocupações.',
    iconName: 'Truck',
    benefits: [
      'Higienização minuciosa de armários por dentro e por fora',
      'Desinfecção total de cozinhas, banheiros e áreas de serviço',
      'Remoção de marcas de fita, adesivos e resíduos de embalagens',
      'Imóvel pronto para morar ou para vistoria de entrega de chaves'
    ]
  },
  {
    id: 'eventos',
    title: 'Suporte 360º de Limpeza para Eventos',
    shortDescription: 'Atuação completa: preparação pré-evento, manutenção contínua durante e limpeza pesada pós-término.',
    longDescription: 'Para feiras, convenções, feiras corporativas, casamentos e eventos de grande porte. Garantimos banheiros impecáveis, reposição constante de insumos e equipe dedicada durante todo o evento, além de devolução rápida do espaço limpo.',
    iconName: 'Calendar',
    benefits: [
      'Equipes uniformizadas e orientadas por supervisores de área',
      'Manutenção discreta e higienização contínua de sanitários',
      'Atendimento 24/7 com suporte imediato para demandas do evento',
      'Desmontagem e descarte ecologicamente responsável'
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'Residência de Alto Padrão',
    category: 'pos-obra',
    categoryLabel: 'Pós-Obra Residencial',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    area: '450m²',
    duration: '2 dias',
    description: 'Entrega técnica minuciosa de residência recém-construída. Remoção de névoa de gesso, respingos de tinta acrílica em rodapés, marcas de rejunte e polimento detalhado de porcelanatos e esquadrias de alumínio.',
    highlights: ['Polimento de vidros e esquadrias', 'Limpeza técnica de sancas e luminárias', 'Descontaminação de porcelanatos e mármores']
  },
  {
    id: 'p2',
    title: 'Galpão Industrial & Centro Logístico',
    category: 'pos-obra',
    categoryLabel: 'Pós-Obra Industrial',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    area: '2.500m²',
    duration: '3 dias',
    description: 'Limpeza pós-obra de galpão industrial com lavadoras de alta pressão e varredeiras automáticas. Desincrustação de pisos epóxi e higienização de estruturas elevadas.',
    highlights: ['Maquinário de alta potência', 'Limpeza em altura com segurança', 'Remoção de resíduos pesados de cimento']
  },
  {
    id: 'p5',
    title: 'Clínica Médica e Laje Corporativa',
    category: 'comercial',
    categoryLabel: 'Limpeza Corporativa',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    area: '380m²',
    duration: 'Período Noturno',
    description: 'Limpeza e desinfecção de consultórios médicos, recepção e escritórios executivos. Aplicação de protocolos de alta assepsia em superfícies de contato e banheiros sociais.',
    highlights: ['Assepsia hospitalar certificada', 'Polimento de vidros e divisórias', 'Higienização de estações de trabalho']
  },
  {
    id: 'p6',
    title: 'Showroom e Salão Comercial',
    category: 'eventos',
    categoryLabel: 'Eventos & Lojas',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
    area: '1.200m²',
    duration: '24 horas',
    description: 'Suporte de assepsia pré-exposição de loja comercial e manutenção discreta durante convenções empresariais. Entrega de ambiente com brilho impecável e aroma agradável.',
    highlights: ['Aromatização profissional de ambientes', 'Limpeza constante de superfícies de toque', 'Brilho espelhado em vitrines e divisórias']
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Ricardo Mendes',
    role: 'Engenheiro Civil Sênior',
    company: 'Construtora Fortes',
    text: 'Contratamos a L de Limpeza para a entrega técnica de um empreendimento residencial de 12 andares. A precisão na remoção de poeira ultrafina, restos de tinta e cimento em vidros e porcelanatos foi impecável. Reduziu nosso tempo de vistoria final a zero.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Carla Vasconcelos',
    role: 'Gerente de Operações',
    company: 'Nexus Corporate',
    text: 'A parceria com a L de Limpeza na limpeza e conservação de nossas lajes corporativas e escritórios é excelente. Equipe treinada, extremamente pontual e atenciosa com cada detalhe do nosso ambiente de trabalho.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Marcos Silveira',
    role: 'Diretor de Produção e Eventos',
    company: 'Prime Arena Eventos',
    text: 'Realizamos um grande evento empresarial para milhares de pessoas e precisávamos de um suporte de limpeza rápido e profissional. A equipe da L de Limpeza foi exemplar, uniformizada e proativa durante todo o período.',
    rating: 5
  }
];
