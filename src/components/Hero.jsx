import { profile } from '../data/profile'
import Scramble from './Scramble'
import Typer from './Typer'

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero__inner">
        <p className="prompt hero__boot">
          <span className="prompt__user">ale@matrix</span>:<span className="prompt__path">~</span>$ whoami
        </p>
        <h1 className="hero__name">
          <Scramble text={profile.name.toUpperCase()} duration={1800} />
        </h1>
        <p className="hero__role">
          <span className="nav__gt">&gt;</span> <Typer words={profile.roles} />
        </p>
        <p className="hero__meta">
          {profile.location} · <span className="ok">● online</span>
        </p>
        <div className="hero__cta">
          <a href="#experience" className="btn btn--solid">[ ver experiencia ]</a>
          <a href="#contact" className="btn">[ contactar ]</a>
          {profile.cv && (
            <a href={profile.cv} className="btn" download>[ descargar cv ]</a>
          )}
        </div>
      </div>
      <a href="#about" className="hero__scroll" aria-label="Bajar a la sección Sobre mí">
        scroll ↓
      </a>
    </header>
  )
}
