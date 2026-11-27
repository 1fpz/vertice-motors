import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ToastProvider } from '@/context/ToastContext'
import { FavoritesProvider } from '@/context/FavoritesContext'
import { CompareProvider } from '@/context/CompareContext'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat'
import { CompareTray } from '@/components/vehicle/CompareTray'
import { ScrollToTop, RouteAnnouncer } from '@/components/layout/ScrollToTop'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { PageLoader } from '@/components/ui/PageLoader'

const HomePage = lazy(() => import('@/pages/HomePage'))
const InventoryPage = lazy(() => import('@/pages/InventoryPage'))
const VehiclePage = lazy(() => import('@/pages/VehiclePage'))
const FinancingPage = lazy(() => import('@/pages/FinancingPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const TradeInPage = lazy(() => import('@/pages/TradeInPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function AppFrame() {
  const location = useLocation()

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollToTop />
      <RouteAnnouncer />
      <Header />
      <main id="conteudo">
        <ErrorBoundary key={location.pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/estoque" element={<InventoryPage />} />
              <Route path="/estoque/:slug" element={<VehiclePage />} />
              <Route path="/financiamento" element={<FinancingPage />} />
              <Route path="/venda-seu-carro" element={<TradeInPage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/contato" element={<ContactPage />} />
              <Route path="/favoritos" element={<FavoritesPage />} />
              <Route path="/privacidade" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <WhatsAppFloat />
      <CompareTray />
    </>
  )
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export function App() {
  return (
    <BrowserRouter basename={BASE_PATH}>
      <ToastProvider>
        <FavoritesProvider>
          <CompareProvider>
            <AppFrame />
          </CompareProvider>
        </FavoritesProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}
