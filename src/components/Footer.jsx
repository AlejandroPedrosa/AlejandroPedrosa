import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        <span className="muted">©</span> {new Date().getFullYear()} {profile.name} 
      </p>
      <p className="muted">fin de la transmisión <span className="blink">█</span></p>
    </footer>
  )
}
