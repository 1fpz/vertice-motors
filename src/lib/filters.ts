import { BODY_TYPES, FUEL_TYPES, type BodyType, type FuelType, type Vehicle } from '@/types/vehicle'

export const PRICE_BANDS = [
  { value: 'all', label: 'Todos os valores', min: 0, max: Number.POSITIVE_INFINITY },
  { value: 'up-to-700', label: 'Até R$ 700 mil', min: 0, max: 700_000 },
  { value: '700-to-1000', label: 'R$ 700 mil a R$ 1 mi', min: 700_001, max: 1_000_000 },
  { value: '1000-to-2000', label: 'R$ 1 mi a R$ 2 mi', min: 1_000_001, max: 2_000_000 },
  {
    value: 'above-2000',
    label: 'Acima de R$ 2 mi',
    min: 2_000_001,
    max: Number.POSITIVE_INFINITY,
  },
] as const

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'year-desc', label: 'Mais novos' },
  { value: 'km-asc', label: 'Menor quilometragem' },
] as const

export type PriceBand = (typeof PRICE_BANDS)[number]['value']
export type SortKey = (typeof SORT_OPTIONS)[number]['value']

export interface VehicleFilters {
  query: string
  brands: string[]
  bodies: BodyType[]
  fuels: FuelType[]
  priceBand: PriceBand
  minYear: number | null
  maxKm: number | null
  sort: SortKey
}

export function createDefaultFilters(): VehicleFilters {
  return {
    query: '',
    brands: [],
    bodies: [],
    fuels: [],
    priceBand: 'all',
    minYear: null,
    maxKm: null,
    sort: 'relevance',
  }
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function filterVehicles(list: Vehicle[], filters: VehicleFilters): Vehicle[] {
  const query = normalizeText(filters.query)
  const band = PRICE_BANDS.find((candidate) => candidate.value === filters.priceBand)

  return list.filter((vehicle) => {
    if (query) {
      const haystack = normalizeText(
        [vehicle.brand, vehicle.model, vehicle.version, vehicle.color, vehicle.body].join(' '),
      )
      if (!haystack.includes(query)) return false
    }

    if (filters.brands.length > 0 && !filters.brands.includes(vehicle.brand)) return false
    if (filters.bodies.length > 0 && !filters.bodies.includes(vehicle.body)) return false
    if (filters.fuels.length > 0 && !filters.fuels.includes(vehicle.fuel)) return false

    if (band && band.value !== 'all') {
      if (vehicle.price < band.min || vehicle.price > band.max) return false
    }

    if (filters.minYear !== null && vehicle.year < filters.minYear) return false
    if (filters.maxKm !== null && vehicle.km > filters.maxKm) return false

    return true
  })
}

export function sortVehicles(list: Vehicle[], sort: SortKey): Vehicle[] {
  const sorted = [...list]

  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'year-desc':
      return sorted.sort((a, b) => b.year - a.year || a.km - b.km)
    case 'km-asc':
      return sorted.sort((a, b) => a.km - b.km)
    case 'relevance':
    default:
      return sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.arrival.localeCompare(a.arrival) ||
          b.price - a.price,
      )
  }
}

export function queryVehicles(list: Vehicle[], filters: VehicleFilters): Vehicle[] {
  return sortVehicles(filterVehicles(list, filters), filters.sort)
}

export interface FilterOptions {
  brands: string[]
  bodies: BodyType[]
  fuels: FuelType[]
  years: number[]
}

export function getFilterOptions(list: Vehicle[]): FilterOptions {
  const brands = [...new Set(list.map((vehicle) => vehicle.brand))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  )
  const bodySet = new Set(list.map((vehicle) => vehicle.body))
  const fuelSet = new Set(list.map((vehicle) => vehicle.fuel))
  const years = [...new Set(list.map((vehicle) => vehicle.year))].sort((a, b) => b - a)

  return {
    brands,
    bodies: BODY_TYPES.filter((body) => bodySet.has(body)),
    fuels: FUEL_TYPES.filter((fuel) => fuelSet.has(fuel)),
    years,
  }
}

export function countActiveFilters(filters: VehicleFilters): number {
  return (
    filters.brands.length +
    filters.bodies.length +
    filters.fuels.length +
    (filters.priceBand !== 'all' ? 1 : 0) +
    (filters.minYear !== null ? 1 : 0) +
    (filters.maxKm !== null ? 1 : 0)
  )
}

export function hasActiveFilters(filters: VehicleFilters): boolean {
  return filters.query.trim().length > 0 || countActiveFilters(filters) > 0
}

function parsePositiveInteger(value: string | null): number | null {
  if (!value) return null
  const parsed = Number.parseInt(value, 10)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

function unique<T>(values: T[]): T[] {
  return [...new Set(values)]
}

const BODY_SET = new Set<string>(BODY_TYPES)
const FUEL_SET = new Set<string>(FUEL_TYPES)

function isBodyType(value: string): value is BodyType {
  return BODY_SET.has(value)
}

function isFuelType(value: string): value is FuelType {
  return FUEL_SET.has(value)
}

export function filtersToSearchParams(filters: VehicleFilters): URLSearchParams {
  const params = new URLSearchParams()

  if (filters.query.trim()) params.set('q', filters.query.trim())
  for (const brand of filters.brands) params.append('marca', brand)
  for (const body of filters.bodies) params.append('corpo', body)
  for (const fuel of filters.fuels) params.append('combustivel', fuel)
  if (filters.priceBand !== 'all') params.set('preco', filters.priceBand)
  if (filters.minYear !== null) params.set('ano', String(filters.minYear))
  if (filters.maxKm !== null) params.set('km', String(filters.maxKm))
  if (filters.sort !== 'relevance') params.set('ordem', filters.sort)

  return params
}

export function filtersFromSearchParams(params: URLSearchParams): VehicleFilters {
  const price = params.get('preco')
  const sort = params.get('ordem')

  return {
    query: params.get('q') ?? '',
    brands: unique(params.getAll('marca').filter(Boolean)),
    bodies: unique(params.getAll('corpo').filter(isBodyType)),
    fuels: unique(params.getAll('combustivel').filter(isFuelType)),
    priceBand: PRICE_BANDS.some((band) => band.value === price) ? (price as PriceBand) : 'all',
    minYear: parsePositiveInteger(params.get('ano')),
    maxKm: parsePositiveInteger(params.get('km')),
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? (sort as SortKey) : 'relevance',
  }
}
