import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { useLang } from '@/store/LangContext'

import logo from "../../assets/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { lang, t, setLang } = useLang()

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  const links = [
    { label: t('nav_motorcycles'), href: '/inventory?type=MOTORCYCLE' },
    { label: t('nav_campervans'), href: '/inventory?type=CAMPERVAN' },
    { label: t('nav_inventory'), href: '/inventory' },
    { label: t('nav_about'), href: '/about' },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled ? 'glass-dark shadow-[0_4px_40px_rgba(0,0,0,0.6)]' : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={logo}
                alt="VoltHaus Logo"
                className="w-10 h-10 object-contain transition-shadow duration-300 group-hover:drop-shadow-[0_0_20px_rgba(212,160,23,0.5)]"
              />

              <div className="flex flex-col leading-none">
                <span className="font-headline font-800 text-xl tracking-[0.15em] text-cream uppercase">
                  VoltHaus
                </span>
                <span className="font-mono text-[8px] text-gold-500 tracking-[0.35em] uppercase">
                  Electric Vehicles
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {links.map(link => (
                <Link key={link.href} to={link.href}
                  className={clsx(
                    'px-4 py-2 font-headline text-sm tracking-wide transition-all duration-200',
                    pathname === link.href.split('?')[0]
                      ? 'text-gold-400'
                      : 'text-ink-400 hover:text-cream'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: lang switcher + CTA */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language toggle */}
              <div className="flex items-center border border-ink-700 overflow-hidden">
                {['de', 'en'].map((l) => (
                  <button key={l} onClick={() => setLang(l)}
                    className={clsx(
                      'px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all duration-200',
                      lang === l
                        ? 'bg-gold-500 text-ink-950 font-semibold'
                        : 'text-ink-500 hover:text-ink-200'
                    )}>
                    {l}
                  </button>
                ))}
              </div>
              <Link to="/inventory" className="btn-gold text-sm py-2.5 px-5">
                {t('nav_cta')}
              </Link>
            </div>

            {/* Mobile: lang + hamburger */}
            <div className="flex items-center gap-3 md:hidden">
              <div className="flex items-center border border-ink-700">
                {['de', 'en'].map((l) => (
                  <button key={l} onClick={() => setLang(l)}
                    className={clsx(
                      'px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all',
                      lang === l ? 'bg-gold-500 text-ink-950' : 'text-ink-500'
                    )}>
                    {l}
                  </button>
                ))}
              </div>
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-ink-400 hover:text-cream transition-colors">
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-ink-950/80 backdrop-blur-sm z-40 md:hidden" />
            <motion.nav
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-ink-900 border-l border-ink-800 p-8 pt-24 flex flex-col gap-1 md:hidden"
            >
              {links.map((link, i) => (
                <motion.div key={link.href}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}>
                  <Link to={link.href}
                    className="block py-3 font-headline text-lg tracking-wide text-ink-300 hover:text-gold-400 border-b border-ink-800 transition-colors">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-6">
                <Link to="/inventory" className="btn-gold w-full justify-center">{t('nav_cta')}</Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
