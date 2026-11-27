import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { featuredVehicles } from '@/data/vehicles'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VehicleCard, VehicleListRow } from '@/components/vehicle/VehicleCard'

export function FeaturedFleet() {
  const [lead, ...rest] = featuredVehicles

  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Recém-chegados"
            title={
              <>
                Quatro carros que{' '}
                <span className="serif-accent text-accent">acabaram de chegar.</span>
              </>
            }
            description="Cada unidade passa pela mesma triagem antes de entrar no site. O que está aqui, está pronto para ser visto de perto."
          />
          <ButtonLink to="/estoque" variant="outline" className="shrink-0 self-start lg:self-end">
            Ver os {featuredVehicles.length} destaques
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        {lead ? (
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <VehicleCard vehicle={lead} priority />
            </div>

            <div className="flex flex-col lg:col-span-5">
              <div className="flex flex-col">
                {rest.map((vehicle) => (
                  <VehicleListRow key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 border border-line bg-bone-deep/40 p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-[12px] leading-relaxed text-muted">
                  Todos os carros do acervo têm laudo cautelar, histórico de revisões e garantia
                  Vértice de 12 meses. Sem letras miúdas.
                </p>
              </div>

              <ButtonLink
                to="/estoque"
                variant="ghost"
                className="mt-2 justify-start self-start px-0"
              >
                Explorar o acervo completo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  )
}
