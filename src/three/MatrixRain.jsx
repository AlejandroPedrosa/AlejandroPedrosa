import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const GLYPHS =
  'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFZ:.=*+<>|'
const ATLAS_GRID = 8 // 8x8 = 64 glifos
const ROWS = 42

// Dibuja los glifos en una textura que el shader recorre celda por celda.
function createGlyphAtlas() {
  const cell = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = cell * ATLAS_GRID
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${cell * 0.78}px "JetBrains Mono", "MS Gothic", "Noto Sans JP", monospace`
  for (let i = 0; i < ATLAS_GRID * ATLAS_GRID; i++) {
    const ch = GLYPHS[i % GLYPHS.length]
    const x = (i % ATLAS_GRID) * cell + cell / 2
    const y = Math.floor(i / ATLAS_GRID) * cell + cell / 2
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(-1, 1) // glifos espejados, como en la película
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.anisotropy = 4
  return tex
}

const vertexShader = /* glsl */ `
  attribute vec3 aParams; // velocidad, desfase, semilla
  varying vec2 vUv;
  varying vec3 vParams;
  varying float vDepth;
  void main() {
    vUv = uv;
    vParams = aParams;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`

const fragmentShader = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform float uRows;
  varying vec2 vUv;
  varying vec3 vParams;
  varying float vDepth;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    float speed = vParams.x;
    float offset = vParams.y;
    float seed = vParams.z;

    float row = floor((1.0 - vUv.y) * uRows);
    vec2 cellUv = vec2(vUv.x, fract((1.0 - vUv.y) * uRows));

    float trail = 10.0 + seed * 18.0;
    float head = mod(uTime * speed + offset * (uRows + trail), uRows + trail);
    float d = head - row;
    if (d < 0.0 || d > trail) discard;

    float intensity = pow(1.0 - d / trail, 1.6);

    // Cada celda cambia de glifo cada tanto.
    float tick = floor(uTime * (1.5 + seed * 4.0) + hash(vec2(row, seed * 91.0)) * 10.0);
    float idx = floor(hash(vec2(row + seed * 17.0, tick)) * 64.0);
    vec2 atlasUv = (vec2(mod(idx, 8.0), floor(idx / 8.0)) + cellUv) / 8.0;
    atlasUv.y = 1.0 - atlasUv.y;
    float glyph = texture2D(uAtlas, atlasUv).r;

    float isHead = step(d, 1.0);
    vec3 green = mix(vec3(0.0, 0.35, 0.12), vec3(0.0, 1.0, 0.4), intensity);
    vec3 color = mix(green, vec3(0.85, 1.0, 0.9), isHead);

    float fog = smoothstep(70.0, 10.0, vDepth) * smoothstep(3.0, 12.0, vDepth);
    float alpha = glyph * (intensity * 0.9 + isHead) * fog;
    gl_FragColor = vec4(color * alpha, alpha);
  }
`

function RainField({ count, reducedMotion }) {
  const meshRef = useRef()
  const atlas = useMemo(createGlyphAtlas, [])

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, ROWS)
    const params = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      params[i * 3] = 6 + Math.random() * 14
      params[i * 3 + 1] = Math.random()
      params[i * 3 + 2] = Math.random()
    }
    geo.setAttribute('aParams', new THREE.InstancedBufferAttribute(params, 3))
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uAtlas: { value: atlas },
        uTime: { value: 0 },
        uRows: { value: ROWS },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return { geometry: geo, material: mat }
  }, [atlas, count])

  useEffect(() => {
    const mesh = meshRef.current
    const m = new THREE.Matrix4()
    for (let i = 0; i < count; i++) {
      const z = -Math.random() * 70 + 6
      const spread = 18 + (-z + 6) * 0.9
      const x = (Math.random() * 2 - 1) * spread
      const y = 4 + Math.random() * 10
      m.makeTranslation(Math.round(x), y, z)
      mesh.setMatrixAt(i, m)
    }
    mesh.instanceMatrix.needsUpdate = true
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [count, geometry, material])

  useFrame((_, delta) => {
    if (!reducedMotion) material.uniforms.uTime.value += Math.min(delta, 0.05)
  })

  if (reducedMotion) material.uniforms.uTime.value = 7.3

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} frustumCulled={false} />
}

// La cámara sigue al mouse y avanza dentro de la lluvia al hacer scroll.
function CameraRig({ reducedMotion }) {
  const { camera } = useThree()
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)

  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scroll.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useFrame((_, delta) => {
    const k = reducedMotion ? 1 : 1 - Math.pow(0.02, delta)
    const targetZ = 14 - scroll.current * 28
    camera.position.z += (targetZ - camera.position.z) * k
    camera.position.x += (pointer.current.x * 2.5 - camera.position.x) * k
    camera.position.y += (-pointer.current.y * 1.5 + 2 - camera.position.y) * k
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, scroll.current * 0.35, k)
    camera.lookAt(camera.position.x * 0.3, 2, camera.position.z - 20)
  })
  return null
}

export default function MatrixRain({ reducedMotion = false }) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  const count = isMobile ? 160 : 340
  return (
    <Canvas
      className="matrix-canvas"
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 2, 14], fov: 60, near: 0.1, far: 120 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      onCreated={({ gl }) => gl.setClearColor('#000000')}
    >
      <RainField count={count} reducedMotion={reducedMotion} />
      <CameraRig reducedMotion={reducedMotion} />
    </Canvas>
  )
}
