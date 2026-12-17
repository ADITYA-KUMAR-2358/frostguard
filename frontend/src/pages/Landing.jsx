import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  FarmIcon,
  MapPinIcon,
  PlantIcon,
  BellRingingIcon,
  PlusIcon,
  SnowflakeIcon,
  TranslateIcon,
} from '@phosphor-icons/react'
import { languages, useFarm } from '../context'
import { stages } from '../farm'
import { featuredCrops, crops } from '../cropCatalog'
import CropArt from '../components/CropArt'
import Voice from '../components/Voice'
import field from '../assets/winter-field.png'

export default function Landing() {
  const { t, openFarm, lang, changeLanguage } = useFarm()
  const signup = (
    <Link className="cta" to="/signup">
      {t.signup}
      <ArrowRightIcon weight="bold" />
    </Link>
  )
  return (
    <main className="landing">
      <title>{'FrostGuard | ' + t.frost}</title>
      <section className="meadow">
        <div className="wrap hero">
          <div className="promise">
            <h1>{t.hero}</h1>
            <p>{t.lead}</p>
            <div className="actions">
              {signup}
              <button className="cta outline-btn" onClick={() => openFarm('demo')}>
                <FarmIcon />
                {t.demo}
              </button>
            </div>
            <div className="languages" role="group" aria-label={t.language}>
              <TranslateIcon aria-hidden />
              {Object.entries(languages).map(([key, name]) => (
                <button
                  key={key}
                  lang={key}
                  aria-pressed={key === lang}
                  onClick={() => changeLanguage(key)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="photograph">
            <img src={field} alt="" fetchPriority="high" />
            <div className="notice">
              <div className="snow">
                <SnowflakeIcon weight="bold" />
              </div>
              <div>
                <small>{t.sample}</small>
                <strong>{t.frost} · 2°C</strong>
              </div>
              <Voice />
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section" id="how">
        <h2>{t.how}</h2>
        <div className="process">
          {[
            ['locate', MapPinIcon],
            ['plant', PlantIcon],
            ['protect', BellRingingIcon],
          ].map(([key, Icon]) => (
            <article key={key}>
              <Icon weight="duotone" />
              <div>
                <h3>{t[key]}</h3>
                <p>{t[key + 'Desc']}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap section crop-catalog" id="crops-supported">
        <h2>{t.supportedCrops}</h2>
        <div className="catalog-grid">
          {featuredCrops.map((type) => (
            <article key={type}>
              <CropArt type={type} />
              <div>
                <h3>{t[type]}</h3>
                <p>{stages[type] ? t.window + ' · ' + stages[type].join('–') + ' ' + t.weeks : t.area}</p>
              </div>
            </article>
          ))}
        </div>
        <details className="mt-5">
          <summary>
            {t.showAllCrops}
            <PlusIcon />
          </summary>
          <div className="catalog-grid">
            {crops
              .filter((type) => !featuredCrops.includes(type))
              .map((type) => (
                <article key={type}>
                  <CropArt type={type} />
                  <div>
                    <h3>{t[type]}</h3>
                    <p>{t.area}</p>
                  </div>
                </article>
              ))}
          </div>
          <p>{t.customCropNote}</p>
        </details>
      </section>
      <section className="wrap section questions" id="faq">
        <div>
          <h2>{t.questions}</h2>
          {signup}
        </div>
        <div>
          {[1, 2, 3].map((i) => (
            <details key={i}>
              <summary>
                {t['q' + i]}
                <PlusIcon />
              </summary>
              <p>{t['a' + i]}</p>
            </details>
          ))}
          <details>
            <summary>
              {t.voice}
              <PlusIcon />
            </summary>
            <p>{t.warning}</p>
            <p>
              {t.water}. {t.cover}.
            </p>
            <Voice />
          </details>
        </div>
      </section>
    </main>
  )
}
