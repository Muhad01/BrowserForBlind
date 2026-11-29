import { Link } from 'react-router-dom'
import { Mark } from './icons'
import './logo.css'

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="logo" aria-label="Browser for Blind, home">
      <span className="logo-mark">
        <Mark />
      </span>
      <span className="logo-word">
        Browser <em>for</em> Blind
      </span>
    </Link>
  )
}
