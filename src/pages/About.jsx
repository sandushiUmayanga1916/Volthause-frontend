import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, Leaf, Award, MapPin, Clock, ArrowRight } from 'lucide-react'
import { useLang } from '@/store/LangContext'

export default function About() {
  const { t } = useLang()
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

        {/* Hero text */}
        <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.8 }} className="max-w-3xl mb-24">
          <span className="eyebrow block mb-5">{t('about_label')}</span>
          <h1 className="font-display text-6xl sm:text-7xl font-light text-cream leading-[0.9] mb-8">
            {t('about_h1a')}<br />
            <em className="gold-text">{t('about_h1b')}</em>
          </h1>
          <div className="w-16 h-px bg-gold-600 mb-8" />
          <p className="text-ink-400 text-lg leading-relaxed font-light">{t('about_intro')}</p>
        </motion.div>

        {/* Values grid */}
        <div className="grid md:grid-cols-3 gap-px bg-ink-800/20 mb-24">
          {[
            { icon: Zap,   title: t('about_v1_title'), desc: t('about_v1_desc') },
            { icon: Leaf,  title: t('about_v2_title'), desc: t('about_v2_desc') },
            { icon: Award, title: t('about_v3_title'), desc: t('about_v3_desc') },
          ].map((v, i) => (
            <motion.div key={v.title}
              initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.6, delay:0.2 + i*0.12 }}
              className="group p-10 bg-ink-950 hover:bg-ink-900/50 transition-colors duration-300">
              <div className="w-10 h-10 border border-gold-700/30 flex items-center justify-center mb-6
                              group-hover:border-gold-500/60 transition-colors">
                <v.icon size={18} className="text-gold-500" />
              </div>
              <h3 className="font-headline font-semibold text-cream text-xl mb-3">{v.title}</h3>
              <p className="text-ink-500 text-sm leading-relaxed font-light">{v.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Showroom CTA */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.7 }}
          className="relative overflow-hidden border border-ink-800 p-10 md:p-16 flex flex-col md:flex-row gap-10 items-start md:items-center">

          {/* Gold accent line */}
          <div className="absolute top-0 left-0 w-24 h-px bg-gold-500" />

          <div className="flex-1">
            <span className="eyebrow block mb-4">{t('about_showroom_label')}</span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-cream mb-6 leading-tight">
              {t('about_showroom_h2')}
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-ink-400 text-sm font-light">
                <MapPin size={14} className="text-gold-600 shrink-0" />
                Kurfürstendamm 15, 10719 Berlin
              </div>
              <div className="flex items-center gap-3 text-ink-400 text-sm font-light">
                <Clock size={14} className="text-gold-600 shrink-0" />
                {t('about_hours')}
              </div>
            </div>
          </div>

          <Link to="/inventory" className="btn-gold text-sm px-8 py-4 shrink-0">
            {t('about_cta')} <ArrowRight size={15} />
          </Link>
        </motion.div>

      </div>
    </div>
  )
}
