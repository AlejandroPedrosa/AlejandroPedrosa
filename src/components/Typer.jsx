import { useEffect, useState } from 'react'

// Escribe y borra cada palabra en bucle, como una terminal.
export default function Typer({ words, typeMs = 70, holdMs = 1600 }) {
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const word = words[i % words.length]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLen(word.length)
      return
    }
    let t
    if (!deleting && len < word.length) t = setTimeout(() => setLen(len + 1), typeMs)
    else if (!deleting) t = setTimeout(() => setDeleting(true), holdMs)
    else if (len > 0) t = setTimeout(() => setLen(len - 1), typeMs / 2)
    else {
      setDeleting(false)
      setI(i + 1)
    }
    return () => clearTimeout(t)
  }, [len, deleting, word, i, typeMs, holdMs])

  return (
    <span className="typer">
      {word.slice(0, len)}
      <span className="cursor" aria-hidden="true">█</span>
    </span>
  )
}
