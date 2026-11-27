function envValue(value: string | undefined, fallback: string): string {
  return value?.trim() ? value.trim() : fallback
}

function formatWhatsAppDisplay(digits: string): string {
  if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
    const local = digits.slice(2)
    const areaCode = local.slice(0, 2)
    const subscriber = local.slice(2)
    const splitAt = subscriber.length === 9 ? 5 : 4
    return `+55 ${areaCode} ${subscriber.slice(0, splitAt)}-${subscriber.slice(splitAt)}`
  }
  return `+${digits}`
}

const whatsappNumber = envValue(import.meta.env.VITE_WHATSAPP_NUMBER, '5511999999999').replace(
  /\D/g,
  '',
)

export const SITE = {
  name: 'Vértice Motors',
  legalName: 'Vértice Motors Comércio de Veículos Ltda.',
  tagline: 'Curadoria de carros de performance.',
  description:
    'Curadoria de carros de performance e coleção em São Paulo. Procedência verificada, laudo cautelar, garantia real e atendimento sem pressa.',
  url: envValue(import.meta.env.VITE_SITE_URL, 'https://verticemotors.com.br').replace(/\/$/, ''),
  whatsappNumber,
  whatsappDisplay: formatWhatsAppDisplay(whatsappNumber),
  email: 'ola@verticemotors.com.br',
  foundedYear: 2014,
  address: {
    street: 'Alameda Lorena, 1420',
    district: 'Jardim Paulista',
    city: 'São Paulo',
    state: 'SP',
    zip: '01424-002',
    country: 'Brasil',
  },
  coordinates: {
    lat: -23.5659,
    lng: -46.6657,
  },
  hours: [
    { days: 'Segunda a sexta', time: '9h às 19h' },
    { days: 'Sábado', time: '9h às 14h' },
    { days: 'Domingo e feriados', time: 'Fechado' },
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Alameda%20Lorena%2C%201420%20-%20Jardim%20Paulista%2C%20S%C3%A3o%20Paulo',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-46.6705%2C-23.5695%2C-46.6605%2C-23.5625&layer=mapnik&marker=-23.5659%2C-46.6657',
} as const

export const fullAddress = `${SITE.address.street}, ${SITE.address.district} — ${SITE.address.city}/${SITE.address.state}`

export const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Estoque', to: '/estoque' },
  { label: 'Financiamento', to: '/financiamento' },
  { label: 'Venda seu carro', to: '/venda-seu-carro' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
] as const
