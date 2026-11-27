import { describe, expect, it } from 'vitest'
import {
  createDefaultFilters,
  filterVehicles,
  filtersFromSearchParams,
  filtersToSearchParams,
  getFilterOptions,
  queryVehicles,
  sortVehicles,
} from './filters'
import { vehicles } from '@/data/vehicles'
import type { VehicleFilters } from './filters'

function filters(overrides: Partial<VehicleFilters> = {}): VehicleFilters {
  return { ...createDefaultFilters(), ...overrides }
}

describe('filterVehicles', () => {
  it('busca sem diferenciar acentos ou maiúsculas', () => {
    expect(filterVehicles(vehicles, filters({ query: 'huracan' }))).toHaveLength(1)
    expect(filterVehicles(vehicles, filters({ query: 'HURACÁN' }))).toHaveLength(1)
    expect(filterVehicles(vehicles, filters({ query: 'sportback' }))[0]?.brand).toBe('Audi')
  })

  it('combina marca, carroceria e combustível', () => {
    const result = filterVehicles(
      vehicles,
      filters({ brands: ['BMW'], bodies: ['Cupê'], fuels: ['Gasolina'] }),
    )
    expect(result.map((vehicle) => vehicle.model)).toEqual(['M4 Competition'])
  })

  it('filtra por faixa de preço', () => {
    const upTo700 = filterVehicles(vehicles, filters({ priceBand: 'up-to-700' }))
    expect(upTo700.every((vehicle) => vehicle.price <= 700_000)).toBe(true)
    expect(upTo700.length).toBeGreaterThan(0)

    const above2000 = filterVehicles(vehicles, filters({ priceBand: 'above-2000' }))
    expect(above2000.every((vehicle) => vehicle.price > 2_000_000)).toBe(true)
  })

  it('filtra por ano mínimo e quilometragem máxima', () => {
    const result = filterVehicles(vehicles, filters({ minYear: 2023, maxKm: 20_000 }))
    expect(result.every((vehicle) => vehicle.year >= 2023 && vehicle.km <= 20_000)).toBe(true)
  })

  it('retorna lista vazia quando nada corresponde', () => {
    expect(filterVehicles(vehicles, filters({ query: 'fiat 147' }))).toHaveLength(0)
  })
})

describe('sortVehicles', () => {
  it('ordena por preço crescente e decrescente', () => {
    const asc = sortVehicles(vehicles, 'price-asc')
    const desc = sortVehicles(vehicles, 'price-desc')
    expect(asc[0]?.price).toBeLessThanOrEqual(asc[1]?.price ?? Infinity)
    expect(desc[0]?.price).toBeGreaterThanOrEqual(desc[1]?.price ?? 0)
  })

  it('ordena por ano e quilometragem', () => {
    const byYear = sortVehicles(vehicles, 'year-desc')
    expect(byYear[0]?.year).toBeGreaterThanOrEqual(byYear[1]?.year ?? 0)

    const byKm = sortVehicles(vehicles, 'km-asc')
    expect(byKm[0]?.km).toBeLessThanOrEqual(byKm[1]?.km ?? Infinity)
  })

  it('não altera o array original', () => {
    const original = [...vehicles]
    sortVehicles(vehicles, 'price-asc')
    expect(vehicles).toEqual(original)
  })
})

describe('queryVehicles', () => {
  it('filtra e ordena no mesmo passo', () => {
    const result = queryVehicles(vehicles, filters({ bodies: ['Cupê'], sort: 'price-asc' }))
    expect(result.length).toBeGreaterThan(1)
    expect(result.every((vehicle) => vehicle.body === 'Cupê')).toBe(true)
    expect(result[0]?.price).toBeLessThanOrEqual(result[1]?.price ?? Infinity)
  })
})

describe('parâmetros de URL', () => {
  it('faz ida e volta preservando os filtros', () => {
    const original = filters({
      query: 'amg',
      brands: ['Mercedes-AMG'],
      bodies: ['SUV'],
      fuels: ['Gasolina'],
      priceBand: '1000-to-2000',
      minYear: 2023,
      maxKm: 30_000,
      sort: 'price-desc',
    })

    const params = filtersToSearchParams(original)
    expect(params.get('q')).toBe('amg')
    expect(params.getAll('marca')).toEqual(['Mercedes-AMG'])
    expect(params.get('corpo')).toBe('SUV')

    expect(filtersFromSearchParams(params)).toEqual(original)
  })

  it('ignora valores inválidos', () => {
    const params = new URLSearchParams(
      'corpo=navio&combustivel=diesel&preco=grátis&ano=x&ordem=aleatoria',
    )
    expect(filtersFromSearchParams(params)).toEqual(createDefaultFilters())
  })

  it('omite parâmetros padrão', () => {
    const params = filtersToSearchParams(createDefaultFilters())
    expect(params.toString()).toBe('')
  })
})

describe('getFilterOptions', () => {
  it('lista marcas ordenadas e opções existentes', () => {
    const options = getFilterOptions(vehicles)
    expect(options.brands).toContain('Audi')
    expect(options.brands).toContain('Porsche')
    expect(options.brands).toEqual([...options.brands].sort((a, b) => a.localeCompare(b, 'pt-BR')))
    expect(options.fuels).toContain('Híbrido')
    expect(options.years[0]).toBeGreaterThanOrEqual(options.years.at(-1) ?? 0)
  })
})
