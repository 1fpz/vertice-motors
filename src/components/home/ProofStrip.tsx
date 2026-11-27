import { vehicles } from '@/data/vehicles'
import { Container } from '@/components/ui/Container'

const stats = [
  { value: String(vehicles.length).padStart(2, '0'), label: 'carros no acervo' },
  { value: '1.842', label: 'negócios desde 2014' },
  { value: '142', label: 'pontos de inspeção' },
  { value: '4,9', label: 'média em 327 avaliações' },
]

export function ProofStrip() {
  return (
    <section className="border-b border-line bg-bone" aria-label="Números da Vértice">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={
                index === 0 ? 'py-7 pr-5 sm:py-9' : 'border-l border-line py-7 pl-5 sm:py-9 sm:pl-7'
              }
            >
              <p className="font-mono text-[24px] leading-none font-medium tracking-[-0.04em] sm:text-[28px]">
                {stat.value}
              </p>
              <p className="mt-2 text-[10.5px] tracking-[0.08em] text-muted uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
