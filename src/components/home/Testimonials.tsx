import { Star } from 'lucide-react'
import { googleRating, testimonials } from '@/data/testimonials'
import { getInitials } from '@/lib/format'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

function Stars({ className }: { className?: string }) {
  return (
    <div className={className} aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label="Quem já dirigiu"
            title={
              <>
                A melhor propaganda é{' '}
                <span className="serif-accent text-accent">a chave na mão.</span>
              </>
            }
            description="Histórias de quem comprou e voltou. Sem roteiro, sem ator."
          />

          <div className="flex items-center gap-4 border-t border-line pt-5 lg:border-none lg:pt-0">
            <p className="font-mono text-[30px] leading-none font-medium tracking-[-0.05em]">
              {googleRating.score}
            </p>
            <div>
              <Stars className="flex gap-0.5" />
              <p className="mt-1.5 text-[10px] tracking-[0.08em] text-muted uppercase">
                {googleRating.count} avaliações no Google
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col border-t border-line pt-6"
            >
              <Stars className="flex gap-0.5" />
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/80">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-mono text-[9px] text-bone">
                  {getInitials(testimonial.name)}
                </span>
                <span>
                  <span className="block text-[12px] font-medium">{testimonial.name}</span>
                  <span className="block text-[10px] text-muted">{testimonial.vehicle}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
