export const company = {
  name: 'Lab Creation',
  since: 2011,
  city: 'Piracicaba',
  state: 'SP',
  street: 'Rua Guilherme Bannitz Netto, 189',
  district: 'Loteamento Alphanorth Industrial',
  postalCode: '13413-040',
  phone: '+55 (19) 99109-0897',
  whatsapp: '5519991090897',
  instagram: 'https://www.instagram.com/labcreation.bio/',
  studio: 'https://nyx-studio-eight.vercel.app/',
  logo: '',
}

export const companyAddress = [
  company.street,
  company.district,
  company.city + ' - ' + company.state,
  company.postalCode,
].join(', ')

export const title = 'Lab Creation | Gaiolas Entomológicas e Controle Biológico'
export const description = 'Conheça a Lab Creation, empresa de Piracicaba especializada em gaiolas entomológicas e soluções para criação de insetos e ácaros. Enviamos para todo o Brasil.'

export const navigation = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre' },
  { path: '/produtos', label: 'Produtos' },
  { path: '/solucoes', label: 'Soluções' },
  { path: '/contato', label: 'Contato' },
]

export const pageMetadata = {
  '/': { title, description },
  '/sobre': { title: 'Sobre | Lab Creation', description: 'Conheça a história da Lab Creation e sua atuação em entomologia desde 2011, em Piracicaba.' },
  '/produtos': { title: 'Catálogo | Lab Creation', description: 'Explore as linhas de gaiolas entomológicas e de soluções para criação de insetos e ácaros.' },
  '/solucoes': { title: 'Soluções | Lab Creation', description: 'Descubra as aplicações das soluções da Lab Creation na entomologia, no controle biológico, na pesquisa e na agricultura.' },
  '/contato': { title: 'Contato e orçamento | Lab Creation', description: 'Fale com a Lab Creation pelo WhatsApp, consulte o endereço em Piracicaba ou solicite um orçamento personalizado.' },
  '/404': { title: 'Página não encontrada | Lab Creation', description: 'A página solicitada não foi encontrada.' },
}

export const biologicalControlSource = 'https://www.embrapa.br/busca-de-publicacoes/-/publicacao/190394/controle-biologico'
