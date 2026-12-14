import useInView from '../hooks/useInView'
import Scramble from './Scramble'

// Sección con encabezado tipo prompt de terminal.
export default function Section({ id, command, title, children }) {
  const [ref, inView] = useInView({ threshold: 0.12 })
  return (
    <section id={id} ref={ref} className={`section ${inView ? 'is-visible' : ''}`}>
      <header className="section__head">
        <p className="prompt">
          <span className="prompt__user">ale@matrix</span>:<span className="prompt__path">~/{id}</span>$ {command}
        </p>
        <h2 className="section__title">
          <Scramble text={title} start={inView} duration={900} />
        </h2>
      </header>
      {children}
    </section>
  )
}
