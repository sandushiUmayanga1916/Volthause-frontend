import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, Loader } from 'lucide-react'
import { vehicleApi } from '@/utils/api'
import { useFilterStore } from '@/store/filterStore'
import VehicleCard from '@/components/inventory/VehicleCard'
import FilterSidebar from '@/components/inventory/FilterSidebar'
import { useLang } from '@/store/LangContext'
import clsx from 'clsx'

export default function Inventory() {
  const [searchParams] = useSearchParams()
  const [showFilters, setShowFilters] = useState(false)
  const filters = useFilterStore()
  const { t } = useLang()

  useEffect(() => {
    const type = searchParams.get('type')
    const sortBy = searchParams.get('sortBy')
    const maxPrice = searchParams.get('maxPrice')
    if (type) filters.setFilter('type', type)
    if (sortBy) filters.setFilter('sortBy', sortBy)
    if (maxPrice) filters.setFilter('maxPrice', maxPrice)
  }, [])

  const params = filters.getParams(filters)
  const { data, isLoading, isError } = useQuery({
    queryKey: ['vehicles', params],
    queryFn: () => vehicleApi.getAll(params),
    keepPreviousData: true,
  })

  const vehicles = data?.data || []
  const pagination = data?.pagination
  const activeFilters = [filters.type,filters.status,filters.minPrice,filters.maxPrice,filters.brand,filters.minYear,filters.maxYear].filter(Boolean).length
  const titleKey = filters.type === 'MOTORCYCLE' ? 'inv_title_moto' : filters.type === 'CAMPERVAN' ? 'inv_title_camp' : 'inv_title_all'

  return (
    <div className="min-h-screen pt-20">
      {/* Top bar */}
      <div className="border-b border-ink-800/50 bg-ink-950/90 backdrop-blur-xl sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4">
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-600" />
              <input type="text" placeholder={t('inv_search')} value={filters.search}
                onChange={e => filters.setFilter('search', e.target.value)}
                className="input-field pl-9 py-2.5 text-sm" />
              {filters.search && (
                <button onClick={() => filters.setFilter('search', '')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-600 hover:text-ink-300">
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Type quick tabs */}
            <div className="hidden sm:flex items-center border border-ink-800 overflow-hidden">
              {[['', t('inv_all')], ['MOTORCYCLE', t('inv_moto')], ['CAMPERVAN', t('inv_camp')]].map(([val, label]) => (
                <button key={val} onClick={() => filters.setFilter('type', val)}
                  className={clsx('px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest transition-all duration-150',
                    filters.type === val ? 'bg-gold-500 text-ink-950 font-semibold' : 'text-ink-500 hover:text-ink-200')}>
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              {pagination && (
                <span className="font-mono text-[10px] text-ink-600 uppercase tracking-widest hidden sm:block">
                  {pagination.total} {pagination.total === 1 ? t('inv_vehicle') : t('inv_vehicles')}
                </span>
              )}
              <button onClick={() => setShowFilters(!showFilters)}
                className={clsx('btn-outline py-2.5 px-4 text-xs flex items-center gap-2',
                  showFilters && 'border-gold-500/50 text-gold-400')}>
                <SlidersHorizontal size={13} />
                {t('inv_filter')}
                {activeFilters > 0 && (
                  <span className="w-4 h-4 bg-gold-500 text-ink-950 font-mono text-[9px] font-bold flex items-center justify-center">
                    {activeFilters}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="flex gap-8">
          {/* Desktop filter sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity:0, x:-20, width:0 }}
                animate={{ opacity:1, x:0, width:272 }}
                exit={{ opacity:0, x:-20, width:0 }}
                transition={{ duration:0.3, ease:[0.16,1,0.3,1] }}
                className="hidden lg:block shrink-0 overflow-hidden">
                <div className="w-[272px] bg-ink-900/50 border border-ink-800 p-6 sticky top-36">
                  <FilterSidebar />
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-8">
              <h1 className="font-display text-3xl font-light text-cream">{t(titleKey)}</h1>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-28 gap-4">
                <div className="w-12 h-12 border border-gold-700/30 flex items-center justify-center">
                  <Loader size={18} className="text-gold-500 animate-spin" />
                </div>
                <p className="font-mono text-[10px] text-ink-600 uppercase tracking-widest">{t('inv_loading')}</p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
                <p className="text-ink-400 text-sm">Error loading data.<br />
                  <button onClick={() => window.location.reload()} className="text-gold-400 hover:underline mt-2 block">Retry</button>
                </p>
              </div>
            ) : vehicles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
                <div className="text-5xl opacity-30">○</div>
                <p className="font-headline font-semibold text-cream">{t('inv_empty_title')}</p>
                <p className="text-ink-500 text-sm">{t('inv_empty_sub')}</p>
                <button onClick={filters.resetFilters} className="btn-outline mt-2 text-sm py-2.5">{t('inv_reset')}</button>
              </div>
            ) : (
              <>
                <div className={clsx('grid gap-5', showFilters ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4')}>
                  {vehicles.map((v, i) => <VehicleCard key={v.id} vehicle={v} index={i} />)}
                </div>

                {pagination && pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-1.5 mt-12">
                    <button onClick={() => filters.setPage(pagination.page - 1)} disabled={pagination.page === 1}
                      className="btn-outline py-2 px-3 disabled:opacity-30 text-xs">
                      <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: Math.min(pagination.totalPages, 7) }, (_, i) => {
                      const page = i + 1
                      return (
                        <button key={page} onClick={() => filters.setPage(page)}
                          className={clsx('w-9 h-9 font-mono text-xs transition-all duration-150',
                            pagination.page === page
                              ? 'bg-gold-500 text-ink-950 font-semibold'
                              : 'border border-ink-700 text-ink-500 hover:border-ink-500 hover:text-ink-200')}>
                          {page}
                        </button>
                      )
                    })}
                    <button onClick={() => filters.setPage(pagination.page + 1)} disabled={pagination.page === pagination.totalPages}
                      className="btn-outline py-2 px-3 disabled:opacity-30 text-xs">
                      <ChevronRight size={14} />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-ink-950/70 backdrop-blur-sm z-40 lg:hidden" />
            <motion.div
              initial={{ x:'-100%' }} animate={{ x:0 }} exit={{ x:'-100%' }}
              transition={{ duration:0.3, ease:[0.16,1,0.3,1] }}
              className="fixed inset-y-0 left-0 z-50 w-80 bg-ink-900 border-r border-ink-800 p-6 pt-8 overflow-y-auto lg:hidden">
              <FilterSidebar onClose={() => setShowFilters(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
