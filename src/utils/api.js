import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

api.interceptors.response.use(
  res => res.data,
  err => {
    const msg = err.response?.data?.error || err.message || 'Request failed'
    return Promise.reject(new Error(msg))
  }
)

export const vehicleApi = {
  getAll: (params) => api.get('/vehicles', { params }),
  getById: (id) => api.get(`/vehicles/${id}`),
  getFeatured: () => api.get('/vehicles/featured'),
  getBrands: () => api.get('/vehicles/brands'),
}

export const inquiryApi = {
  create: (data) => api.post('/inquiries', data),
}

export const statsApi = {
  get: () => api.get('/stats'),
}

export default api
