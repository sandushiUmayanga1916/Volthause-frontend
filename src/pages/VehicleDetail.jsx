import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, Zap, Gauge, Battery, Weight, ChevronLeft, ChevronRight, Check, MapPin, Phone, Calendar, Ruler, Users, Sun } from 'lucide-react'
import { vehicleApi } from '@/utils/api'
import { formatPrice, formatMileage } from '@/utils/format'
import InquiryForm from '@/components/inventory/InquiryForm'
import { useLang } from '@/store/LangContext'
import clsx from 'clsx'

const statusStyle = (s) => ({
  AVAILABLE: 'border-gold-700/50 text-gold-400',
  RESERVED:  'border-ink-600 text-ink-400',
  SOLD:      'border-red-800/50 text-red-500',
}[s] || '')

export default function VehicleDetail() {
  const { id } = useParams()
  const { t } = useLang()
  const [imgIndex, setImgIndex] = useState(0)
  const [tab, setTab] = useState('specs')

  const { data: vehicle, isLoading, isError } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.getById(id),
  })

  if (isLoading) return (
    <div className="min-h-screen pt-32 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border border-gold-700/30 flex items-center justify-center">
          <Zap size={18} className="text-gold-500 animate-pulse" />
        </div>
        <p className="font-mono text-[10px] text-ink-600 uppercase tracking-widest">Loading...</p>
      </div>
    </div>
  )

  if (isError || !vehicle) return (
    <div className="min-h-screen pt-32 flex flex-col items-center justify-center gap-4">
      <p className="text-ink-400">Vehicle not found.</p>
      <Link to="/inventory" className="btn-outline text-sm"><ArrowLeft size={13} /> {t('vehicle_back')}</Link>
    </div>
  )

  const images   = vehicle.images  || []
  const features = vehicle.features || []
  const isMoto   = vehicle.type === 'MOTORCYCLE'
  const statusKey = { AVAILABLE:'status_available', RESERVED:'status_reserved', SOLD:'status_sold' }[vehicle.status]

  const specGroups = isMoto
    ? [
        { label:t('vehicle_range'),    value: vehicle.rangeKm     ? `${vehicle.rangeKm} km`       : '—', icon:Zap },
        { label:t('vehicle_speed'),    value: vehicle.topSpeedKmh ? `${vehicle.topSpeedKmh} km/h` : '—', icon:Gauge },
        { label:t('vehicle_power'),    value: vehicle.powerKw     ? `${vehicle.powerKw} kW`       : '—', icon:Zap },
        { label:t('vehicle_torque'),   value: vehicle.torqueNm    ? `${vehicle.torqueNm} Nm`      : '—', icon:Gauge },
        { label:t('vehicle_battery'),  value: vehicle.batteryKwh  ? `${vehicle.batteryKwh} kWh`  : '—', icon:Battery },
        { label:t('vehicle_charging'), value: vehicle.chargingKw  ? `${vehicle.chargingKw} kW`   : '—', icon:Zap },
        { label:t('vehicle_weight'),   value: vehicle.weightKg    ? `${vehicle.weightKg} kg`      : '—', icon:Weight },
        { label:t('vehicle_seat'),     value: vehicle.seatHeightMm? `${vehicle.seatHeightMm} mm` : '—', icon:Ruler },
        { label:t('vehicle_abs'),      value: vehicle.abs ? '✓' : '✗',                                   icon:Check },
        { label:t('vehicle_year'),     value: vehicle.year,                                               icon:Calendar },
      ]
    : [
        { label:t('vehicle_range'),    value: vehicle.rangeKm      ? `${vehicle.rangeKm} km`        : '—', icon:Zap },
        { label:t('vehicle_solar'),    value: vehicle.solarPanelW  ? `${vehicle.solarPanelW} W`     : '—', icon:Sun },
        { label:t('vehicle_battery'),  value: vehicle.batteryKwh   ? `${vehicle.batteryKwh} kWh`   : '—', icon:Battery },
        { label:t('vehicle_charging'), value: vehicle.chargingKw   ? `${vehicle.chargingKw} kW`    : '—', icon:Zap },
        { label:t('vehicle_berths'),   value: vehicle.sleepingBerths ?? '—',                               icon:Users },
        { label:t('vehicle_water'),    value: vehicle.freshWaterL  ? `${vehicle.freshWaterL} L`    : '—', icon:Ruler },
        { label:t('vehicle_length'),   value: vehicle.lengthMm     ? `${(vehicle.lengthMm/1000).toFixed(2)} m` : '—', icon:Ruler },
        { label:t('vehicle_speed'),    value: vehicle.topSpeedKmh  ? `${vehicle.topSpeedKmh} km/h` : '—', icon:Gauge },
        { label:t('vehicle_weight'),   value: vehicle.weightKg     ? `${vehicle.weightKg} kg`      : '—', icon:Weight },
        { label:t('vehicle_year'),     value: vehicle.year,                                                icon:Calendar },
      ]

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <Link to="/inventory" className="btn-ghost mb-6 inline-flex text-xs uppercase tracking-widest font-mono border-b border-ink-800 hover:border-gold-600 pb-1">
          <ArrowLeft size={13} /> {t('vehicle_back')}
        </Link>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          {/* Left */}
          <div>
            {/* Gallery */}
            <div className="relative overflow-hidden bg-ink-900 aspect-[16/10] mb-3">
              {images.length > 0
                ? <motion.img key={imgIndex} src={images[imgIndex]} alt={`${vehicle.brand} ${vehicle.model}`}
                    initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.35 }}
                    className="w-full h-full object-cover" />
                : <div className="w-full h-full flex items-center justify-center text-8xl opacity-20">
                    {isMoto ? '🏍️' : '🚐'}
                  </div>
              }
              {images.length > 1 && (
                <>
                  <button onClick={() => setImgIndex(p=>(p-1+images.length)%images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-ink-950/80 border border-ink-700 flex items-center justify-center hover:border-gold-600 transition-colors">
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={() => setImgIndex(p=>(p+1)%images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-ink-950/80 border border-ink-700 flex items-center justify-center hover:border-gold-600 transition-colors">
                    <ChevronRight size={16} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_,i) => (
                      <button key={i} onClick={() => setImgIndex(i)}
                        className={clsx('h-0.5 transition-all duration-200', i===imgIndex ? 'w-6 bg-gold-400' : 'w-2 bg-ink-600')} />
                    ))}
                  </div>
                </>
              )}
              <div className="absolute top-4 left-4">
                <span className={clsx('badge-status border text-[10px] font-mono uppercase tracking-widest', statusStyle(vehicle.status))}>
                  {t(statusKey)}
                </span>
              </div>
            </div>

            {/* Thumbs */}
            {images.length > 1 && (
              <div className="flex gap-2 mb-8">
                {images.map((img,i) => (
                  <button key={i} onClick={() => setImgIndex(i)}
                    className={clsx('w-20 h-14 overflow-hidden border-2 transition-all duration-200',
                      i===imgIndex ? 'border-gold-500' : 'border-transparent opacity-50 hover:opacity-80')}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-0 border-b border-ink-800 mb-6">
              {[['specs', t('vehicle_specs')], ['features', `${t('vehicle_features')} (${features.length})`], ['info', t('vehicle_desc')]].map(([key,label]) => (
                <button key={key} onClick={() => setTab(key)}
                  className={clsx('px-5 py-3 font-headline text-sm tracking-wide border-b-2 -mb-px transition-all duration-150',
                    tab === key ? 'border-gold-500 text-gold-400' : 'border-transparent text-ink-500 hover:text-ink-200')}>
                  {label}
                </button>
              ))}
            </div>

            {tab === 'specs' && (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {specGroups.map(spec => (
                  <div key={spec.label} className="bg-ink-900/60 border border-ink-800 p-4 hover:border-gold-700/30 transition-colors">
                    <spec.icon size={12} className="text-gold-600 mb-2" />
                    <div className="font-mono text-sm text-cream font-medium">{spec.value}</div>
                    <div className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mt-0.5">{spec.label}</div>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'features' && (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {features.map(f => (
                  <div key={f} className="flex items-center gap-3 px-4 py-3 border border-ink-800 hover:border-ink-700 transition-colors">
                    <div className="w-1 h-1 bg-gold-500 rounded-full shrink-0" />
                    <span className="text-ink-300 text-sm font-light">{f}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'info' && (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                className="bg-ink-900/40 border border-ink-800 p-6">
                <p className="text-ink-400 leading-relaxed font-light">{vehicle.description}</p>
              </motion.div>
            )}
          </div>

          {/* Right sticky */}
          <div>
            <div className="sticky top-28 space-y-4">
              {/* Price card */}
              <div className="bg-ink-900 border border-ink-800 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-mono text-[9px] text-gold-600 uppercase tracking-[0.25em] mb-0.5">{vehicle.brand}</p>
                    <h1 className="font-display text-3xl font-light text-cream leading-tight">{vehicle.model}</h1>
                  </div>
                  <span className={clsx('badge-status border text-[10px] font-mono uppercase tracking-widest mt-1', statusStyle(vehicle.status))}>
                    {t(statusKey)}
                  </span>
                </div>

                <div className="flex items-center gap-3 py-4 border-y border-ink-800 mb-4">
                  <div className="w-4 h-4 border border-ink-700" style={{ backgroundColor: vehicle.colorHex }} />
                  <span className="font-mono text-[10px] text-ink-500 uppercase tracking-widest">{vehicle.color}</span>
                  <span className="text-ink-800 mx-1">·</span>
                  <span className="font-mono text-[10px] text-ink-500">{vehicle.year}</span>
                  <div className="flex items-center gap-1 ml-auto">
                    <MapPin size={11} className="text-ink-600" />
                    <span className="font-mono text-[10px] text-ink-500">{formatMileage(vehicle.mileageKm, t)}</span>
                  </div>
                </div>

                <div className="font-display text-4xl text-cream font-light mb-1">{formatPrice(vehicle.priceEur)}</div>
                <p className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-5">{t('vehicle_vat')}</p>

                {/* Quick specs */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-ink-800">
                  {[
                    { l:t('vehicle_range'),   v:`${vehicle.rangeKm ?? '—'} km`,       icon:Zap },
                    { l:t('vehicle_speed'),   v:`${vehicle.topSpeedKmh ?? '—'} km/h`, icon:Gauge },
                    { l:t('vehicle_battery'), v:`${vehicle.batteryKwh ?? '—'} kWh`,   icon:Battery },
                  ].map(item => (
                    <div key={item.l} className="text-center">
                      <item.icon size={12} className="text-gold-600 mx-auto mb-1" />
                      <div className="font-mono text-xs text-cream">{item.v}</div>
                      <div className="font-mono text-[8px] text-ink-600 uppercase tracking-wider">{item.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inquiry */}
              <div className="bg-ink-900 border border-ink-800 p-6">
                <h3 className="font-headline font-semibold text-cream mb-1">{t('inq_title')}</h3>
                <p className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-5">{t('inq_sub')}</p>
                <InquiryForm vehicle={vehicle} />
              </div>

              {/* Dealer */}
              <div className="border border-ink-800 p-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-gold-500/10 border border-gold-700/30 flex items-center justify-center">
                  <Phone size={14} className="text-gold-500" />
                </div>
                <div>
                  <p className="font-headline font-semibold text-cream text-sm">{t('vehicle_dealer')}</p>
                  <p className="font-mono text-[9px] text-ink-600 uppercase tracking-widest">+49 30 1234 5678 · {t('vehicle_hours')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
