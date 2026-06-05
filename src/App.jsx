import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Home from '@/pages/Home'
import Inventory from '@/pages/Inventory'
import VehicleDetail from '@/pages/VehicleDetail'
import About from '@/pages/About'
import { useLang } from '@/store/LangContext'

function NotFound() {
  const { t } = useLang()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 pt-20 px-6">
      <div className="font-display text-[15vw] text-ink-900 leading-none select-none">404</div>
      <div className="text-center">
        <h2 className="font-headline font-semibold text-2xl text-cream mb-2">{t('not_found')}</h2>
        <p className="text-ink-500 mb-8 font-light">{t('not_found_sub')}</p>
        <a href="/" className="btn-gold">{t('not_found_home')}</a>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes location={location} key={location.pathname}>
          <Route path="/"            element={<Home />} />
          <Route path="/inventory"   element={<Inventory />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="/about"       element={<About />} />
          <Route path="*"            element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
