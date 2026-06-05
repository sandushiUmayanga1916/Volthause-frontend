import { create } from 'zustand'

export const useFilterStore = create((set) => ({
  type: '',
  status: '',
  minPrice: '',
  maxPrice: '',
  minYear: '',
  maxYear: '',
  brand: '',
  search: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  page: 1,

  setFilter: (key, value) => set({ [key]: value, page: 1 }),
  setPage: (page) => set({ page }),
  resetFilters: () => set({
    type: '', status: '', minPrice: '', maxPrice: '',
    minYear: '', maxYear: '', brand: '', search: '',
    sortBy: 'createdAt', sortOrder: 'desc', page: 1,
  }),
  getParams: (state) => {
    const p = {}
    if (state.type) p.type = state.type
    if (state.status) p.status = state.status
    if (state.minPrice) p.minPrice = state.minPrice
    if (state.maxPrice) p.maxPrice = state.maxPrice
    if (state.minYear) p.minYear = state.minYear
    if (state.maxYear) p.maxYear = state.maxYear
    if (state.brand) p.brand = state.brand
    if (state.search) p.search = state.search
    p.sortBy = state.sortBy
    p.sortOrder = state.sortOrder
    p.page = state.page
    p.limit = 12
    return p
  }
}))
