import { useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Zap, Battery, Sun, Award, ChevronRight } from 'lucide-react'
import { vehicleApi, statsApi } from '@/utils/api'
import VehicleCard from '@/components/inventory/VehicleCard'
import { useLang } from '@/store/LangContext'

/* ── Stagger animation helper ── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

/* ── Marquee strip data ── */
const marqueeItems = [
  'ZERO EMISSIONS', 'INSTANT TORQUE', 'OFF-GRID FREEDOM',
  'SOLAR POWERED', 'MADE IN GERMANY', 'ELECTRIC FUTURE',
  'ZERO EMISSIONS', 'INSTANT TORQUE', 'OFF-GRID FREEDOM',
  'SOLAR POWERED', 'MADE IN GERMANY', 'ELECTRIC FUTURE',
]

export default function Home() {
  const { t } = useLang()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY       = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const { data: featured } = useQuery({ queryKey: ['featured'], queryFn: vehicleApi.getFeatured })
  const { data: stats }    = useQuery({ queryKey: ['stats'],    queryFn: statsApi.get })

  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ════════════════════════════════
          HERO — full-screen cinematic
      ════════════════════════════════ */}
      <section ref={heroRef} className="relative h-screen min-h-[680px] flex items-center overflow-hidden">

        {/* Parallax background image */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=85"
            alt="Electric motorcycle"
            className="w-full h-full object-cover object-center"
          />
          {/* Multi-layer dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-ink-950/30" />
        </motion.div>

        {/* Decorative vertical rule */}
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-700/30 to-transparent hidden lg:block" />

        {/* Floating vertical tag */}
        <div className="absolute left-[9%] top-1/2 -translate-y-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3">
          <div className="writing-vertical font-mono text-[9px] text-gold-600 tracking-[0.4em] uppercase">{t('hero_tag')}</div>
          <div className="w-px h-16 bg-gradient-to-b from-gold-600/50 to-transparent" />
        </div>

        {/* Main hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full"
        >
          <motion.div variants={stagger} initial="hidden" animate="show">

            {/* Eyebrow */}
            <motion.div variants={item} className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold-500" />
              <span className="eyebrow">{t('hero_tag')}</span>
            </motion.div>

            {/* Giant headline — editorial stacked layout */}
            <div className="overflow-hidden">
              <motion.div variants={item}>
                <h1 className="font-display font-light text-[14vw] sm:text-[11vw] lg:text-[9vw] xl:text-[8vw]
                               leading-[0.85] text-cream tracking-tight">
                  {t('hero_line1')}
                </h1>
              </motion.div>
              <motion.div variants={item} className="flex items-end gap-4">
                <h1 className="font-display italic font-light text-[14vw] sm:text-[11vw] lg:text-[9vw] xl:text-[8vw]
                               leading-[0.85] gold-text tracking-tight">
                  {t('hero_line2')}
                </h1>
              </motion.div>
              <motion.div variants={item} className="flex items-center gap-6">
                <h1 className="font-display font-light text-[14vw] sm:text-[11vw] lg:text-[9vw] xl:text-[8vw]
                               leading-[0.85] text-cream tracking-tight">
                  {t('hero_line3')}
                </h1>
                {/* Inline stat pill */}
                <div className="hidden sm:flex flex-col gap-1 border-l border-gold-700/40 pl-5 mb-3">
                  <span className="font-mono text-gold-500 text-3xl font-medium">{stats?.inventory?.available ?? '10'}+</span>
                  <span className="font-mono text-ink-500 text-[10px] uppercase tracking-widest">{t('stat_available')}</span>
                </div>
              </motion.div>
              <motion.div variants={item}>
                <h1 className="font-display font-light text-[14vw] sm:text-[11vw] lg:text-[9vw] xl:text-[8vw]
                               leading-[0.85] text-ink-600 tracking-tight">
                  {t('hero_line4')}
                </h1>
              </motion.div>
            </div>

            {/* Sub + CTA row */}
            <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl">
              <p className="text-ink-400 text-base leading-relaxed max-w-xs font-body font-light">
                {t('hero_sub')}
              </p>
              <div className="flex gap-3 shrink-0">
                <Link to="/inventory" className="btn-gold">
                  {t('hero_btn_all')}
                  <ArrowRight size={15} />
                </Link>
                <Link to="/inventory?type=MOTORCYCLE" className="btn-outline">
                  {t('hero_btn_moto')}
                </Link>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 right-8 lg:right-12 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-14 bg-gradient-to-b from-transparent to-gold-500" />
          <span className="writing-vertical font-mono text-[9px] text-ink-500 tracking-[0.3em] uppercase">Scroll</span>
        </div>

        {/* Bottom stat strip */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-0 border-t border-ink-800/50">
              {[
                { val: `${stats?.inventory?.available ?? '10'}`,   label: t('stat_available'), icon: Zap },
                { val: '450 km',                                    label: t('stat_range'),     icon: Battery },
                { val: '490 W',                                     label: t('stat_solar'),     icon: Sun },
                { val: '340+',                                      label: t('stat_clients'),   icon: Award },
              ].map((s, i) => (
                <div key={s.label}
                  className="flex items-center gap-3 px-5 py-4 border-r border-ink-800/50 first:pl-0 last:border-r-0">
                  <s.icon size={14} className="text-gold-500 shrink-0" />
                  <div>
                    <div className="font-mono text-cream font-medium text-sm">{s.val}</div>
                    <div className="font-mono text-ink-600 text-[9px] uppercase tracking-widest">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          MARQUEE TICKER
      ════════════════════════════════ */}
      <div className="py-4 bg-gold-500 overflow-hidden">
        <div className="flex gap-0 animate-marquee whitespace-nowrap">
          {marqueeItems.map((txt, i) => (
            <span key={i} className="inline-flex items-center gap-5 px-5 font-headline font-semibold text-xs tracking-[0.25em] uppercase text-ink-950">
              {txt}
              <span className="w-1 h-1 rounded-full bg-ink-950/40 inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          CATEGORY SPLIT — editorial grid
      ════════════════════════════════ */}
      <section className="py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Section header */}
          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.7 }}
            className="flex items-end justify-between mb-16">
            <div>
              <span className="eyebrow block mb-3">{t('cat_label')}</span>
              <h2 className="font-display text-5xl sm:text-6xl font-light text-cream leading-tight">
                {t('cat_heading').split('.')[0]}.<br />
                <em className="gold-text">{t('cat_heading').split('.')[1]?.trim()}</em>
              </h2>
            </div>
            <span className="gold-line w-24 hidden lg:block mb-4" />
          </motion.div>

          {/* Two-column editorial cards */}
          <div className="grid lg:grid-cols-2 gap-px bg-ink-800/30">
            {[
              {
                type: 'MOTORCYCLE',
                href: '/inventory?type=MOTORCYCLE',
                title: t('cat_moto_title'),
                sub: t('cat_moto_sub'),
                count: stats?.byType?.motorcycles ?? 6,
                metrics: ['240 km/h', '450 km', 'ab €5.490'],
                img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&q=80',
              },
              {
                type: 'CAMPERVAN',
                href: '/inventory?type=CAMPERVAN',
                title: t('cat_camp_title'),
                sub: t('cat_camp_sub'),
                count: stats?.byType?.campervans ?? 6,
                metrics: ['800W Solar', '450 km', 'ab €74.995'],
                img: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1000&q=80',
              }
            ].map((cat, i) => (
              <motion.div key={cat.type}
                initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.7, delay: i*0.15 }}
              >
                <Link to={cat.href} className="group relative block overflow-hidden aspect-[4/3] bg-ink-900">
                  <img src={cat.img} alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:opacity-80 group-hover:scale-105" />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/40 to-transparent" />

                  {/* Count badge top-right */}
                  <div className="absolute top-5 right-5 font-mono text-xs text-gold-400 bg-ink-950/70 border border-gold-700/30 px-3 py-1.5 backdrop-blur-sm">
                    {cat.count} {cat.count === 1 ? 'Modell' : 'Modelle'}
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="font-display text-3xl sm:text-4xl font-light text-cream mb-2 leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-ink-400 text-sm mb-6 font-body">{cat.sub}</p>

                    {/* Metric pills */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {cat.metrics.map(m => (
                          <span key={m} className="font-mono text-[10px] text-gold-400 border border-gold-700/40 px-2.5 py-1">
                            {m}
                          </span>
                        ))}
                      </div>
                      <div className="w-9 h-9 border border-gold-500 flex items-center justify-center
                                      group-hover:bg-gold-500 transition-all duration-300">
                        <ChevronRight size={16} className="text-gold-400 group-hover:text-ink-950 transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FEATURED VEHICLES
      ════════════════════════════════ */}
      {featured && featured.length > 0 && (
        <section className="py-24 lg:py-32 bg-ink-900/30 relative overflow-hidden">
          {/* Decorative large background number */}
          <div className="absolute top-0 right-0 font-display text-[22vw] leading-none
                          text-ink-900/40 select-none pointer-events-none translate-x-12 -translate-y-4">
            01
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex items-end justify-between mb-14">
              <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ duration:0.7 }}>
                <span className="eyebrow block mb-3">{t('feat_label')}</span>
                <h2 className="font-display text-5xl sm:text-6xl font-light text-cream">
                  {t('feat_heading')}
                </h2>
              </motion.div>
              <Link to="/inventory" className="btn-ghost hidden sm:flex pb-2 border-b border-ink-700 hover:border-gold-500">
                {t('feat_all')} <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {featured.map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}
            </div>

            <div className="flex justify-center mt-8 sm:hidden">
              <Link to="/inventory" className="btn-outline">{t('feat_all')} <ArrowRight size={14} /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════
          IMMERSIVE SPLIT — solar campervan
      ════════════════════════════════ */}
      <section className="relative min-h-[560px] flex overflow-hidden">
        {/* Image half */}
        <div className="absolute inset-0 lg:right-1/2">
          <img src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80"
            alt="Solar campervan" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink-950 lg:to-ink-950 hidden lg:block" />
          <div className="absolute inset-0 bg-ink-950/70 lg:hidden" />
        </div>

        {/* Text half */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full
                        flex items-center justify-end py-20 lg:py-28">
          <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:0.8 }}
            className="lg:w-1/2 lg:pl-16">
            <span className="eyebrow block mb-4">{t('cat_camp_title')}</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-cream leading-tight mb-6">
              {t('cat_camp_sub').split('.')[0]}.<br />
              <em className="gold-text">{t('cat_camp_sub').split('.').slice(1).join('.').trim()}</em>
            </h2>
            <p className="text-ink-400 leading-relaxed mb-8 max-w-md font-light">
              {t('hero_sub')}
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/inventory?type=CAMPERVAN" className="btn-gold">
                {t('cat_camp_title')} <ArrowRight size={15} />
              </Link>
              <div className="flex items-center gap-2 border-l border-ink-700 pl-4">
                <Sun size={16} className="text-gold-500" />
                <span className="font-mono text-xs text-ink-400">Bis 800W Solar</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════
          WHY VOLTHAUS — minimal grid
      ════════════════════════════════ */}
      <section className="py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.7 }}
            className="mb-16 max-w-2xl">
            <span className="eyebrow block mb-4">{t('why_label')}</span>
            <h2 className="font-display text-5xl sm:text-6xl font-light text-cream leading-tight text-balance">
              {t('why_heading')}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-800/20">
            {[
              { n:'01', title: t('why_1_title'), desc: t('why_1_desc') },
              { n:'02', title: t('why_2_title'), desc: t('why_2_desc') },
              { n:'03', title: t('why_3_title'), desc: t('why_3_desc') },
              { n:'04', title: t('why_4_title'), desc: t('why_4_desc') },
              { n:'05', title: t('why_5_title'), desc: t('why_5_desc') },
              { n:'06', title: t('why_6_title'), desc: t('why_6_desc') },
            ].map((w, i) => (
              <motion.div key={w.n}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.5, delay: i*0.07 }}
                className="group p-8 bg-ink-950 border border-ink-800/0 hover:border-gold-700/30
                           transition-all duration-400"
              >
                <div className="font-mono text-[10px] text-gold-700 tracking-widest mb-4">{w.n}</div>
                <h3 className="font-headline font-semibold text-cream text-lg mb-3 group-hover:text-gold-300 transition-colors">
                  {w.title}
                </h3>
                <p className="text-ink-500 text-sm leading-relaxed font-light">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FINAL CTA — dramatic full bleed
      ════════════════════════════════ */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1800&q=70"
            alt="Campervan freedom" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/60 to-ink-950" />
        </div>

        {/* Gold line accent */}
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.8 }}
            className="max-w-3xl">
            <span className="eyebrow block mb-5">{t('cat_label')}</span>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light text-cream leading-tight mb-6">
              {t('cta_heading')}
            </h2>
            <p className="text-ink-400 text-lg mb-10 font-light max-w-xl">{t('cta_sub')}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/inventory" className="btn-gold text-base px-10 py-4">
                {t('cta_btn')} <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-outline text-base px-10 py-4">
                {t('nav_about')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
