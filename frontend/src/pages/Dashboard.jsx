import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CloudIcon,
  CloudMoonIcon,
  WindIcon,
  MapPinIcon,
  MoonStarsIcon,
  ArrowRightIcon,
  DropIcon,
  PlantIcon,
  SignOutIcon,
  SnowflakeIcon,
  SunHorizonIcon,
} from '@phosphor-icons/react'
import { useFarm } from '../context'
import { cropStatus, dateKey, sampleNights } from '../farm'
import { RiskLabel, Button } from '../components/Controls'
import CropArt from '../components/CropArt'
import Voice from '../components/Voice'
import photo from '../assets/winter-field.png'

function Outlook({ index, choose }) {
  const { t, lang } = useFarm()
  return (
    <section className="panel outlook">
      <h2>{t.nights}</h2>
      {sampleNights.map(({ level, min }, i) => {
        const Icon = [MoonStarsIcon, CloudMoonIcon, CloudIcon][i]
        return (
          <button key={level} onClick={() => choose(i)} aria-pressed={index === i}>
            <Icon weight="duotone" />
            <span>
              {i === 0
                ? t.tonight
                : new Date(dateKey(-i) + 'T12:00').toLocaleDateString(lang + '-IN', {
                    weekday: 'short',
                    day: 'numeric',
                  })}
            </span>
            <b>{min}°C</b>
            <RiskLabel level={level}>{t[level]}</RiskLabel>
          </button>
        )
      })}
    </section>
  )
}

function Plantings({ list }) {
  const { t } = useFarm()
  return (
    <section className="panel plantings">
      <h2>{t.crops}</h2>
      {list.map(({ type, sowing, sensitive, days }) => (
        <article key={type + sowing}>
          <CropArt type={type} />
          <div>
            <h3>{t[type]}</h3>
            <small>
              {t.days} · {days}
            </small>
          </div>
          <span className={sensitive ? 'sensitive' : ''}>{t[sensitive ? 'sensitive' : 'outside']}</span>
        </article>
      ))}
    </section>
  )
}

function Tasks() {
  const { t, farm, updateFarm, notify } = useFarm()
  const today = dateKey()
  const done = farm.date === today ? farm.done : []
  function toggle(key) {
    const next = done.includes(key) ? done.filter((k) => k !== key) : [...done, key]
    notify(next.length === 2 ? 'done' : 'updated')
    updateFarm({ date: today, done: next })
  }
  return (
    <section className="panel tasks">
      <div className="line">
        <h2>{t.tasks}</h2>
        <strong>{done.length} / 2</strong>
      </div>
      <progress aria-label={t.done} max="2" value={done.length} />
      {[
        ['water', DropIcon],
        ['cover', PlantIcon],
      ].map(([key, Icon]) => (
        <label key={key}>
          <Icon weight="duotone" />
          <span>{t[key]}</span>
          <input type="checkbox" checked={done.includes(key)} onChange={() => toggle(key)} />
        </label>
      ))}
    </section>
  )
}

export default function Dashboard({ section }) {
  const { t, lang, farm, location, username, logout } = useFarm()
  const [index, choose] = useState(0)
  const { min, cloud, wind, level } = sampleNights[index]
  const list = farm.plantings.map(cropStatus).sort((a, b) => Number(b.sensitive) - Number(a.sensitive))
  const affected = list.filter((c) => c.sensitive)
  const action = affected.length > 0 && index === 0
  const date = new Date(dateKey(-index) + 'T12:00').toLocaleDateString(lang + '-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })
  const outlook = <Outlook index={index} choose={choose} />
  const plantings = <Plantings list={list} />
  const tonight = (
    <section className={'panel conditions ' + level}>
      <img src={photo} alt="" />
      <div className="conditions-main">
        <div className="line">
          <strong>{index ? date : t.lowTemp}</strong>
          {section === 'home' && !index && <Voice tasks={action} />}
        </div>
        <div className="temp">
          <b>{min}°C</b>
          <RiskLabel level={level}>{t[level]}</RiskLabel>
        </div>
        {index === 0 && (
          <p>
            <SunHorizonIcon />
            {t.cold}
          </p>
        )}
        {level === 'low' && <p>{t.clear}</p>}
        <div className="metrics">
          <span>
            <WindIcon /> {t.wind} <b>{wind} m/s</b>
          </span>
          <span>
            <CloudIcon /> {t.cloud} <b>{cloud}%</b>
          </span>
        </div>
      </div>
    </section>
  )
  const alert = affected.length ? (
    <section className="panel advisory">
      <div className="line">
        <h2>
          <SnowflakeIcon />
          {t.frost}
        </h2>
        <Voice />
      </div>
      <p>{t.warning}</p>
      <strong>{[...new Set(affected.map((p) => t[p.type]))].join(', ')}</strong>
    </section>
  ) : (
    <section className="panel">
      <h2>{t.noAlerts}</h2>
      <p>{t.noTasks}</p>
    </section>
  )
  return (
    <main className="wrap dashboard">
      <title>{t[section] + ' | FrostGuard'}</title>
      <div className="dash-head">
        <div>
          <h1>{section === 'home' ? t.hello + ', ' + username.split(' ')[0] : t[section]}</h1>
          <p>
            <MapPinIcon /> {location}
          </p>
        </div>
        <span>
          {farm.demo ? t.demoFarm : t.practice} · {t.weather}
        </span>
      </div>
      {section === 'home' && (
        <div className="dash-grid">
          {tonight}
          <div className="side">
            {outlook}
            {plantings}
          </div>
          {action ? (
            <Tasks />
          ) : index === 0 ? (
            <section className="panel">
              <p>{t.noTasks}</p>
            </section>
          ) : null}
          {action && (
            <Link className="text-link" to="/alerts">
              {t.details}
              <ArrowRightIcon />
            </Link>
          )}
        </div>
      )}
      {section === 'forecast' && (
        <div className="dash-grid">
          {tonight}
          {outlook}
        </div>
      )}
      {section === 'crops' && plantings}
      {section === 'alerts' && (
        <div className="dash-grid">
          {alert}
          {affected.length > 0 && <Tasks />}
        </div>
      )}
      {section === 'profile' && (
        <section className="panel settings">
          <h2>{username}</h2>
          <p>{farm.email || t.demoFarm}</p>
          <p>{location}</p>

          <Button icon={SignOutIcon} variant="secondary" onClick={logout}>
            {t.logout}
          </Button>
        </section>
      )}
    </main>
  )
}
