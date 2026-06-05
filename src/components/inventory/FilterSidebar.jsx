import { useQuery } from '@tanstack/react-query'
import { X, SlidersHorizontal, RotateCcw } from 'lucide-react'
import { useFilterStore } from '@/store/filterStore'
import { vehicleApi } from '@/utils/api'
import { useLang } from '@/store/LangContext'
import clsx from 'clsx'

export default function FilterSidebar({ onClose }) {
  const { t } = useLang()
  const filters = useFilterStore()
  const { data: brands } = useQuery({ queryKey: ['brands'], queryFn: vehicleApi.getBrands })

  const activeBrands = filters.type
    ? (brands?.[filters.type] || [])
    : [...(brands?.MOTORCYCLE || []), ...(brands?.CAMPERVAN || [])]

  const Pill = ({ label, value, field, current }) => (
    <button onClick={() => filters.setFilter(field, current === value ? '' : value)}
      className={clsx('px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest border transition-all duration-150',
        current === value
          ? 'bg-gold-500/10 border-gold-500/50 text-gold-400'
          : 'border-ink-700 text-ink-500 hover:border-ink-500 hover:text-ink-200'
      )}>
      {label}
    </button>
  )

  const Section = ({ title, children }) => (
    <div className="pb-5 border-b border-ink-800 last:border-0">
      <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink-600 mb-3">{title}</h4>
      {children}
    </div>
  )

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-gold-500" />
          <span className="font-headline font-semibold text-cream text-sm">{t('filter_title')}</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={filters.resetFilters}
            className="flex items-center gap-1.5 font-mono text-[10px] text-ink-500 hover:text-gold-400 uppercase tracking-wider transition-colors">
            <RotateCcw size={11} /> {t('filter_reset')}
          </button>
          {onClose && (
            <button onClick={onClose} className="p-1 text-ink-500 hover:text-cream transition-colors lg:hidden">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-5 overflow-y-auto pr-1">
        <Section title={t('filter_type')}>
          <div className="flex flex-wrap gap-2">
            <Pill label={`🏍 ${t('inv_moto').replace('🏍 ','')}`} value="MOTORCYCLE" field="type" current={filters.type} />
            <Pill label={`🚐 ${t('inv_camp').replace('🚐 ','')}`} value="CAMPERVAN"  field="type" current={filters.type} />
          </div>
        </Section>

        <Section title={t('filter_status')}>
          <div className="flex flex-wrap gap-2">
            <Pill label={t('filter_available')} value="AVAILABLE" field="status" current={filters.status} />
            <Pill label={t('filter_reserved')}  value="RESERVED"  field="status" current={filters.status} />
          </div>
        </Section>

        <Section title={t('filter_price')}>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-1 block">{t('filter_from')}</label>
              <input type="number" placeholder="0" value={filters.minPrice}
                onChange={e => filters.setFilter('minPrice', e.target.value)} className="input-field text-xs py-2" />
            </div>
            <div>
              <label className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-1 block">{t('filter_to')}</label>
              <input type="number" placeholder="500.000" value={filters.maxPrice}
                onChange={e => filters.setFilter('maxPrice', e.target.value)} className="input-field text-xs py-2" />
            </div>
          </div>
        </Section>

        <Section title={t('filter_year')}>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-1 block">{t('filter_from')}</label>
              <input type="number" placeholder="2020" min="2000" max="2030" value={filters.minYear}
                onChange={e => filters.setFilter('minYear', e.target.value)} className="input-field text-xs py-2" />
            </div>
            <div>
              <label className="font-mono text-[9px] text-ink-600 uppercase tracking-widest mb-1 block">{t('filter_to')}</label>
              <input type="number" placeholder="2025" min="2000" max="2030" value={filters.maxYear}
                onChange={e => filters.setFilter('maxYear', e.target.value)} className="input-field text-xs py-2" />
            </div>
          </div>
        </Section>

        {activeBrands.length > 0 && (
          <Section title={t('filter_brand')}>
            <div className="flex flex-wrap gap-2">
              {activeBrands.map(b => <Pill key={b} label={b} value={b} field="brand" current={filters.brand} />)}
            </div>
          </Section>
        )}

        <Section title={t('filter_sort')}>
          <select value={filters.sortBy} onChange={e => filters.setFilter('sortBy', e.target.value)}
            className="input-field text-xs py-2 mb-3">
            <option value="createdAt">{t('filter_sort_newest')}</option>
            <option value="priceEur">{t('filter_sort_price')}</option>
            <option value="year">{t('filter_sort_year')}</option>
            <option value="mileageKm">{t('filter_sort_km')}</option>
            <option value="brand">{t('filter_sort_brand')}</option>
          </select>
          <div className="flex gap-2">
            <Pill label={t('filter_asc')}  value="asc"  field="sortOrder" current={filters.sortOrder} />
            <Pill label={t('filter_desc')} value="desc" field="sortOrder" current={filters.sortOrder} />
          </div>
        </Section>
      </div>
    </div>
  )
}
