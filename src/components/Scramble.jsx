import { useEffect, useState } from 'react'

const CHARS = 'ｱｲｳｴｵｶｷｸｹｺ01234789ABCDEFZ#$%&*+<>'

// Texto que se "descifra" desde caracteres aleatorios.
export default function Scramble({ text, start = true, duration = 1400, className, as: Tag = 'span' }) {
  const [out, setOut] = useState(start ? '' : text.replace(/\S/g, ' '))

  useEffect(() => {
    if (!start) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return
    }
    let raf
    const t0 = performance.now()
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration)
      const revealed = Math.floor(p * text.length)
      let s = ''
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ' || i < revealed) s += text[i]
        else s += CHARS[(Math.random() * CHARS.length) | 0]
      }
      setOut(s)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text, start, duration])

  return (
    <Tag className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}
