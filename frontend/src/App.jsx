import { Link, Route, Routes, useParams } from 'react-router-dom'
import { publicRoutes, farmRoutes } from './routes.js'
import RoutePreview from './pages/RoutePreview.jsx'

function AlertPreview() {
  const { id } = useParams()
  return <RoutePreview title="Alert details" detail={id} />
}

export default function App() {
  return (
    <Routes>
      {[...publicRoutes, ...farmRoutes].map(({ path, label }) => (
        <Route key={path} path={path} element={<RoutePreview title={label} />} />
      ))}
      <Route path="/alerts/:id" element={<AlertPreview />} />
      <Route path="*" element={
        <main className="mx-auto max-w-xl px-6 py-20">
          <title>Page not found | FrostGuard</title>
          <h1 className="text-3xl font-bold">Page not found</h1>
          <Link className="mt-6 inline-block underline" to="/">Return to FrostGuard</Link>
        </main>
      } />
    </Routes>
  )
}
