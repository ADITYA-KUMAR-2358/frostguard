import { useState } from 'react'
import { WindIcon, CloudIcon, ArrowsClockwiseIcon, WarningIcon } from '@phosphor-icons/react'
import { RiskLabel, Button } from '../components/Controls'
import { useFarm } from '../context'

export function Source() {
  const { t, lang, weather } = useFarm()
  if (weather.source === 'loading')
    return (
      <p role="status" className="panel">
        {t.loading}
      </p>
    )
  if (['fallback', 'stale'].includes(weather.source))
    return (
      <aside role="alert" className="weather-error">
        <WarningIcon size={24} />
        <span>
          {t[weather.source === 'stale' ? 'stale' : 'unavailable']}{' '}
          {weather.time && new Date(weather.time).toLocaleString(lang + '-IN')}
        </span>
        <Button icon={ArrowsClockwiseIcon} variant="secondary" onClick={weather.retry}>
          {t.retry}
        </Button>
      </aside>
    )
  if (weather.source === 'demo') return null
  return (
    <p className="source">
      <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Open-Meteo
      </a>{' '}
      · {t.fetched}{' '}
      {new Date(weather.time).toLocaleTimeString(lang + '-IN', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata',
      })}{' '}
      IST
    </p>
  )
}

function Chart({ nights, index, select, dates }) {
  const { t } = useFarm()
  const temps = nights.map((n) => n.min)
  const min = Math.floor(Math.min(2, ...temps)) - 2,
    max = Math.ceil(Math.max(4, ...temps)) + 2
  const y = (value) => ((max - value) * 100) / (max - min)
  const points = temps.map((v, i) => [i * 10 + 5, y(v)].join(','))
  return (
    <section className="panel chart">
      <h2>{t.trend}</h2>
      <div className="periods">
        <span>{t.past}</span>
        <span>{t.forecast}</span>
      </div>
      <div className="plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line
            x1="0"
            x2="100"
            y1={y(4)}
            y2={y(4)}
            stroke="var(--caution)"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={points.slice(0, 7).join(' ')}
            fill="none"
            stroke="var(--muted)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points={points.slice(6).join(' ')}
            fill="none"
            stroke="var(--action)"
            strokeWidth="3"
            strokeDasharray="6 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {nights.map((n, i) => (
          <button
            key={n.date}
            aria-label={[dates[i], n.min + '°C', t[n.level]].join(', ')}
            aria-pressed={i === index}
            onClick={() => select(i)}
            onFocus={() => select(i)}
          >
            <i style={{ top: y(n.min) + '%' }} />
            <span>{n.date.slice(-2)}</span>
          </button>
        ))}
      </div>
      <p className="guide">{t.threshold} · 4°C</p>
      <div className="reading" aria-live="polite">
        <b>{dates[index]}</b>
        <strong>{nights[index].min}°C</strong>
        <RiskLabel level={nights[index].level}>{t[nights[index].level]}</RiskLabel>
        <span>
          <WindIcon aria-label={t.wind} /> {nights[index].wind} m/s
        </span>
        <span>
          <CloudIcon aria-label={t.cloud} /> {nights[index].cloud}%
        </span>
      </div>
    </section>
  )
}

export default function Forecast() {
  const { t, weather, lang } = useFarm()
  const { nights } = weather
  const [index, select] = useState(7)
  const dates = nights.map(({ date }, i) =>
    i === 7 && weather.source !== 'stale'
      ? t.tonight
      : new Date(date + 'T12:00').toLocaleDateString(lang + '-IN', { day: 'numeric', month: 'short' }),
  )
  return (
    <div className="forecast-grid">
      <Chart nights={nights} dates={dates} index={index} select={select} />
      <section className="panel night-list">
        {[
          [7, 8, 9],
          [6, 5, 4, 3, 2, 1, 0],
        ].map((group, g) => (
          <div key={g}>
            <h2>{g ? t.past : t.nights}</h2>
            {group.map((i) => {
              const n = nights[i]
              return (
                <button key={n.date} aria-pressed={index === i} onClick={() => select(i)}>
                  <span>{dates[i]}</span>
                  <b>{n.min}°C</b>
                  <RiskLabel level={n.level}>{t[n.level]}</RiskLabel>
                  <small>
                    {t.wind} {n.wind} m/s · {t.cloud} {n.cloud}%
                  </small>
                </button>
              )
            })}
          </div>
        ))}
      </section>
    </div>
  )
}
