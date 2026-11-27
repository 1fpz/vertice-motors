import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Maximize2,
  Settings2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import type { Vehicle } from '@/types/vehicle'
import { getRelatedVehicles, getVehicleBySlug } from '@/data/vehicles'
import { calculateFinancing } from '@/lib/finance'
import { formatAcceleration, formatKm, formatPower, formatPrice, formatTorque } from '@/lib/format'
import { buildVehicleMessage, buildWhatsAppUrl } from '@/lib/whatsapp'
import { usePageMeta } from '@/lib/seo'
import { breadcrumbSchema, vehicleSchemaOrg } from '@/lib/schema-org'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button, ButtonLink, ExternalButtonLink } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { SmartImage } from '@/components/ui/SmartImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { FavoriteButton } from '@/components/vehicle/FavoriteButton'
import { CompareButton } from '@/components/vehicle/CompareButton'
import { TestDriveDialog } from '@/components/vehicle/TestDriveDialog'
import { VehicleCard } from '@/components/vehicle/VehicleCard'
import NotFoundPage from './NotFoundPage'

function badgeTone(badge: Vehicle['badges'][number]): 'default' | 'accent' | 'dark' {
  if (badge === 'Destaque') return 'accent'
  if (badge === 'Coleção') return 'dark'
  return 'default'
}

const SPECS: { label: string; value: (vehicle: Vehicle) => string }[] = [
  { label: 'Motor', value: (vehicle) => vehicle.engine },
  { label: 'Potência', value: (vehicle) => formatPower(vehicle.power) },
  { label: 'Torque', value: (vehicle) => formatTorque(vehicle.torque) },
  { label: '0 a 100 km/h', value: (vehicle) => formatAcceleration(vehicle.acceleration) },
  { label: 'Velocidade máxima', value: (vehicle) => `${vehicle.topSpeed} km/h` },
  { label: 'Câmbio', value: (vehicle) => vehicle.transmission },
  { label: 'Tração', value: (vehicle) => vehicle.drivetrain },
  { label: 'Carroceria', value: (vehicle) => vehicle.body },
  { label: 'Combustível', value: (vehicle) => vehicle.fuel },
  { label: 'Cor', value: (vehicle) => vehicle.color },
  { label: 'Portas', value: (vehicle) => String(vehicle.doors) },
  { label: 'Lugares', value: (vehicle) => String(vehicle.seats) },
]

function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const [activeImage, setActiveImage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [testDriveOpen, setTestDriveOpen] = useState(false)

  const related = getRelatedVehicles(vehicle)
  const image = vehicle.images[activeImage] ?? vehicle.images[0]
  const monthly = calculateFinancing({
    price: vehicle.price,
    downPayment: Math.round(vehicle.price * 0.3),
    months: 60,
  }).monthlyPayment
  const currentYear = new Date().getFullYear()

  usePageMeta({
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.year}`,
    description: `${vehicle.summary} ${formatKm(vehicle.km)}, ${vehicle.color}. ${formatPrice(vehicle.price)} na Vértice Motors.`,
    path: `/estoque/${vehicle.slug}`,
    image: image ? `/media/${image.base}-1120.webp` : undefined,
    jsonLd: [
      vehicleSchemaOrg(vehicle),
      breadcrumbSchema([
        { name: 'Início', path: '/' },
        { name: 'Estoque', path: '/estoque' },
        { name: `${vehicle.brand} ${vehicle.model}`, path: `/estoque/${vehicle.slug}` },
      ]),
    ],
  })

  const goToImage = (index: number) => {
    setActiveImage((index + vehicle.images.length) % vehicle.images.length)
  }

  return (
    <>
      <section className="pt-6 pb-14 lg:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Início', to: '/' },
              { label: 'Estoque', to: '/estoque' },
              { label: `${vehicle.brand} ${vehicle.model}` },
            ]}
          />

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="group relative overflow-hidden bg-bone-deep">
                {image ? (
                  <SmartImage
                    key={image.base}
                    base={image.base}
                    alt={image.alt}
                    ratio="4/3"
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="card-media"
                  />
                ) : null}

                <div className="pointer-events-none absolute top-3 left-3 flex max-w-[60%] flex-wrap gap-1.5">
                  {vehicle.badges.map((badge) => (
                    <Badge key={badge} tone={badgeTone(badge)}>
                      {badge}
                    </Badge>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute right-3 bottom-3 inline-flex h-10 items-center gap-2 bg-bone/95 px-3 font-mono text-[9px] tracking-[0.12em] text-ink uppercase backdrop-blur-sm transition-colors hover:bg-ink hover:text-bone"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ampliar
                </button>

                <p className="absolute top-3 right-3 bg-ink/75 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.12em] text-bone backdrop-blur-sm">
                  {String(activeImage + 1).padStart(2, '0')} /{' '}
                  {String(vehicle.images.length).padStart(2, '0')}
                </p>
              </div>

              {vehicle.images.length > 1 ? (
                <div className="mt-3 grid grid-cols-4 gap-3">
                  {vehicle.images.map((item, index) => (
                    <button
                      key={item.base}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Ver foto ${index + 1}: ${item.alt}`}
                      aria-pressed={index === activeImage}
                      className={cn(
                        'relative overflow-hidden border-2 transition-colors',
                        index === activeImage
                          ? 'border-accent'
                          : 'border-transparent opacity-70 hover:opacity-100',
                      )}
                    >
                      <SmartImage
                        base={item.base}
                        alt={item.alt}
                        ratio="4/3"
                        sizes="160px"
                        className="pointer-events-none"
                      />
                    </button>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-4 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Laudo cautelar aprovado
                </span>
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {vehicle.warranty}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Procedência verificada
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="label text-muted">{vehicle.brand}</p>
                <h1 className="mt-3 text-display-sm">{vehicle.model}</h1>
                <p className="mt-2 text-[14px] text-muted">{vehicle.version}</p>

                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[9px] tracking-[0.12em] text-muted uppercase">
                  <span>
                    {vehicle.year}/{vehicle.modelYear}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{formatKm(vehicle.km)}</span>
                  <span aria-hidden="true">/</span>
                  <span>{vehicle.color}</span>
                </div>

                <p className="mt-6 text-[14.5px] leading-relaxed text-muted">{vehicle.summary}</p>

                <div className="mt-7 border-t border-line pt-5">
                  <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                    Valor à vista
                  </p>
                  <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
                    <p className="font-mono text-[32px] leading-none font-medium tracking-[-0.05em]">
                      {formatPrice(vehicle.price)}
                    </p>
                    <p className="text-right text-[10.5px] leading-snug text-muted">
                      ou <span className="text-ink">{formatPrice(monthly)}/mês</span>
                      <br />
                      em até 60x com 30% de entrada
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <ExternalButtonLink
                    href={buildWhatsAppUrl(buildVehicleMessage(vehicle))}
                    variant="accent"
                    className="sm:col-span-2"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Falar sobre este carro
                  </ExternalButtonLink>
                  <Button variant="outline" onClick={() => setTestDriveOpen(true)}>
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    Test drive
                  </Button>
                  <ButtonLink to="/financiamento" variant="outline">
                    Simular
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <FavoriteButton
                    vehicleId={vehicle.id}
                    vehicleName={`${vehicle.brand} ${vehicle.model}`}
                    appearance="button"
                  />
                  <CompareButton vehicleId={vehicle.id} appearance="button" />
                </div>

                <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line">
                  {[
                    { icon: Zap, label: 'Potência', value: formatPower(vehicle.power) },
                    {
                      icon: Gauge,
                      label: '0 a 100',
                      value: formatAcceleration(vehicle.acceleration),
                    },
                    { icon: Settings2, label: 'Câmbio', value: vehicle.transmission },
                    { icon: Fuel, label: 'Combustível', value: vehicle.fuel },
                  ].map((item) => (
                    <div key={item.label} className="bg-bone p-4">
                      <item.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <p className="mt-3 font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 truncate text-[12.5px] font-medium">{item.value}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 flex items-start gap-2 text-[10.5px] leading-relaxed text-muted">
                  <ShieldCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  Garantia Vértice de 12 meses e primeira revisão inclusa. Condições de
                  financiamento sujeitas a aprovação de crédito.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                label="A história deste carro"
                title={
                  <>
                    O que os números <span className="serif-accent text-accent">não contam.</span>
                  </>
                }
              />
              <div className="mt-8 space-y-5 text-[14.5px] leading-[1.85] text-muted">
                {vehicle.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="label text-muted">Equipamento de série</p>
                <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {vehicle.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[13px] leading-snug">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 border border-line bg-bone-deep/35 p-5 sm:p-6">
                <p className="label text-muted">Documentação e histórico</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-[12.5px] font-medium">Laudo cautelar</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Aprovado, sem apontamentos estruturais.
                    </p>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">Revisões</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Histórico completo e carimbado.
                    </p>
                  </div>
                  <div>
                    <p className="text-[12.5px] font-medium">Débitos</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      Nada pendente. Transferência inclusa.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-line bg-bone">
                <div className="border-b border-line px-5 py-4">
                  <p className="label text-muted">Ficha técnica</p>
                </div>
                <dl>
                  {SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-6 border-b border-line px-5 py-3.5 last:border-b-0"
                    >
                      <dt className="font-mono text-[8.5px] tracking-[0.12em] text-muted uppercase">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-[12px] leading-snug font-medium">
                        {spec.value(vehicle)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 bg-ink p-5 text-bone">
                <p className="label text-bone/40">Atendimento Vértice</p>
                <p className="mt-3 text-[16px] leading-snug font-medium">
                  Quer ver este carro de perto?
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-bone/55">
                  Agende uma visita. Separamos o carro, o café e o tempo que você precisar.
                </p>
                <div className="mt-5 grid gap-2">
                  <ExternalButtonLink
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de agendar uma visita para ver o ${vehicle.brand} ${vehicle.model} (${vehicle.slug}).`,
                    )}
                    variant="accent"
                    size="sm"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Agendar visita
                  </ExternalButtonLink>
                  <Button variant="light" size="sm" onClick={() => setTestDriveOpen(true)}>
                    Pedir test drive
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border border-line px-5 py-4">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    Ano modelo
                  </p>
                  <p className="mt-1 text-[13px] font-medium">
                    {vehicle.year}/{vehicle.modelYear}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    Chegou ao acervo
                  </p>
                  <p className="mt-1 text-[13px] font-medium">
                    {vehicle.arrival.split('-').reverse().join('/')}
                  </p>
                </div>
              </div>
              {vehicle.year < currentYear - 4 ? (
                <p className="mt-3 text-[10.5px] leading-relaxed text-muted">
                  Veículo de coleção: aceitamos permuta por outro item do acervo e avaliamos o seu
                  usado com laudo independente.
                </p>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-line bg-bone-deep/30 py-16 lg:py-24">
          <Container>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                label="Continue olhando"
                title={
                  <>
                    Talvez o próximo seja <span className="serif-accent text-accent">este.</span>
                  </>
                }
              />
              <Link
                to="/estoque"
                className="link-underline inline-flex shrink-0 items-center gap-2 self-start font-mono text-[10px] tracking-[0.14em] text-ink uppercase sm:self-auto"
              >
                Ver acervo completo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <VehicleCard key={item.id} vehicle={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <Dialog
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        variant="full"
        labelledBy="lightbox-title"
        closeTone="light"
        className="bg-ink"
      >
        <div className="flex h-full flex-col bg-ink">
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line-dark px-5 py-4 pr-16 sm:px-8">
            <div>
              <p className="font-mono text-[9px] tracking-[0.16em] text-bone/40 uppercase">
                Galeria
              </p>
              <h2 id="lightbox-title" className="mt-1 text-[15px] font-medium text-bone">
                {vehicle.brand} {vehicle.model}
              </h2>
            </div>
            <p className="font-mono text-[10px] text-bone/45">
              {String(activeImage + 1).padStart(2, '0')} /{' '}
              {String(vehicle.images.length).padStart(2, '0')}
            </p>
          </header>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-8">
            {image ? (
              <SmartImage
                base={image.base}
                alt={image.alt}
                className="h-full max-h-[75svh] w-full bg-transparent"
                imageClassName="object-contain"
                sizes="100vw"
                priority
              />
            ) : null}
            {vehicle.images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => goToImage(activeImage - 1)}
                  aria-label="Foto anterior"
                  className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-bone/20 bg-ink/60 text-bone backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goToImage(activeImage + 1)}
                  aria-label="Próxima foto"
                  className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-bone/20 bg-ink/60 text-bone backdrop-blur-sm transition-colors hover:bg-bone hover:text-ink sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {image ? (
            <footer className="shrink-0 border-t border-line-dark px-5 py-4 sm:px-8">
              <p className="text-[11px] text-bone/45">{image.alt}</p>
            </footer>
          ) : null}
        </div>
      </Dialog>

      <TestDriveDialog
        vehicle={vehicle}
        open={testDriveOpen}
        onClose={() => setTestDriveOpen(false)}
      />
    </>
  )
}

export default function VehiclePage() {
  const { slug } = useParams()
  const vehicle = getVehicleBySlug(slug)

  if (!vehicle) return <NotFoundPage />

  return <VehicleDetail key={vehicle.id} vehicle={vehicle} />
}
