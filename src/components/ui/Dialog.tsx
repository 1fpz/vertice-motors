import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { cn } from '@/lib/cn'

interface DialogProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  labelledBy?: string
  variant?: 'center' | 'sheet' | 'full'
  closeTone?: 'dark' | 'light'
  className?: string
  hideClose?: boolean
}

const variants = {
  center: 'dialog-center',
  sheet: 'dialog-sheet',
  full: 'dialog-full',
} as const

export function Dialog({
  open,
  onClose,
  children,
  labelledBy,
  variant = 'center',
  closeTone = 'dark',
  className,
  hideClose = false,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useLockBodyScroll(open)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (event: Event) => {
      event.preventDefault()
      onClose()
    }

    const handleClose = () => {
      if (open) onClose()
    }

    dialog.addEventListener('cancel', handleCancel)
    dialog.addEventListener('close', handleClose)
    return () => {
      dialog.removeEventListener('cancel', handleCancel)
      dialog.removeEventListener('close', handleClose)
    }
  }, [onClose, open])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClick={handleBackdropClick}
      className={cn('fixed inset-0', variants[variant], className)}
    >
      {children}
      {!hideClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className={cn(
            'absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-200',
            closeTone === 'dark'
              ? 'border-ink/10 bg-bone/90 text-ink hover:bg-ink hover:text-bone'
              : 'border-bone/20 bg-ink/60 text-bone hover:bg-bone hover:text-ink',
          )}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </dialog>
  )
}
