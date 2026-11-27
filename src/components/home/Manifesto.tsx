import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'

const pillars = [
  { value: '142', label: 'pontos de inspeção em cada carro' },
  { value: '12', label: 'meses de garantia Vértice' },
  { value: '100%', label: 'do acervo com laudo cautelar' },
]

export function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-bone lg:py-32">
      <SmartImage
        base="challenger-1"
        alt=""
        className="absolute inset-0 h-full w-full opacity-35"
        sizes="100vw"
        objectPosition="center 60%"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/20"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <SectionLabel tone="light">O padrão Vértice</SectionLabel>
          <h2 className="mt-5 text-h2 text-bone">
            Um carro bom não precisa de adjetivos.{' '}
            <span className="serif-accent text-accent">Precisa de histórico.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-bone/60">
            A gente lê o laudo, confere a quilometragem, abre o capô e questiona o que não fecha. Só
            depois o carro entra no acervo. É mais trabalho, mas é o único jeito de vender um carro
            sem precisar convencer ninguém.
          </p>
          <ButtonLink to="/sobre" variant="light" className="mt-8">
            Conheça nosso padrão
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-16 grid gap-8 border-t border-bone/15 pt-8 sm:grid-cols-3 lg:mt-24">
          {pillars.map((pillar) => (
            <div key={pillar.label}>
              <p className="font-mono text-[30px] leading-none font-medium tracking-[-0.05em] text-bone">
                {pillar.value}
              </p>
              <p className="mt-3 max-w-[14rem] text-[12px] leading-relaxed text-bone/45">
                {pillar.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
