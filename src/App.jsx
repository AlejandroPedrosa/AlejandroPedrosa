import { lazy, Suspense, useEffect, useState } from 'react'
import useReducedMotion from './hooks/useReducedMotion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Three.js se carga aparte para que el contenido aparezca primero.
const MatrixRain = lazy(() => import('./three/MatrixRain'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function App() {
  const reducedMotion = useReducedMotion()
  const [show3D, setShow3D] = useState(false)

  // Atenúa la lluvia al salir del hero para que el contenido se lea bien.
  useEffect(() => {
    const bg = document.querySelector('.bg')
    const onScroll = () => {
      const t = Math.min(1, window.scrollY / window.innerHeight)
      bg.style.opacity = String(1 - t * 0.55)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!hasWebGL()) return
    const id = (window.requestIdleCallback || setTimeout)(() => setShow3D(true))
    return () => (window.cancelIdleCallback || clearTimeout)(id)
  }, [])

  return (
    <>
      <div className="bg" aria-hidden="true">
        {show3D && (
          <Suspense fallback={null}>
            <MatrixRain reducedMotion={reducedMotion} />
          </Suspense>
        )}
      </div>
      <div className="crt" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
