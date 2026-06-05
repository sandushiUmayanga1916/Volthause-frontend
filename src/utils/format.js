export const formatPrice = (price) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(price)

export const formatNumber = (n) => new Intl.NumberFormat('de-DE').format(n)

export const formatMileage = (km, t) => {
  if (km === 0) return t ? t('mileage_new') : 'Neu'
  return `${new Intl.NumberFormat('de-DE').format(km)} km`
}
