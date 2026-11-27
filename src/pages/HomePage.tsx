import { SITE } from '@/config/site'
import { usePageMeta } from '@/lib/seo'
import { autoDealerSchema } from '@/lib/schema-org'
import { Hero } from '@/components/home/Hero'
import { ProofStrip } from '@/components/home/ProofStrip'
import { FeaturedFleet } from '@/components/home/FeaturedFleet'
import { BrandMarquee } from '@/components/home/BrandMarquee'
import { Manifesto } from '@/components/home/Manifesto'
import { Process } from '@/components/home/Process'
import { FinanceTeaser } from '@/components/home/FinanceTeaser'
import { Testimonials } from '@/components/home/Testimonials'
import { VisitStrip } from '@/components/home/VisitStrip'

export default function HomePage() {
  usePageMeta({
    title: 'Vértice Motors — Carros de performance em São Paulo',
    description: SITE.description,
    path: '/',
    jsonLd: autoDealerSchema(),
  })

  return (
    <>
      <Hero />
      <ProofStrip />
      <FeaturedFleet />
      <BrandMarquee />
      <Manifesto />
      <Process />
      <FinanceTeaser />
      <Testimonials />
      <VisitStrip />
    </>
  )
}
