import { useEffect, useRef, useState } from 'react'
import { MapPinIcon, PlusIcon, TrashIcon, XIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import { useFarm } from '../context'
import { stages } from '../farm'
import { LocationStep, CropStep } from './Access'
import CropArt from '../components/CropArt'
import { Button } from '../components/Controls'

function Editor({ mode, close, removal }) {
  const { t, farm, updateFarm, notify, lang } = useFarm()
  const [place, choose] = useState(farm.place)
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  function save(changes, key) {
    notify(key)
    updateFarm({ ...changes, done: [], date: null })
    close()
  }
  return (
    <dialog ref={dialog} className="editor" aria-labelledby="edit-title" onCancel={close}>
      <div className="line">
        <h2 id="edit-title">{t[mode]}</h2>
        <button onClick={close} aria-label={t.close}>
          <XIcon size={22} />
        </button>
      </div>
      {mode === 'changePlace' && (
        <LocationStep place={place} choose={choose} next={() => save({ place }, 'saved')} />
      )}
      {mode === 'add' && (
        <CropStep plantings={farm.plantings} change={(plantings) => save({ plantings }, 'added')} />
      )}
      {mode === 'remove' && (
        <>
          <p>
            {t[removal.type]} · {t.sown} {formatDate(removal.sowing, lang)}
          </p>
          <div className="actions">
            <Button variant="secondary" onClick={close}>
              {t.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() =>
                save(
                  {
                    plantings: farm.plantings.filter(
                      (p) => p.type !== removal.type || p.sowing !== removal.sowing,
                    ),
                  },
                  'removed',
                )
              }
            >
              {t.remove}
            </Button>
          </div>
        </>
      )}
    </dialog>
  )
}

function formatDate(day, lang) {
  return new Date(day + 'T12:00').toLocaleDateString(lang + '-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function LocationControl() {
  const { t, location } = useFarm()
  const [editing, setEditing] = useState(false)
  return (
    <div className="place-control">
      <span>
        <MapPinIcon size={22} />
        {location}
      </span>
      <Button icon={PencilSimpleIcon} variant="secondary" onClick={() => setEditing(true)}>
        {t.changePlace}
      </Button>
      {editing && <Editor mode="changePlace" close={() => setEditing(false)} />}
    </div>
  )
}

export default function MyCrops({ list }) {
  const { t, lang } = useFarm()
  const [editor, setEditor] = useState(null)
  return (
    <>
      <section className="panel crop-toolbar">
        <LocationControl />
        <Button icon={PlusIcon} onClick={() => setEditor({ mode: 'add' })}>
          {t.add}
        </Button>
      </section>
      <div className="crop-list">
        {!list.length && <p className="panel">{t.chooseCrop}</p>}
        {list.map((c) => {
          const { type, days, sensitive, sowing } = c
          const [start, end] = stages[type]
          const scale = Math.max((end + 4) * 7, days + 1)
          return (
            <article className="panel crop-record" key={type + sowing}>
              <div className="line">
                <CropArt type={type} />
                <div>
                  <h2>{t[type]}</h2>
                  <p>
                    {t.sown} · {formatDate(sowing, lang)}
                  </p>
                </div>
                <button
                  aria-label={[t.remove, t[type], sowing].join(' ')}
                  onClick={() => setEditor({ mode: 'remove', removal: c })}
                >
                  <TrashIcon size={22} />
                </button>
              </div>
              <div className="stage-summary">
                <strong>
                  {t.days} · {days}
                </strong>
                <span className={sensitive ? 'sensitive' : ''}>
                  {t[sensitive ? 'sensitive' : 'outside']}
                </span>
              </div>
              <div className="season" aria-hidden="true">
                <span
                  style={{
                    left: (start * 700) / scale + '%',
                    width: ((end + 1 - start) * 700) / scale + '%',
                  }}
                />
                <i style={{ left: (days * 100) / scale + '%' }} />
              </div>
              <small>
                {t.window} · {start}–{end} {t.weeks}
              </small>
            </article>
          )
        })}
      </div>
      {editor && <Editor {...editor} close={() => setEditor(null)} />}
    </>
  )
}
