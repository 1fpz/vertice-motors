import { useCallback, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu } from 'lucide-react'
import { NAV_LINKS } from '@/config/site'
import { useFavorites } from '@/context/FavoritesContext'
import { useScrolled } from '@/hooks/useScrolled'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { ExternalButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(12)
  const { count } = useFavorites()
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-bone/95 backdrop-blur-md transition-[border-color,background-color] duration-300',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="h-[3px] bg-accent" />
      <Container>
        <div className="flex h-[76px] items-center justify-between gap-5">
          <Logo />

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 label transition-colors duration-200',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300',
                        isActive ? 'w-full' : 'w-0',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/favoritos"
              aria-label={`Favoritos${count > 0 ? ` (${count})` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center text-ink transition-colors hover:text-accent"
            >
              <Heart
                className={cn('h-[18px] w-[18px]', count > 0 && 'fill-accent text-accent')}
                aria-hidden="true"
              />
              {count > 0 ? (
                <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-mono text-[8px] leading-none font-semibold text-white">
                  {count}
                </span>
              ) : null}
            </Link>

            <div className="hidden sm:block">
              <ExternalButtonLink href={buildWhatsAppUrl(WHATSAPP_INTRO)} size="sm">
                WhatsApp
              </ExternalButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-haspopup="dialog"
              className="ml-1 flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
