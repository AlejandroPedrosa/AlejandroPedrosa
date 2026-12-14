import { certifications, education, experience } from '../data/profile'
import { formatDuration, formatMonth, monthsBetween, shortHash } from '../utils'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" command="git log --career" title="Experiencia">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company + job.start} className="timeline__item">
            <p className="timeline__hash">
              commit {shortHash(job.company + job.start)}
              {!job.end && <span className="tag tag--head">HEAD -&gt; actual</span>}
            </p>
            <h3>
              {job.role} <span className="at">@</span> {job.company}
            </h3>
            <p className="muted">
              {formatMonth(job.start)} — {formatMonth(job.end)} · {formatDuration(monthsBetween(job.start, job.end))}
              {job.location && ` · ${job.location}`}
            </p>
            {job.summary && <p>{job.summary}</p>}
            {job.highlights.length > 0 && (
              <ul className="timeline__highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            {job.stack.length > 0 && (
              <ul className="chips">
                {job.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <h3 className="subhead">
        <span className="nav__gt">&gt;</span> formación
      </h3>
      <ul className="edu">
        {education.map((e) => (
          <li key={e.school + e.title}>
            <strong>{e.title}</strong>
            <span>{e.school}</span>
            {e.date && <span className="muted">{e.date}</span>}
          </li>
        ))}
      </ul>

      <h3 className="subhead">
        <span className="nav__gt">&gt;</span> certificaciones
      </h3>
      <ul className="edu certs">
        {certifications.map((c) => (
          <li key={c.title}>
            <span className="certs__issuer">{c.issuer}</span>
            <strong>{c.title}</strong>
            <span className="certs__foot">
              <span className="muted">{c.date}</span>
              {c.url && (
                <a href={c.url} target="_blank" rel="noreferrer">
                  [ verificar ]
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
