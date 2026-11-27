import { SITE, fullAddress } from '@/config/site'
import type { Vehicle } from '@/types/vehicle'

export function autoDealerSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og-cover.jpg`,
    telephone: `+${SITE.whatsappNumber}`,
    email: SITE.email,
    priceRange: 'R$ 500.000 - R$ 4.000.000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.coordinates.lat,
      longitude: SITE.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '14:00',
      },
    ],
    areaServed: {
      '@type': 'City',
      name: 'São Paulo',
    },
  }
}

export function vehicleSchemaOrg(vehicle: Vehicle): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${vehicle.brand} ${vehicle.model} ${vehicle.version}`,
    description: vehicle.summary,
    url: `${SITE.url}/estoque/${vehicle.slug}`,
    image: vehicle.images.map((image) => `${SITE.url}/media/${image.base}-1120.webp`),
    brand: {
      '@type': 'Brand',
      name: vehicle.brand,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    bodyType: vehicle.body,
    color: vehicle.color,
    fuelType: vehicle.fuel,
    vehicleTransmission: vehicle.transmission,
    drivetrain: vehicle.drivetrain,
    numberOfDoors: vehicle.doors,
    seatingCapacity: vehicle.seats,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: vehicle.km,
      unitCode: 'KMT',
    },
    vehicleEngine: {
      '@type': 'EngineSpecification',
      engineType: vehicle.engine,
    },
    speed: {
      '@type': 'QuantitativeValue',
      value: vehicle.topSpeed,
      unitCode: 'KMH',
    },
    accelerationTime: {
      '@type': 'QuantitativeValue',
      value: vehicle.acceleration,
      unitCode: 'SEC',
    },
    offers: {
      '@type': 'Offer',
      price: vehicle.price,
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      url: `${SITE.url}/estoque/${vehicle.slug}`,
      seller: {
        '@type': 'AutoDealer',
        name: SITE.name,
        address: fullAddress,
      },
    },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  }
}

export function faqSchema(items: { question: string; answer: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
