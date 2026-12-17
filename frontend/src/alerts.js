import { cropStatus } from './farm.js'
import { grid } from './weather.js'

export function forecastAlert(farm, weather) {
  if (['fallback', 'stale'].includes(weather.source) || !weather.nights) return null
  const night = weather.nights[7]
  const crops = [...new Set(farm.plantings.filter((c) => cropStatus(c).sensitive).map((c) => c.type))]
  if (!crops.length || night.level === 'low') return null
  return {
    ...night,
    id: 'forecast-' + night.date + '-' + (grid(farm.place) || 'demo'),
    crops,
    source: weather.source,
    place: farm.place?.name,
  }
}

export function latestAlerts(farm, weather) {
  const current = forecastAlert(farm, weather)
  const history = farm.history || []
  return current ? [...history.filter((a) => a.id !== current.id), current] : history
}
