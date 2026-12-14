import { skills } from '../data/profile'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" command="tree ./skills" title="Skills">
      <div className="skills">
        {skills.map(({ group, items }) => (
          <div key={group} className="skills__group">
            <p className="skills__dir">{group}/</p>
            <ul>
              {items.map((s, i) => (
                <li key={s}>
                  <span className="muted">{i === items.length - 1 ? '└──' : '├──'}</span> {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
