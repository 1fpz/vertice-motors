import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { NAV_LINKS, SITE, fullAddress } from '@/config/site'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { Container } from '@/components/ui/Container'
import { ExternalButtonLink, ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { SectionLabel } from '@/components/ui/SectionHeading'

const collectionLinks = [
  { label: 'Cupês', to: `/estoque?corpo=${encodeURIComponent('Cupê')}` },
  { label: 'SUVs', to: `/estoque?corpo=${encodeURIComponent('SUV')}` },
  { label: 'Sportbacks', to: `/estoque?corpo=${encodeURIComponent('Sportback')}` },
  { label: 'Avants', to: `/estoque?corpo=${encodeURIComponent('Avant')}` },
  { label: 'Acervo completo', to: '/estoque' },
]

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-bone">
      <Container className="pt-16 pb-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel tone="light">Vértice Motors</SectionLabel>
            <h2 className="mt-5 max-w-md text-h2 text-bone">
              O próximo capítulo começa com uma{' '}
              <span className="serif-accent text-accent">conversa.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-bone/55">
              Conte o que você procura. A gente responde com opções reais, histórico completo e
              nenhuma pressa para fechar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalButtonLink href={buildWhatsAppUrl(WHATSAPP_INTRO)} variant="accent">
                Falar no WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalButtonLink>
              <ButtonLink to="/estoque" variant="light">
                Ver o acervo
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <p className="label text-bone/35">Navegar</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-bone/60 transition-colors hover:text-bone"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/favoritos"
                    className="text-[13px] text-bone/60 transition-colors hover:text-bone"
                  >
                    Favoritos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="label text-bone/35">Acervo</p>
              <ul className="mt-4 space-y-2.5">
                {collectionLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[13px] text-bone/60 transition-colors hover:text-bone"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-1">
              <p className="label text-bone/35">Onde estamos</p>
              <ul className="mt-4 space-y-3 text-[13px] text-bone/60">
                <li className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bone/35" aria-hidden="true" />
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-bone"
                  >
                    {fullAddress}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bone/35" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_INTRO)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-bone"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bone/35" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all transition-colors hover:text-bone"
                  >
                    {SITE.email}
                  </a>
                </li>
                <li className="flex gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bone/35" aria-hidden="true" />
                  <span>
                    Seg–Sex 9h às 19h
                    <br />
                    Sáb 9h às 14h
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line-dark pt-8 lg:mt-24">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <Logo tone="light" />
            <p className="max-w-xl text-[11px] leading-relaxed text-bone/40">
              © {year} {SITE.name}. Todos os direitos reservados. Imagens ilustrativas. Valores e
              condições sujeitos a alteração sem aviso prévio.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 self-start font-mono text-[10px] tracking-[0.16em] text-bone/50 uppercase transition-colors hover:text-bone md:self-auto"
            >
              Voltar ao topo
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-dark/60 pt-6 font-mono text-[9px] tracking-[0.16em] text-bone/35 uppercase">
            <Link to="/privacidade" className="transition-colors hover:text-bone">
              Política de privacidade
            </Link>
            <span>São Paulo · Brasil</span>
            <span className="ml-auto">Desde {SITE.foundedYear}</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
