import rawVehicles from '@/data/vehicles.json'
import { vehicleListSchema, type Vehicle } from '@/types/vehicle'

export const vehicles: Vehicle[] = vehicleListSchema.parse(rawVehicles)

const bySlug = new Map(vehicles.map((vehicle) => [vehicle.slug, vehicle]))
const byId = new Map(vehicles.map((vehicle) => [vehicle.id, vehicle]))

export function getVehicleBySlug(slug: string | undefined): Vehicle | undefined {
  return slug ? bySlug.get(slug) : undefined
}

export function getVehicleById(id: string): Vehicle | undefined {
  return byId.get(id)
}

export const featuredVehicles = vehicles.filter((vehicle) => vehicle.featured)

export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  const sameBody = vehicles.filter(
    (candidate) => candidate.id !== vehicle.id && candidate.body === vehicle.body,
  )
  const sameBrand = vehicles.filter(
    (candidate) =>
      candidate.id !== vehicle.id &&
      candidate.brand === vehicle.brand &&
      candidate.body !== vehicle.body,
  )
  const remaining = vehicles.filter(
    (candidate) =>
      candidate.id !== vehicle.id &&
      candidate.body !== vehicle.body &&
      candidate.brand !== vehicle.brand,
  )

  return [...sameBody, ...sameBrand, ...remaining].slice(0, limit)
}
