import { ArrowUpRight, Check } from 'lucide-react'
import { vehicles } from '@/data/vehicles'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FinanceMini } from '@/components/finance/FinanceMini'

const benefits = [
  'Entrada a partir de 20% do valor',
  'Prazos de 12 a 60 meses',
  'Aprovação com os principais bancos',
]

export function FinanceTeaser() {
  return (
    <section className="border-y border-line bg-bone-deep py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label="Financiamento"
              title={
                <>
                  O carro é seu. <span className="serif-accent text-accent">O ritmo também.</span>
                </>
              }
              description="Uma simulação honesta, com taxa visível e sem parcela que não cabe no bolso. O resto a gente resolve com o banco."
            />

            <ul className="mt-8 space-y-3.5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-[13px] text-ink/75">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-accent-soft text-accent-deep">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <ButtonLink to="/financiamento" variant="outline" className="mt-8">
              Simular financiamento completo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="lg:col-span-7">
            <FinanceMini vehicles={vehicles} initialVehicleId="audi-rs7" />
          </div>
        </div>
      </Container>
    </section>
  )
}
