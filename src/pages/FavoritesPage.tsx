import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, Trash2 } from 'lucide-react'
import { featuredVehicles, getVehicleById } from '@/data/vehicles'
import type { Vehicle } from '@/types/vehicle'
import { useFavorites } from '@/context/FavoritesContext'
import { useToast } from '@/context/ToastContext'
import { usePageMeta } from '@/lib/seo'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button, ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VehicleCard } from '@/components/vehicle/VehicleCard'

export default function FavoritesPage() {
  const { ids, clear } = useFavorites()
  const { toast } = useToast()

  const favorites = ids
    .map((id) => getVehicleById(id))
    .filter((vehicle): vehicle is Vehicle => Boolean(vehicle))

  const suggestions = featuredVehicles.filter((vehicle) => !ids.includes(vehicle.id)).slice(0, 3)

  usePageMeta({
    title: 'Seus favoritos',
    description:
      'Os carros que você salvou na Vértice Motors. Compare, simule o financiamento e fale com a curadoria quando estiver pronto.',
    path: '/favoritos',
  })

  const handleClear = () => {
    clear()
    toast('Lista de favoritos limpa.', 'info')
  }

  return (
    <>
      <PageHeader
        label="Sua seleção"
        title={
          <>
            Carros que ficaram <span className="serif-accent text-accent">na cabeça.</span>
          </>
        }
        description="Sua lista fica salva neste navegador. Volte quando quiser, compare os modelos e fale com a gente sem precisar começar do zero."
      >
        {favorites.length > 0 ? (
          <div className="flex items-center gap-4 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div>
              <p className="font-mono text-[28px] leading-none tracking-[-0.05em]">
                {String(favorites.length).padStart(2, '0')}
              </p>
              <p className="mt-1.5 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                {favorites.length === 1 ? 'carro salvo' : 'carros salvos'}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleClear} className="ml-auto px-0">
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar
            </Button>
          </div>
        ) : null}
      </PageHeader>

      <section className="py-12 lg:py-20">
        <Container>
          {favorites.length > 0 ? (
            <>
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                {favorites.map((vehicle, index) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} priority={index < 3} />
                ))}
              </div>

              <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
                <div>
                  <p className="label text-muted">Próximo passo</p>
                  <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-muted">
                    Fale com a curadoria sobre os carros salvos. Podemos comparar condições, agendar
                    visitas e verificar disponibilidade em tempo real.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink to="/contato" variant="accent">
                    Falar com a curadoria
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink to="/estoque" variant="outline">
                    Continuar olhando
                  </ButtonLink>
                </div>
              </div>
            </>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="border border-line bg-bone-deep/30 p-7 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center border border-line bg-bone">
                    <Heart className="h-5 w-5 text-accent" aria-hidden="true" />
                  </span>
                  <h2 className="mt-6 text-h3">Nada salvo por enquanto.</h2>
                  <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
                    Toque no coração dos carros que chamarem atenção. Eles aparecem aqui e ficam
                    salvos mesmo se você fechar o site.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <ButtonLink to="/estoque" variant="accent">
                      Explorar o acervo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink to="/financiamento" variant="outline">
                      Simular financiamento
                    </ButtonLink>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border-t border-line pt-6">
                  <p className="label text-muted">Enquanto isso</p>
                  <div className="mt-4 space-y-4">
                    {featuredVehicles.slice(0, 3).map((vehicle) => (
                      <Link
                        key={vehicle.id}
                        to={`/estoque/${vehicle.slug}`}
                        className="group flex items-baseline justify-between gap-4 border-b border-line pb-4 last:border-b-0 last:pb-0"
                      >
                        <div>
                          <p className="label text-muted">{vehicle.brand}</p>
                          <p className="mt-1 text-[14px] font-medium transition-colors group-hover:text-accent">
                            {vehicle.model}
                          </p>
                          <p className="mt-0.5 text-[10.5px] text-muted">
                            {vehicle.year} · {vehicle.km.toLocaleString('pt-BR')} km
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>

      {suggestions.length > 0 ? (
        <section className="border-t border-line py-16 lg:py-20">
          <Container>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                label="Sugestões da casa"
                title={
                  <>
                    Já que você está aqui,{' '}
                    <span className="serif-accent text-accent">olhe estas.</span>
                  </>
                }
              />
              <Link
                to="/estoque"
                className="link-underline inline-flex shrink-0 items-center gap-2 self-start font-mono text-[10px] tracking-[0.14em] text-ink uppercase sm:self-auto"
              >
                Ver tudo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {suggestions.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
