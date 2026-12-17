import { SnowflakeIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { farmRoutes, publicRoutes } from '../routes.js'

function RouteList({ name, routes }) {
  return (
    <nav aria-label={name}>
      <h2 className="mb-2 font-semibold text-[#4B6047]">{name}</h2>
      <ul className="divide-y divide-[#CEDDC5]">
        {routes.map(({ label, path }) => (
          <li key={path}>
            <NavLink to={path} end className="flex min-h-13 items-center justify-between gap-3 rounded-sm px-2 hover:bg-[#E5EEDA] aria-[current=page]:font-bold aria-[current=page]:text-[#31652E]">
              {label}
              <ArrowRightIcon aria-hidden size={19} />
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// Temporary navigation for checking direct links before individual screens are built.
export default function RoutePreview({ title, detail }) {
  const { pathname } = useLocation()
  return (
    <main className="min-h-dvh bg-[#F8FBF5] text-[#1B321D]">
      <title>{title + ' | FrostGuard'}</title>
      <div className="mx-auto max-w-4xl px-6 py-8 sm:py-14">
        <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight">
          <SnowflakeIcon size={32} color="#31652E" weight="bold" aria-hidden />
          FrostGuard
        </Link>
        <h1 className="mt-12 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 text-[#4B6047]">Navigation preview. Select a page to check its route.</p>
        <div className="mt-9 grid gap-8 border-t border-[#CEDDC5] pt-7 sm:grid-cols-2 sm:gap-14">
          <RouteList name="Getting started" routes={publicRoutes} />
          <RouteList name="Farmer pages" routes={farmRoutes} />
        </div>
        {pathname === '/alerts' && <Link className="inline-flex py-4 underline" to="/alerts/sample">View sample alert route</Link>}
        {detail && <Link className="inline-flex py-4 underline" to="/alerts">Back to alerts</Link>}
      </div>
    </main>
  )
}
