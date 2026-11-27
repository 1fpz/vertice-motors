import { vehicles } from '@/data/vehicles'
import { Container } from '@/components/ui/Container'

const brands = [...new Set(vehicles.map((vehicle) => vehicle.brand))]

export function BrandMarquee() {
  const track = [...brands, ...brands]

  return (
    <section className="overflow-hidden border-y border-line py-7" aria-label="Marcas no acervo">
      <Container className="flex items-center gap-8">
        <p className="hidden shrink-0 label text-muted md:block">Marcas que passam por aqui</p>
        <div className="marquee min-w-0 flex-1">
          <div className="marquee-track items-center" aria-hidden="true">
            {track.map((brand, index) => (
              <span key={`${brand}-${index}`} className="flex shrink-0 items-center">
                <span className="px-5 text-[22px] font-medium tracking-[-0.035em] whitespace-nowrap text-ink/45 transition-colors hover:text-ink sm:px-8 sm:text-[26px]">
                  {brand}
                </span>
                <span className="h-1 w-1 rotate-45 bg-accent/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </Container>
      <ul className="sr-only">
        {brands.map((brand) => (
          <li key={brand}>{brand}</li>
        ))}
      </ul>
    </section>
  )
}
