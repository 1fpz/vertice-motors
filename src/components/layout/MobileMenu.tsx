import { NavLink } from 'react-router-dom'
import { ArrowUpRight, Heart, Mail, MapPin, Phone } from 'lucide-react'
import { NAV_LINKS, SITE, fullAddress } from '@/config/site'
import { useFavorites } from '@/context/FavoritesContext'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'
import { Dialog } from '@/components/ui/Dialog'
import { ExternalButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { count } = useFavorites()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      variant="full"
      labelledBy="mobile-menu-title"
      className="bg-bone"
    >
      <div className="flex h-full flex-col bg-bone">
        <div className="container-edge flex h-20 shrink-0 items-center border-b border-line pr-16">
          <Logo onClick={onClose} />
        </div>

        <div className="container-edge flex-1 overflow-y-auto py-8">
          <h2 id="mobile-menu-title" className="sr-only">
            Menu principal
          </h2>

          <nav aria-label="Navegação mobile" className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'group flex items-baseline gap-4 border-b border-line py-4 transition-colors',
                    isActive ? 'text-ink' : 'text-ink/70 hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="label text-muted/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[28px] leading-none font-medium tracking-[-0.035em] group-hover:text-accent">
                      {link.label}
                    </span>
                    {isActive ? (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/favoritos"
              onClick={onClose}
              className="group flex items-baseline gap-4 border-b border-line py-4 text-ink/70 transition-colors hover:text-ink"
            >
              <span className="label text-muted/50">07</span>
              <span className="flex items-center gap-2 text-[28px] leading-none font-medium tracking-[-0.035em] group-hover:text-accent">
                Favoritos
                <Heart
                  className={cn('h-4 w-4', count > 0 && 'fill-accent text-accent')}
                  aria-hidden="true"
                />
              </span>
              {count > 0 ? (
                <span className="ml-auto font-mono text-[11px] text-muted">{count}</span>
              ) : null}
            </NavLink>
          </nav>

          <div className="mt-9 grid gap-4 text-[13px] text-muted">
            <a
              href={buildWhatsAppUrl(WHATSAPP_INTRO)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-accent"
            >
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE.whatsappDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-start gap-3 transition-colors hover:text-accent"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {SITE.email}
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-accent"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {fullAddress}
            </a>
          </div>
        </div>

        <div className="container-edge shrink-0 border-t border-line py-5">
          <ExternalButtonLink
            href={buildWhatsAppUrl(WHATSAPP_INTRO)}
            variant="accent"
            size="lg"
            className="w-full"
            onClick={onClose}
          >
            Falar no WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalButtonLink>
          <p className="mt-3 text-center font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
            Atendimento por hora marcada · {SITE.address.district}
          </p>
        </div>
      </div>
    </Dialog>
  )
}
