import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'

// The assistant is a separate bundle so the landing page loads fast.
const Assistant = lazy(() => import('./pages/Assistant'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="route-loading" role="status">Loading the assistant…</div>}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<Assistant />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
