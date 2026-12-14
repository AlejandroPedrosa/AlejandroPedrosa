import { useRef } from 'react'
import { projects } from '../data/profile'
import Section from './Section'

// Tarjeta que se inclina en 3D siguiendo al mouse.
function ProjectCard({ project }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-y * 10}deg`)
    el.style.setProperty('--ry', `${x * 12}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <article ref={ref} className="card" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="card__img">
        <img src={project.image} alt={`Captura de ${project.title}`} loading="lazy" />
      </div>
      <div className="card__body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="chips">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="card__links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              [ código ]
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              [ demo ]
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" command="ls ./projects" title="Proyectos">
      <div className="cards">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  )
}
