import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { SITE, fullAddress } from '@/config/site'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'
import { ExternalButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'

export function VisitStrip() {
  return (
    <section className="border-t border-line py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label="Showroom"
              title={
                <>
                  Venha ver de perto.{' '}
                  <span className="serif-accent text-accent">O café é por nossa conta.</span>
                </>
              }
              description="Estamos nos Jardins, a cinco minutos da Faria Lima. Atendimento por hora marcada para você ter o carro e a atenção só para você."
            />

            <div className="mt-8 space-y-4 border-t border-line pt-6 text-[13px]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium">{fullAddress}</p>
                  <p className="mt-0.5 text-[11px] text-muted">Estacionamento com manobrista</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium">Seg a sex, 9h às 19h · Sáb, 9h às 14h</p>
                  <p className="mt-0.5 text-[11px] text-muted">Domingo e feriados, fechado</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalButtonLink
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de agendar uma visita ao showroom da Vértice Motors.',
                )}
                variant="accent"
              >
                Agendar visita
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalButtonLink>
              <ExternalButtonLink href={SITE.mapsUrl} variant="outline">
                Como chegar
              </ExternalButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <SmartImage
                base="lifestyle-interior"
                alt="Detalhe do interior de um carro esportivo no showroom"
                ratio="4/3"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 border-t-2 border-accent bg-bone/95 px-4 py-3 backdrop-blur-md sm:right-auto sm:max-w-xs">
                <div>
                  <p className="label text-muted">Showroom Vértice</p>
                  <p className="mt-1 text-[13px] font-medium">Jardins · São Paulo</p>
                </div>
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-3 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
              Alameda Lorena, 1420 · Atendimento por hora marcada
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
