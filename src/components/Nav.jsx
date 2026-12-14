import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'contact', label: 'contact' },
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <nav className="nav">
      <a href="#top" className="nav__brand">
        <span className="prompt__user">~/ale</span> <span className="blink">_</span>
      </a>
      <button className="nav__toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? '[x]' : '[≡]'}
      </button>
      <ul id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`}>
        {LINKS.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setOpen(false)}>
              <span className="nav__gt">&gt;</span> {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
