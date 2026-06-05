import { Link } from 'react-router-dom'
import { Zap, MapPin, Phone, Mail, Instagram, Linkedin, Twitter } from 'lucide-react'
import { useLang } from '@/store/LangContext'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-ink-950 border-t border-ink-800/40 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-gold-500 flex items-center justify-center">
                <Zap size={15} className="text-ink-950 fill-ink-950" />
              </div>
              <span className="font-headline font-bold text-xl tracking-[0.15em] text-cream uppercase">VoltHaus</span>
            </Link>
            <p className="text-ink-500 text-sm leading-relaxed max-w-sm mb-6 font-light">{t('footer_desc')}</p>
            <div className="flex gap-2.5">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-8 h-8 border border-ink-700 flex items-center justify-center text-ink-500 hover:text-gold-400 hover:border-gold-700/50 transition-all duration-200">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink-600 mb-5">{t('footer_vehicles')}</h4>
            <ul className="space-y-3">
              {[
                [t('footer_all_moto'), '/inventory?type=MOTORCYCLE'],
                [t('footer_all_camp'), '/inventory?type=CAMPERVAN'],
                [t('footer_new'), '/inventory?sortBy=createdAt'],
                [t('footer_deals'), '/inventory?maxPrice=20000'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="font-body text-sm text-ink-500 hover:text-gold-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink-600 mb-5">{t('footer_contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-ink-500 text-sm">
                <MapPin size={13} className="text-gold-600 mt-0.5 shrink-0" />
                Kurfürstendamm 15, 10719 Berlin
              </li>
              <li className="flex items-center gap-2.5 text-ink-500 text-sm">
                <Phone size={13} className="text-gold-600 shrink-0" />+49 30 1234 5678
              </li>
              <li className="flex items-center gap-2.5 text-ink-500 text-sm">
                <Mail size={13} className="text-gold-600 shrink-0" />info@volthaus.de
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-ink-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[9px] text-ink-700 uppercase tracking-widest">
            © 2026 VoltHaus GmbH · {t('footer_rights')}
          </p>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-ink-700 uppercase tracking-widest">
            <span>{t('footer_tagline')}</span>
            <Zap size={10} className="text-gold-700 fill-gold-700" />
            <span>{t('footer_tagline2')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
