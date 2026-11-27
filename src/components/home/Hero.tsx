import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getVehicleBySlug, vehicles } from '@/data/vehicles'
import { formatKm, formatPrice } from '@/lib/format'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'
import { ButtonLink, ExternalButtonLink } from '@/components/ui/Button'
import { SmartImage } from '@/components/ui/SmartImage'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

export function Hero() {
  const heroVehicle =
    getVehicleBySlug('audi-rs7-sportback-2024') ??
    vehicles.find((vehicle) => vehicle.featured) ??
    vehicles[0]
  const heroImage = heroVehicle?.images[0]

  return (
    <section className="border-b border-line">
      <div className="grid lg:min-h-[calc(100svh-79px)] lg:grid-cols-12">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:col-span-6 lg:px-12 lg:py-16 xl:px-16">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <p className="label text-muted">Curadoria automotiva · São Paulo</p>
          </div>

          <h1 className="mt-7 text-display">
            <span className="block">O raro não</span>
            <span className="block">se anuncia.</span>
            <span className="mt-2 block serif-accent text-accent">Se dirige.</span>
          </h1>

          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted">
            Carros de performance escolhidos um a um, com procedência verificada, laudo cautelar e
            garantia real. O resto é conversa.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/estoque" size="lg" className="w-full sm:w-auto">
              Explorar o acervo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ExternalButtonLink
              href={buildWhatsAppUrl(WHATSAPP_INTRO)}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ExternalButtonLink>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-[11px] text-muted">
            <span>
              <strong className="font-mono font-medium text-ink">{vehicles.length}</strong> carros
              no acervo
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span>Atendimento por hora marcada</span>
          </div>
        </div>

        <div className="relative min-h-[62svh] lg:col-span-6 lg:min-h-full">
          {heroImage ? (
            <SmartImage
              base={heroImage.base}
              alt={heroImage.alt}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full"
              objectPosition="center 58%"
            />
          ) : null}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent"
            aria-hidden="true"
          />

          <p className="absolute top-6 right-4 hidden items-center gap-3 font-mono text-[9px] tracking-[0.2em] text-bone/70 uppercase [writing-mode:vertical-rl] lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Acervo 2026 · São Paulo
          </p>

          {heroVehicle ? (
            <Link
              to={`/estoque/${heroVehicle.slug}`}
              className="group absolute right-4 bottom-4 left-4 border-t-2 border-accent bg-bone/95 p-4 backdrop-blur-md transition-colors hover:bg-bone sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label text-muted">Em destaque</span>
                <ArrowUpRight
                  className="h-4 w-4 text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2.5 text-[18px] leading-tight font-semibold tracking-[-0.02em]">
                {heroVehicle.brand} {heroVehicle.model}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                {heroVehicle.year} · {formatKm(heroVehicle.km)} · {heroVehicle.color}
              </p>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
                <span className="font-mono text-[13px] tracking-[-0.02em]">
                  {formatPrice(heroVehicle.price)}
                </span>
                <span className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase transition-colors group-hover:text-accent">
                  Ver detalhes
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>

      <Container className="sr-only">
        <p>Vértice Motors, concessionária de carros de performance em São Paulo.</p>
      </Container>
    </section>
  )
}
