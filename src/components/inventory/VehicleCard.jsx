import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Gauge, Battery, ArrowUpRight, MapPin } from 'lucide-react'
import { formatPrice, formatMileage } from '@/utils/format'
import { useLang } from '@/store/LangContext'
import clsx from 'clsx'

const statusStyle = (s) => ({
  AVAILABLE: 'border-gold-700/50 text-gold-400',
  RESERVED:  'border-ink-600 text-ink-400',
  SOLD:      'border-red-800/50 text-red-500',
}[s] || '')

export default function VehicleCard({ vehicle, index = 0 }) {
  const { t } = useLang()
  const img   = vehicle.images?.[0]
  const isNew = vehicle.mileageKm === 0

  const statusKey = { AVAILABLE: 'status_available', RESERVED: 'status_reserved', SOLD: 'status_sold' }[vehicle.status]
  const typeKey   = vehicle.type === 'MOTORCYCLE' ? 'vehicle_motorcycle' : 'vehicle_campervan'

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/vehicles/${vehicle.id}`} className="group block card-vehicle">
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-ink-800">
          {img
            ? <img src={img} alt={`${vehicle.brand} ${vehicle.model}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                loading="lazy" />
            : <div className="w-full h-full flex items-center justify-center text-5xl">
                {vehicle.type === 'MOTORCYCLE' ? '🏍️' : '🚐'}
              </div>
          }
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className={clsx('badge-status border text-[10px]', statusStyle(vehicle.status))}>
              {t(statusKey)}
            </span>
            {isNew && (
              <span className="badge-status bg-gold-500 text-ink-950 font-bold text-[10px]">
                ✦ {t('vehicle_new')}
              </span>
            )}
          </div>

          {/* Type + year bottom */}
          <div className="absolute bottom-3 left-3">
            <span className="font-mono text-[9px] text-ink-400 bg-ink-950/80 px-2 py-0.5 uppercase tracking-widest">
              {t(typeKey)} · {vehicle.year}
            </span>
          </div>

          {/* Hover arrow */}
          <div className="absolute bottom-3 right-3 w-8 h-8 border border-gold-500/0 flex items-center justify-center
                          group-hover:border-gold-500 bg-ink-950/70 transition-all duration-300">
            <ArrowUpRight size={14} className="text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="font-mono text-[9px] text-gold-600 uppercase tracking-[0.25em] mb-0.5">{vehicle.brand}</p>
          <h3 className="font-headline font-semibold text-cream text-base leading-tight mb-4
                         group-hover:text-gold-300 transition-colors duration-200">
            {vehicle.model}
          </h3>

          {/* Specs row */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-ink-800">
            {vehicle.rangeKm && (
              <div className="flex items-center gap-1.5">
                <Zap size={11} className="text-gold-500" />
                <span className="font-mono text-[10px] text-ink-500">{vehicle.rangeKm} km</span>
              </div>
            )}
            {vehicle.type === 'MOTORCYCLE' && vehicle.topSpeedKmh && (
              <div className="flex items-center gap-1.5">
                <Gauge size={11} className="text-gold-500" />
                <span className="font-mono text-[10px] text-ink-500">{vehicle.topSpeedKmh} km/h</span>
              </div>
            )}
            {vehicle.type === 'CAMPERVAN' && vehicle.solarPanelW && (
              <div className="flex items-center gap-1.5">
                <Battery size={11} className="text-gold-500" />
                <span className="font-mono text-[10px] text-ink-500">{vehicle.solarPanelW}W</span>
              </div>
            )}
            <div className="flex items-center gap-1 ml-auto">
              <MapPin size={10} className="text-ink-600" />
              <span className="font-mono text-[10px] text-ink-600">{formatMileage(vehicle.mileageKm, t)}</span>
            </div>
          </div>

          {/* Color + price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border border-ink-700" style={{ backgroundColor: vehicle.colorHex }} />
              <span className="font-mono text-[9px] text-ink-600 uppercase tracking-wider">{vehicle.color}</span>
            </div>
            <span className="font-display text-xl text-cream font-light">{formatPrice(vehicle.priceEur)}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
