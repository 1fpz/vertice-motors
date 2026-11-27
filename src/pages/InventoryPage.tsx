import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, LayoutGrid, List, Search, SlidersHorizontal, SearchX, X } from 'lucide-react'
import { vehicles } from '@/data/vehicles'
import type { Vehicle } from '@/types/vehicle'
import {
  PRICE_BANDS,
  SORT_OPTIONS,
  countActiveFilters,
  createDefaultFilters,
  filtersFromSearchParams,
  filtersToSearchParams,
  getFilterOptions,
  queryVehicles,
  type SortKey,
  type VehicleFilters,
} from '@/lib/filters'
import { usePageMeta } from '@/lib/seo'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { SelectField } from '@/components/ui/FormField'
import { VehicleCard, VehicleListRow } from '@/components/vehicle/VehicleCard'

const ALL_OPTIONS = getFilterOptions(vehicles)

function toggleValue<T extends string>(values: T[], value: T): T[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5 first:border-t-0 first:pt-0">
      <legend className="mb-3 label text-muted">{title}</legend>
      <div className="space-y-2.5">{children}</div>
    </fieldset>
  )
}

function CheckRow({
  label,
  count,
  checked,
  onChange,
}: {
  label: string
  count?: number
  checked: boolean
  onChange: () => void
}) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 text-[12.5px] text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 accent-accent"
      />
      <span className="flex-1 transition-colors group-hover:text-accent">{label}</span>
      {typeof count === 'number' ? (
        <span className="font-mono text-[9px] text-muted">{String(count).padStart(2, '0')}</span>
      ) : null}
    </label>
  )
}

function FilterPanel({
  filters,
  onChange,
  onClear,
  list,
  idPrefix,
}: {
  filters: VehicleFilters
  onChange: (patch: Partial<VehicleFilters>) => void
  onClear: () => void
  list: Vehicle[]
  idPrefix: string
}) {
  const searchId = `${idPrefix}-inventory-search`
  const priceName = `${idPrefix}-price-band`

  const counts = useMemo(() => {
    const brand = new Map<string, number>()
    const body = new Map<string, number>()
    const fuel = new Map<string, number>()
    for (const vehicle of list) {
      brand.set(vehicle.brand, (brand.get(vehicle.brand) ?? 0) + 1)
      body.set(vehicle.body, (body.get(vehicle.body) ?? 0) + 1)
      fuel.set(vehicle.fuel, (fuel.get(vehicle.fuel) ?? 0) + 1)
    }
    return { brand, body, fuel }
  }, [list])

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor={searchId} className="mb-2.5 block label text-muted">
          Buscar
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Modelo, marca ou cor"
            className="h-12 w-full border border-ink/15 bg-transparent pr-4 pl-10 text-[14px] text-ink transition-colors placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/10 focus:outline-none"
          />
        </div>
      </div>

      <FilterGroup title="Marca">
        {ALL_OPTIONS.brands.map((brand) => (
          <CheckRow
            key={brand}
            label={brand}
            count={counts.brand.get(brand)}
            checked={filters.brands.includes(brand)}
            onChange={() => onChange({ brands: toggleValue(filters.brands, brand) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Carroceria">
        {ALL_OPTIONS.bodies.map((body) => (
          <CheckRow
            key={body}
            label={body}
            count={counts.body.get(body)}
            checked={filters.bodies.includes(body)}
            onChange={() => onChange({ bodies: toggleValue(filters.bodies, body) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Combustível">
        {ALL_OPTIONS.fuels.map((fuel) => (
          <CheckRow
            key={fuel}
            label={fuel}
            count={counts.fuel.get(fuel)}
            checked={filters.fuels.includes(fuel)}
            onChange={() => onChange({ fuels: toggleValue(filters.fuels, fuel) })}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Faixa de preço">
        {PRICE_BANDS.map((band) => (
          <label
            key={band.value}
            className="group flex cursor-pointer items-center gap-3 text-[12.5px] text-ink"
          >
            <input
              type="radio"
              name={priceName}
              checked={filters.priceBand === band.value}
              onChange={() => onChange({ priceBand: band.value })}
              className="h-4 w-4 shrink-0 accent-accent"
            />
            <span className="transition-colors group-hover:text-accent">{band.label}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Ano e quilometragem">
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            label="Ano mínimo"
            value={filters.minYear ?? ''}
            onChange={(event) =>
              onChange({ minYear: event.target.value ? Number(event.target.value) : null })
            }
            options={ALL_OPTIONS.years.map((year) => ({
              value: String(year),
              label: String(year),
            }))}
            placeholder="Todos"
          />
          <SelectField
            label="Km máxima"
            value={filters.maxKm ?? ''}
            onChange={(event) =>
              onChange({ maxKm: event.target.value ? Number(event.target.value) : null })
            }
            options={[
              { value: '10000', label: '10 mil km' },
              { value: '20000', label: '20 mil km' },
              { value: '30000', label: '30 mil km' },
              { value: '50000', label: '50 mil km' },
            ]}
            placeholder="Todas"
          />
        </div>
      </FilterGroup>

      <div className="border-t border-line pt-5">
        <button
          type="button"
          onClick={onClear}
          className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          Limpar todos os filtros
        </button>
      </div>
    </div>
  )
}

function ActiveChips({
  filters,
  onChange,
}: {
  filters: VehicleFilters
  onChange: (patch: Partial<VehicleFilters>) => void
}) {
  const chips: { key: string; label: string; onRemove: () => void }[] = []

  if (filters.query.trim()) {
    chips.push({
      key: 'query',
      label: `“${filters.query.trim()}”`,
      onRemove: () => onChange({ query: '' }),
    })
  }
  for (const brand of filters.brands) {
    chips.push({
      key: `brand-${brand}`,
      label: brand,
      onRemove: () => onChange({ brands: filters.brands.filter((item) => item !== brand) }),
    })
  }
  for (const body of filters.bodies) {
    chips.push({
      key: `body-${body}`,
      label: body,
      onRemove: () => onChange({ bodies: filters.bodies.filter((item) => item !== body) }),
    })
  }
  for (const fuel of filters.fuels) {
    chips.push({
      key: `fuel-${fuel}`,
      label: fuel,
      onRemove: () => onChange({ fuels: filters.fuels.filter((item) => item !== fuel) }),
    })
  }
  if (filters.priceBand !== 'all') {
    const band = PRICE_BANDS.find((item) => item.value === filters.priceBand)
    if (band) {
      chips.push({
        key: 'price',
        label: band.label,
        onRemove: () => onChange({ priceBand: 'all' }),
      })
    }
  }
  if (filters.minYear !== null) {
    chips.push({
      key: 'year',
      label: `A partir de ${filters.minYear}`,
      onRemove: () => onChange({ minYear: null }),
    })
  }
  if (filters.maxKm !== null) {
    chips.push({
      key: 'km',
      label: `Até ${filters.maxKm.toLocaleString('pt-BR')} km`,
      onRemove: () => onChange({ maxKm: null }),
    })
  }

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="group inline-flex items-center gap-2 border border-line bg-bone-deep/50 px-3 py-2 font-mono text-[9px] tracking-[0.1em] text-ink uppercase transition-colors hover:border-ink"
        >
          {chip.label}
          <X
            className="h-3 w-3 text-muted transition-colors group-hover:text-accent"
            aria-hidden="true"
          />
          <span className="sr-only">Remover filtro</span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(createDefaultFilters())}
        className="px-2 font-mono text-[9px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-accent"
      >
        Limpar
      </button>
    </div>
  )
}

export default function InventoryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const filters = useMemo(() => filtersFromSearchParams(searchParams), [searchParams])
  const results = useMemo(() => queryVehicles(vehicles, filters), [filters])
  const activeCount = countActiveFilters(filters)

  const updateFilters = useCallback(
    (patch: Partial<VehicleFilters>) => {
      const next = { ...filters, ...patch }
      setSearchParams(filtersToSearchParams(next), { replace: true })
    },
    [filters, setSearchParams],
  )

  const clearFilters = useCallback(() => {
    setSearchParams(filtersToSearchParams(createDefaultFilters()), { replace: true })
  }, [setSearchParams])

  usePageMeta({
    title: 'Estoque de carros de performance',
    description:
      'Conheça o acervo completo da Vértice Motors: cupês, sedãs esportivos, SUVs e supercarros com procedência verificada em São Paulo.',
    path: '/estoque',
  })

  return (
    <>
      <PageHeader
        label="Acervo 2026"
        title={
          <>
            Carros que justificam <span className="serif-accent text-accent">a viagem.</span>
          </>
        }
        description="Um acervo enxuto, revisado e disponível para visita. Use os filtros para chegar ao carro certo — ou fale com a gente e deixe a curadoria trabalhar."
      >
        <div className="grid grid-cols-3 gap-4 border-t border-line pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div>
            <p className="font-mono text-[22px] leading-none tracking-[-0.04em]">
              {vehicles.length}
            </p>
            <p className="mt-1.5 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
              no acervo
            </p>
          </div>
          <div>
            <p className="font-mono text-[22px] leading-none tracking-[-0.04em]">
              {ALL_OPTIONS.brands.length}
            </p>
            <p className="mt-1.5 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
              marcas
            </p>
          </div>
          <div>
            <p className="font-mono text-[22px] leading-none tracking-[-0.04em]">12m</p>
            <p className="mt-1.5 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
              garantia
            </p>
          </div>
        </div>
      </PageHeader>

      <section className="py-10 lg:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <div className="flex items-center justify-between border-b border-ink pb-3">
                  <p className="label">Filtrar acervo</p>
                  {activeCount > 0 ? (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-mono text-[8px] text-white">
                      {activeCount}
                    </span>
                  ) : null}
                </div>
                <div className="mt-5">
                  <FilterPanel
                    filters={filters}
                    onChange={updateFilters}
                    onClear={clearFilters}
                    list={vehicles}
                    idPrefix="desktop"
                  />
                </div>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFiltersOpen(true)}
                    className="lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                    Filtros
                    {activeCount > 0 ? (
                      <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-mono text-[8px] text-white">
                        {activeCount}
                      </span>
                    ) : null}
                  </Button>
                  <p className="text-[12px] text-muted">
                    <strong className="font-mono font-medium text-ink">{results.length}</strong>{' '}
                    {results.length === 1 ? 'carro encontrado' : 'carros encontrados'}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden items-center border border-line sm:flex">
                    <button
                      type="button"
                      onClick={() => setView('grid')}
                      aria-label="Ver em grade"
                      aria-pressed={view === 'grid'}
                      className={cn(
                        'flex h-9 w-9 items-center justify-center transition-colors',
                        view === 'grid' ? 'bg-ink text-bone' : 'text-muted hover:text-ink',
                      )}
                    >
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView('list')}
                      aria-label="Ver em lista"
                      aria-pressed={view === 'list'}
                      className={cn(
                        'flex h-9 w-9 items-center justify-center border-l border-line transition-colors',
                        view === 'list' ? 'bg-ink text-bone' : 'text-muted hover:text-ink',
                      )}
                    >
                      <List className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <label htmlFor="inventory-sort" className="sr-only">
                    Ordenar por
                  </label>
                  <select
                    id="inventory-sort"
                    value={filters.sort}
                    onChange={(event) => updateFilters({ sort: event.target.value as SortKey })}
                    className="h-9 border border-line bg-transparent px-3 font-mono text-[9px] tracking-[0.1em] text-ink uppercase focus:border-accent focus:outline-none"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <ActiveChips filters={filters} onChange={updateFilters} />
              </div>

              {results.length > 0 ? (
                view === 'grid' ? (
                  <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                    {results.map((vehicle, index) => (
                      <VehicleCard key={vehicle.id} vehicle={vehicle} priority={index < 3} />
                    ))}
                  </div>
                ) : (
                  <div className="mt-8 border-b border-line">
                    {results.map((vehicle) => (
                      <VehicleListRow key={vehicle.id} vehicle={vehicle} />
                    ))}
                  </div>
                )
              ) : (
                <div className="mt-10 flex flex-col items-start border border-line bg-bone-deep/30 px-6 py-14 sm:px-10">
                  <SearchX className="h-7 w-7 text-accent" aria-hidden="true" />
                  <h2 className="mt-5 text-h3">Nenhum carro com esses filtros.</h2>
                  <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-muted">
                    O acervo muda rápido. Limpe os filtros para ver tudo ou conte o que procura — se
                    não estiver aqui, a gente encontra.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button onClick={clearFilters} variant="accent">
                      Limpar filtros
                    </Button>
                    <ButtonLink to="/contato" variant="outline">
                      Falar com a curadoria
                    </ButtonLink>
                  </div>
                </div>
              )}

              {results.length > 0 ? (
                <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
                  <div>
                    <p className="label text-muted">Não achou o que procura?</p>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted">
                      Trabalhamos com busca sob encomenda. Conte o modelo, o ano e o teto de valor.
                    </p>
                  </div>
                  <ButtonLink to="/contato" variant="outline" className="shrink-0">
                    Encomendar um carro
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Dialog
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        variant="sheet"
        labelledBy="filters-title"
        className="bg-bone"
      >
        <div className="flex h-full flex-col bg-bone">
          <header className="shrink-0 border-b border-line px-6 py-5 pr-16">
            <p className="label text-muted">Refinar busca</p>
            <h2 id="filters-title" className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">
              Filtros do acervo
            </h2>
          </header>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <FilterPanel
              filters={filters}
              onChange={updateFilters}
              onClear={clearFilters}
              list={vehicles}
              idPrefix="mobile"
            />
          </div>
          <footer className="shrink-0 border-t border-line p-5">
            <Button variant="accent" className="w-full" onClick={() => setFiltersOpen(false)}>
              Ver {results.length} {results.length === 1 ? 'carro' : 'carros'}
            </Button>
          </footer>
        </div>
      </Dialog>
    </>
  )
}
