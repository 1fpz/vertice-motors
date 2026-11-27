import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'accent' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group inline-flex select-none items-center justify-center gap-2.5 rounded-[2px] border font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] transition-[color,background-color,border-color] duration-300 disabled:pointer-events-none disabled:opacity-40'

const variants: Record<ButtonVariant, string> = {
  primary: 'border-ink bg-ink text-bone hover:border-accent hover:bg-accent',
  outline: 'border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-bone',
  accent: 'border-accent bg-accent text-white hover:border-ink hover:bg-ink',
  ghost: 'border-transparent bg-transparent text-ink hover:text-accent',
  light: 'border-bone/30 bg-transparent text-bone hover:border-bone hover:bg-bone hover:text-ink',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4',
  md: 'h-12 px-6',
  lg: 'h-14 px-7',
}

interface StyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

function buttonStyles({ variant = 'primary', size = 'md', className }: StyleOptions = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}

interface ButtonLinkProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link to={to} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </Link>
  )
}

interface ExternalButtonLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'className'
> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export function ExternalButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ExternalButtonLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  )
}
