import { useRef, useState } from 'react'
import { emailjsConfig, profile } from '../data/profile'
import Section from './Section'

export default function Contact() {
  const form = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form.current, {
        publicKey: emailjsConfig.publicKey,
      })
      setStatus('ok')
      form.current.reset()
    } catch {
      setStatus('error')
    }
  }

  const { links } = profile
  return (
    <Section id="contact" command="./contact.sh" title="Contacto">
      <div className="contact">
        <ul className="contact__links">
          <li>
            <span className="muted">email</span>
            <a href={`mailto:${links.email}`}>{links.email}</a>
          </li>
          <li>
            <span className="muted">linkedin</span>
            <a href={links.linkedin} target="_blank" rel="noreferrer">in/a-pedrosa</a>
          </li>
          <li>
            <span className="muted">github</span>
            <a href={links.github} target="_blank" rel="noreferrer">@AlejandroPedrosa</a>
          </li>
          {links.whatsapp && (
            <li>
              <span className="muted">whatsapp</span>
              <a href={links.whatsapp} target="_blank" rel="noreferrer">enviar mensaje</a>
            </li>
          )}
        </ul>

        <form ref={form} onSubmit={onSubmit} className="window contact__form">
          <div className="window__bar">
            <span /> <span /> <span /> <em>nuevo_mensaje.sh</em>
          </div>
          <div className="window__content">
            <label>
              <span>&gt; nombre:</span>
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              <span>&gt; email:</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              <span>&gt; mensaje:</span>
              <textarea name="message" rows="5" required />
            </label>
            <button className="btn btn--solid" disabled={status === 'sending'}>
              {status === 'sending' ? '[ enviando... ]' : '[ enviar ]'}
            </button>
            <p className="form__status" role="status">
              {status === 'ok' && <span className="ok">✓ mensaje enviado. te respondo pronto.</span>}
              {status === 'error' && <span className="err">✗ error al enviar. escribime por email.</span>}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}
