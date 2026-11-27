export function PageLoader() {
  return (
    <div
      className="flex min-h-[60svh] items-center justify-center"
      role="status"
      aria-label="Carregando página"
    >
      <span className="block h-px w-28 animate-pulse bg-accent" />
    </div>
  )
}
