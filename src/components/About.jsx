import { certifications, experience, languages, profile } from '../data/profile'
import { monthsBetween } from '../utils'
import Section from './Section'

export default function About() {
  const years = Math.floor(monthsBetween(profile.careerStart, null) / 12)
  const companies = new Set(experience.map((e) => e.company)).size
  const stats = [
    { value: `${years}+`, label: 'años de experiencia' },
    { value: companies, label: 'empresas' },
    { value: certifications.length, label: 'certificaciones' },
  ]

  return (
    <Section id="about" command="cat about.txt" title="Sobre mí">
      <div className="about">
        <figure className="about__photo">
          <img src={profile.photo} alt={`Foto de ${profile.name}`} loading="lazy" />
          <figcaption>{profile.handle}.jpg</figcaption>
        </figure>
        <div className="about__body">
          <div className="window">
            <div className="window__bar">
              <span /> <span /> <span /> <em>about.txt</em>
            </div>
            <div className="window__content">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="muted">
                Idiomas: {languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
              </p>
            </div>
          </div>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
