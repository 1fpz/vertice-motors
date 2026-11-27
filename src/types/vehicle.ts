import { z } from 'zod'

export const BODY_TYPES = ['Sedã', 'Cupê', 'SUV', 'Avant', 'Sportback', 'Conversível'] as const
export const FUEL_TYPES = ['Gasolina', 'Híbrido'] as const
export const TRANSMISSIONS = ['Automático', 'Automático de dupla embreagem', 'Manual'] as const
export const DRIVETRAINS = ['Traseira', 'Integral', 'Dianteira'] as const
export const BADGES = ['Destaque', 'Recém-chegado', 'Última unidade', 'Coleção'] as const

export type BodyType = (typeof BODY_TYPES)[number]
export type FuelType = (typeof FUEL_TYPES)[number]
export type Transmission = (typeof TRANSMISSIONS)[number]
export type Drivetrain = (typeof DRIVETRAINS)[number]
export type VehicleBadge = (typeof BADGES)[number]

const vehicleImageSchema = z.object({
  base: z.string().min(1),
  alt: z.string().min(1),
})

export const vehicleSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  brand: z.string().min(1),
  model: z.string().min(1),
  version: z.string().min(1),
  year: z.number().int().min(1950).max(2030),
  modelYear: z.number().int().min(1950).max(2030),
  price: z.number().positive(),
  km: z.number().int().nonnegative(),
  body: z.enum(BODY_TYPES),
  fuel: z.enum(FUEL_TYPES),
  transmission: z.enum(TRANSMISSIONS),
  drivetrain: z.enum(DRIVETRAINS),
  color: z.string().min(1),
  engine: z.string().min(1),
  power: z.number().positive(),
  torque: z.number().positive(),
  acceleration: z.number().positive(),
  topSpeed: z.number().positive(),
  doors: z.number().int().min(2).max(5),
  seats: z.number().int().min(2).max(7),
  images: z.array(vehicleImageSchema).min(1),
  badges: z.array(z.enum(BADGES)),
  featured: z.boolean(),
  arrival: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string().min(1),
  description: z.array(z.string().min(1)).min(1),
  features: z.array(z.string().min(1)).min(1),
  warranty: z.string().min(1),
})

export const vehicleListSchema = z.array(vehicleSchema)

export type Vehicle = z.infer<typeof vehicleSchema>
export type VehicleImage = z.infer<typeof vehicleImageSchema>
