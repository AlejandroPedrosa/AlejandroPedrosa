# Alejandro Pedrosa · Portfolio

Portfolio personal con estética Matrix: lluvia de código en 3D con Three.js (React Three Fiber), efecto CRT y secciones estilo terminal.

## Stack

- [Vite](https://vite.dev) + React
- [Three.js](https://threejs.org) con [@react-three/fiber](https://r3f.docs.pmnd.rs)
- EmailJS para el formulario de contacto

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve el build
```

## Editar el contenido

Todo el texto (bio, experiencia, formación, skills, proyectos y links) está en `src/data/profile.js`.

- Experiencia: completá `summary`, `highlights` y `stack` de cada puesto.
- CV: poné el PDF en `public/` y apuntá `profile.cv` a esa ruta (por ejemplo `'/cv-alejandro-pedrosa.pdf'`).
- Proyectos: las imágenes van en `src/assets/` y se importan al principio del archivo.

## Deploy

Vercel detecta Vite automáticamente: build `npm run build`, output `dist`.

## Animaciones

- `src/three/MatrixRain.jsx`: columnas de glifos instanciadas con un shader propio. La cámara sigue al mouse y avanza dentro de la lluvia con el scroll.
- Three.js se carga de forma diferida, usa menos columnas en mobile y respeta `prefers-reduced-motion`.
