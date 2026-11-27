import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, MapPin, Quote, ShieldCheck, Sparkles, Timer } from 'lucide-react'
import { SITE, fullAddress } from '@/config/site'
import { usePageMeta } from '@/lib/seo'
import { autoDealerSchema, breadcrumbSchema } from '@/lib/schema-org'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { ExternalButtonLink, ButtonLink } from '@/components/ui/Button'
import { SectionHeading, SectionLabel } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

const VALUES = [
  {
    number: '01',
    title: 'Curadoria, não catálogo',
    text: 'Entram poucos carros por mês. Cada unidade é escolhida pelo histórico, pela configuração e pelo que ela desperta — não pelo giro que pode gerar.',
  },
  {
    number: '02',
    title: 'Procedência antes do preço',
    text: 'Laudo cautelar, revisões carimbadas e conversa com o dono anterior. Se algo não fecha, o carro não entra no acervo. Simples assim.',
  },
  {
    number: '03',
    title: 'O tempo do cliente',
    text: 'Sem abordagem agressiva, sem parcela inventada, sem pressa para fechar. A decisão de comprar um carro assim precisa ser boa no dia seguinte também.',
  },
]

const TIMELINE = [
  {
    year: '2014',
    title: 'Uma garagem nos Jardins',
    text: 'A Vértice nasce com três carros, uma sala pequena e a ideia de que carro esportivo usado merece o mesmo cuidado de carro novo.',
  },
  {
    year: '2017',
    title: 'O primeiro supercarro',
    text: 'Chega o primeiro modelo de série limitada. A partir dali, a curadoria passa a olhar também para coleção e unidades de baixa quilometragem.',
  },
  {
    year: '2020',
    title: 'O showroom na Alameda Lorena',
    text: 'Mudamos para um espaço com oficina de preparação própria. Todo carro passa por checklist de 142 pontos antes de ser anunciado.',
  },
  {
    year: '2023',
    title: 'Vértice sob encomenda',
    text: 'Começamos a buscar carros específicos para clientes. Hoje, quase metade das vendas nasce de uma conversa, não do estoque.',
  },
  {
    year: '2026',
    title: 'O mesmo tamanho, mais longe',
    text: 'Atendemos todo o Brasil com entrega especializada, mas seguimos pequenos de propósito. O telefone ainda é atendido por quem entende de carro.',
  },
]

const STATS = [
  { value: '12', label: 'anos de curadoria' },
  { value: '1.842', label: 'carros entregues' },
  { value: '162', label: 'avaliações no Google' },
  { value: '4,9', label: 'nota média' },
]

export default function AboutPage() {
  usePageMeta({
    title: 'Sobre a Vértice Motors',
    description:
      'Conheça a história da Vértice Motors: uma curadoria de carros de performance em São Paulo, desde 2014, com procedência verificada e atendimento sem pressa.',
    path: '/sobre',
    jsonLd: [
      autoDealerSchema(),
      breadcrumbSchema([
        { name: 'Início', path: '/' },
        { name: 'Sobre', path: '/sobre' },
      ]),
    ],
  })

  return (
    <>
      <PageHeader
        label="Desde 2014"
        title={
          <>
            Não vendemos carros.{' '}
            <span className="serif-accent text-accent">Escolhemos companhias.</span>
          </>
        }
        description="A Vértice é uma curadoria de carros de performance em São Paulo. Pequena de propósito, obsessiva com procedência e honesta sobre o que cada carro é — e não é."
      >
        <div className="flex items-start gap-4 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-accent text-white">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[13px] font-medium">Jardins, São Paulo</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              Showroom próprio, oficina de preparação e café fresco.
            </p>
          </div>
        </div>
      </PageHeader>

      <section className="pt-10 lg:pt-14">
        <Container>
          <div className="relative">
            <SmartImage
              base="lifestyle-race"
              alt="Ferrari amarela em movimento em uma avenida arborizada"
              ratio="21/9"
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
            />
            <div className="absolute right-4 bottom-4 left-4 flex flex-col gap-3 border-t-2 border-accent bg-bone/95 px-4 py-3 backdrop-blur-md sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:px-5">
              <p className="label text-muted">Nossa visão</p>
              <p className="text-[14px] leading-snug font-medium">
                Carro bom não precisa de adjetivo. Precisa de histórico.
              </p>
            </div>
            <p className="mt-3 font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
              Arquivo Vértice · São Paulo, 2026
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  label="A origem"
                  title={
                    <>
                      Uma loja pequena{' '}
                      <span className="serif-accent text-accent">de propósito.</span>
                    </>
                  }
                />
                <div className="mt-6 flex items-center gap-3 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                  <Timer className="h-3.5 w-3.5 text-accent" aria-hidden="true" />6 min de leitura
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-5 text-[15px] leading-[1.9] text-muted">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.72] first-letter:text-accent first-letter:italic">
                  A Vértice começou com uma pergunta simples: por que comprar um carro de
                  performance usado precisa ser um exercício de fé? Em 2014, o mercado brasileiro
                  tinha carros bons e muita informação ruim. Faltava alguém no meio disposto a
                  separar uma coisa da outra.
                </p>
                <p>
                  A primeira garagem ficava na Alameda Lorena, com espaço para três carros. Não
                  tínhamos showroom, não tínhamos anúncio patrocinado e não tínhamos pressa. O que
                  tínhamos era uma lista de nomes e a teimosia de só anunciar o que estava pronto.
                </p>
                <p>
                  Doze anos depois, a lista cresceu, o espaço mudou e a teimosia continua. Ainda
                  recusamos mais carros do que aceitamos. Ainda preferimos perder uma venda a
                  esconder um detalhe. E ainda acreditamos que a melhor propaganda é o cliente
                  voltando — ou indicando um amigo.
                </p>
                <p>
                  Hoje somos uma equipe pequena de gente que gosta de carro e de conversa. Não temos
                  metas de volume, não trabalhamos com consignação duvidosa e não vendemos sonho.
                  Vendemos carros que passariam no nosso próprio teste: se não compraríamos, não
                  anunciamos.
                </p>
              </div>

              <blockquote className="mt-10 border-l-2 border-accent pl-6 sm:pl-8">
                <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
                <p className="mt-4 max-w-2xl font-serif text-[26px] leading-[1.25] text-ink italic sm:text-[32px]">
                  “O carro certo não é o mais caro nem o mais rápido. É aquele que você abre a
                  garagem só para olhar.”
                </p>
                <footer className="mt-4 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                  Rafael Vértice · fundador
                </footer>
              </blockquote>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-24">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              label="O que nos guia"
              title={
                <>
                  Três regras que <span className="serif-accent text-accent">não mudam.</span>
                </>
              }
            />
            <p className="max-w-sm text-[12px] leading-relaxed text-muted">
              Não são valores de parede. São os critérios que usamos para dizer sim — e,
              principalmente, para dizer não.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {VALUES.map((value) => (
              <div key={value.number} className="bg-bone p-6 sm:p-8">
                <p className="font-mono text-[11px] text-accent">{value.number}</p>
                <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.03em]">{value.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-bone lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionLabel tone="light">Em números</SectionLabel>
              <h2 className="mt-5 text-h2">
                Pequenos no tamanho.{' '}
                <span className="serif-accent text-accent">Grandes no cuidado.</span>
              </h2>
              <p className="mt-4 max-w-md text-[13px] leading-relaxed text-bone/50">
                Números não contam a história toda, mas ajudam a mostrar consistência. O que importa
                está na conversa com quem já passou por aqui.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px bg-line-dark lg:col-span-7">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-ink p-6 sm:p-8">
                  <p className="font-mono text-[clamp(2rem,4vw,3rem)] leading-none font-medium tracking-[-0.06em]">
                    {stat.value}
                  </p>
                  <p className="mt-3 font-mono text-[8.5px] tracking-[0.14em] text-bone/40 uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading
                label="Linha do tempo"
                title={
                  <>
                    Doze anos em <span className="serif-accent text-accent">cinco capítulos.</span>
                  </>
                }
              />
            </div>
            <div className="lg:col-span-8">
              <ol className="border-t border-line">
                {TIMELINE.map((item) => (
                  <li
                    key={item.year}
                    className="grid gap-3 border-b border-line py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="sm:col-span-2">
                      <span className="font-mono text-[12px] text-accent">{item.year}</span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-[17px] font-semibold tracking-[-0.02em]">{item.title}</h3>
                      <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-muted">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone-deep/30 py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative">
                <SmartImage
                  base="lifestyle-interior"
                  alt="Detalhe do interior de um carro esportivo"
                  ratio="4/3"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 border-t-2 border-accent bg-bone/95 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="label text-muted">Showroom Vértice</p>
                    <p className="mt-1 text-[12px] font-medium">{fullAddress}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                label="Visite"
                title={
                  <>
                    A melhor forma de entender{' '}
                    <span className="serif-accent text-accent">é ver de perto.</span>
                  </>
                }
                description="Marque um horário e venha conversar sem compromisso. O café é por nossa conta, e o carro estará pronto para você."
              />

              <ul className="mt-7 space-y-3 border-t border-line pt-6">
                {[
                  'Atendimento por hora marcada',
                  'Estacionamento com manobrista',
                  'Test drive com acompanhamento',
                  'Avaliação do seu usado no local',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[13px]">
                    <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <ExternalButtonLink
                  href={buildWhatsAppUrl(
                    'Olá! Gostaria de agendar uma visita ao showroom da Vértice Motors.',
                  )}
                  variant="accent"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Agendar visita
                </ExternalButtonLink>
                <ButtonLink to="/estoque" variant="outline">
                  Ver o acervo
                </ButtonLink>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                <Link to="/contato" className="transition-colors hover:text-accent">
                  Contato e mapa
                </Link>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Garantia Vértice
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Desde {SITE.foundedYear}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-10">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-[12px] text-muted">
              Quer entender se o seu carro se encaixa no acervo?
            </p>
            <ExternalButtonLink
              href={buildWhatsAppUrl(WHATSAPP_INTRO)}
              variant="ghost"
              size="sm"
              className="px-0"
            >
              Falar com a curadoria
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ExternalButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
