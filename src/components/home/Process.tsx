import { ArrowUpRight } from 'lucide-react'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'
import { ExternalButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'

const steps = [
  {
    title: 'Escolha com calma',
    text: 'Filtre o acervo, salve favoritos e compare até três carros. Sem cadastro e sem pressa.',
  },
  {
    title: 'Veja de perto',
    text: 'Agende um test drive no showroom ou receba um vídeo detalhado do carro antes de vir.',
  },
  {
    title: 'Feche do seu jeito',
    text: 'Financiamento, troca ou pagamento à vista. A proposta é montada junto com você.',
  },
  {
    title: 'Leve para casa',
    text: 'Documentação, transferência e entrega em todo o Brasil. A gente cuida do resto.',
  },
]

export function Process() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Como funciona"
            title={
              <>
                Quatro passos. <span className="serif-accent text-accent">Nenhuma surpresa.</span>
              </>
            }
            description="O processo é simples porque a parte difícil a gente já fez: escolher carros que valem a pena."
          />
          <ExternalButtonLink
            href={buildWhatsAppUrl(
              'Olá! Gostaria de agendar uma visita ao showroom da Vértice Motors.',
            )}
            variant="outline"
            className="shrink-0 self-start lg:self-end"
          >
            Agendar uma visita
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalButtonLink>
        </div>

        <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="bg-bone p-6 lg:p-7">
              <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 text-[17px] font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
