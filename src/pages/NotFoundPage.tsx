import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react'
import { featuredVehicles } from '@/data/vehicles'
import { usePageMeta } from '@/lib/seo'
import { Container } from '@/components/ui/Container'
import { ButtonLink } from '@/components/ui/Button'
import { SmartImage } from '@/components/ui/SmartImage'

const LINKS = [
  { label: 'Acervo completo', to: '/estoque' },
  { label: 'Financiamento', to: '/financiamento' },
  { label: 'Venda seu carro', to: '/venda-seu-carro' },
  { label: 'Sobre a Vértice', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]

export default function NotFoundPage() {
  usePageMeta({
    title: 'Página não encontrada',
    description:
      'A página que você procura não existe ou foi movida. Volte ao acervo da Vértice Motors.',
  })

  return (
    <section className="border-b border-line">
      <Container className="py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <p className="label text-muted">Erro 404</p>
            </div>

            <p className="mt-6 font-mono text-[clamp(5rem,13vw,9rem)] leading-[0.78] font-medium tracking-[-0.08em] text-line">
              404
            </p>

            <h1 className="mt-6 text-display-sm">
              Essa curva <span className="serif-accent text-accent">não existe.</span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              A página saiu do mapa — ou nunca esteve nele. Sem problema: o acervo está logo ao
              lado, e a gente pode te ajudar a encontrar o caminho.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/estoque" variant="accent">
                Voltar ao acervo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/" variant="outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Ir para o início
              </ButtonLink>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="label text-muted">Atalhos úteis</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
                {LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="link-underline text-[12.5px] text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <SmartImage
                base={featuredVehicles[0]?.images[0]?.base ?? 'audi-rs7-1'}
                alt={
                  featuredVehicles[0]?.images[0]?.alt ?? 'Carro esportivo do acervo Vértice Motors'
                }
                ratio="4/3"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 border-t-2 border-accent bg-bone/95 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="label text-muted">Sugestão de rota</p>
                  <p className="mt-1 text-[13px] font-medium">Comece pelo acervo</p>
                </div>
                <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-3 font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
              Vértice Motors · Jardins, São Paulo
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
