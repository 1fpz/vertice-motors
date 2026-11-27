import { useCompare } from '@/context/CompareContext'
import { useScrolled } from '@/hooks/useScrolled'
import { buildWhatsAppUrl, WHATSAPP_INTRO } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

export function WhatsAppFloat() {
  const scrolled = useScrolled(260)
  const { count } = useCompare()

  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_INTRO)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Vértice Motors no WhatsApp"
      className={cn(
        'group fixed right-5 bottom-5 z-50 flex h-14 items-center gap-3 rounded-full bg-ink px-4 text-bone shadow-[0_12px_40px_rgb(18_18_16/0.28)] transition-all duration-500 hover:bg-[#25D366] hover:text-ink',
        scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
        count > 0 && 'max-md:hidden',
      )}
    >
      <WhatsAppIcon className="h-6 w-6 text-[#25D366] transition-colors group-hover:text-ink" />
      <span className="hidden text-[11px] font-semibold tracking-[0.12em] uppercase sm:block">
        Fale com a gente
      </span>
    </a>
  )
}
