import { Service, Project, Testimonial } from '../types';

export const servicesData: Service[] = [
  {
    id: 'comercial',
    title: 'Limpeza Comercial de Alto Padrão',
    shortDescription: 'Focada em escritórios, clínicas, consultórios e lojas que exigem um ambiente impecável, assepsia completa e imagem profissional.',
    longDescription: 'Nossa equipe de Limpeza Comercial atua de forma discreta e eficiente para manter seu negócio impecável. Realizamos a assepsia completa de superfícies de toque, recepções, banheiros, salas de reunião e copas, criando um ambiente saudável e acolhedor para seus clientes e colaboradores.',
    iconName: 'Building2',
    benefits: [
      'Profissionais discretos, uniformizados e treinados',
      'Cronograma sob medida (fora do horário de expediente)',
      'Uso de desinfetantes de nível hospitalar ecologicamente corretos',
      'Aromatização sutil e assepsia profunda e contínua'
    ]
  },
  {
    id: 'mudanca',
    title: 'Limpeza Pré e Pós-Mudança',
    shortDescription: 'Organização, assepsia profunda e preparação completa para a transição de imóveis residenciais ou corporativos.',
    longDescription: 'Mudar de endereço exige energia e tempo. Cuidamos de toda a higienização do novo espaço antes da chegada dos móveis (pré-mudança) ou limpamos o imóvel desocupado para entrega de chaves (pós-mudança), garantindo uma experiência de transição sem dores de cabeça.',
    iconName: 'Truck',
    benefits: [
      'Higienização profunda de armários por dentro e por fora',
      'Desinfecção total de áreas úmidas (banheiros e cozinhas)',
      'Remoção de marcas de fita e resíduos de embalagem',
      'Prontidão para ocupação imediata pós-serviço'
    ]
  },
  {
    id: 'pos-obra',
    title: 'Limpeza Pós-Obra Especializada',
    shortDescription: 'Remoção técnica minuciosa de resíduos de gesso, rejunte, cimento, poeira fina e respingos de tinta.',
    longDescription: 'Uma obra só está realmente pronta após a nossa limpeza pós-obra. Atuamos de forma técnica e detalhista com produtos químicos específicos que removem resíduos pesados de construção sem agredir acabamentos nobres, porcelanatos, vidros ou metais.',
    iconName: 'Wrench',
    benefits: [
      'Aplicação de removedores de cimento e gesso ecologicamente corretos',
      'Limpeza de esquadrias, trilhos e vidros internos/externos',
      'Polimento de metais sanitários e superfícies de porcelanato',
      'Equipe com EPIs completos e foco em acabamentos finos'
    ]
  },
  {
    id: 'eventos',
    title: 'Suporte 360º para Eventos',
    shortDescription: 'Atuação completa: higienização pré-montagem, manutenção permanente durante e limpeza total pós-término.',
    longDescription: 'Para feiras, shows, casamentos, exposições e corporativos. Garantimos que a infraestrutura esteja sempre limpa, com reposição constante de insumos e banheiros impecáveis, além de uma força de choque para devolução rápida do espaço limpo.',
    iconName: 'Calendar',
    benefits: [
      'Equipe uniformizada e de postura discreta/profissional',
      'Supervisores de área em comunicação constante',
      'Reposição contínua de descartáveis de alta qualidade',
      'Desmontagem e descarte ecologicamente responsável'
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 'p1',
    title: 'Residencial de Alto Padrão',
    category: 'pos-obra',
    categoryLabel: 'Pós-Construção',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    area: '450m²',
    duration: '2 dias',
    description: 'Entrega técnica minuciosa de uma residência contemporânea. Remoção de névoa de gesso, respingos de tinta acrílica em rodapés e polimento detalhado de porcelanatos e esquadrias de alumínio preto fosco.',
    highlights: ['Polimento de vidros duplos', 'Higienização de sancas com LED', 'Limpeza técnica de mármores importados']
  },
  {
    id: 'p5',
    title: 'Clínica Médica e Escritório de Alto Padrão',
    category: 'comercial',
    categoryLabel: 'Limpeza Comercial',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    area: '380m²',
    duration: 'Período Noturno',
    description: 'Higienização e desinfecção completa de consultórios médicos, recepção e escritórios executivos. Aplicação de protocolos rígidos de assepsia de superfícies de contato e banheiros sociais.',
    highlights: ['Desinfecção hospitalar com laudo', 'Polimento de mármore e vidros internos', 'Higienização profunda de estofados e cadeiras']
  },
  {
    id: 'p6',
    title: 'Showroom e Convenção Regional',
    category: 'eventos',
    categoryLabel: 'Eventos',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
    area: '1.200m²',
    duration: '24 horas',
    description: 'Suporte de assepsia pré-exposição de automóveis e manutenção discreta durante as rodadas de negociação de franquias regionais. Entrega de ambiente com aroma de frescor e espelhamento impecável.',
    highlights: ['Aromatização profissional de ambientes', 'Limpeza constante de superfícies de toque', 'Brilho espelhado em vitrines e espelhos']
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Ricardo Mendes',
    role: 'Engenheiro Civil Sênior',
    company: 'Construtora Fortes',
    text: 'Contratamos a L de Limpeza para a entrega técnica de um prédio residencial de 12 andares no Setor Bueno. A precisão na remoção de poeira ultrafina, vidros perfeitamente limpos e o cuidado com os acabamentos de alto luxo foram impressionantes. Reduziu nosso retrabalho de vistoria a zero.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Carla Vasconcelos',
    role: 'Gerente de Operações',
    company: 'Nexus Corporate',
    text: 'A parceria com a L de Limpeza na higienização diária de nossas lajes corporativas no Setor Marista é exemplar. O ambiente é mantido com um nível de assepsia impecável e uma aromatização sutil maravilhosa, superando todas as nossas expectativas e encantando nossos parceiros.',
    rating: 5
  },
  {
    id: 't3',
    name: 'Marcos Silveira',
    role: 'Diretor de Produção e Eventos',
    company: 'Prime Arena Eventos',
    text: 'Realizamos um festival gastronômico para milhares de pessoas em Goiânia e precisávamos de um suporte de limpeza extremamente veloz e confiável. A equipe foi impecável, uniformizada, proativa e manteve o local limpo durante o fluxo intenso. Não troco de fornecedor de forma alguma.',
    rating: 5
  }
];
