# Web de Kinepix

Sitio de [Kinepix](https://github.com/nicolaslema/Kinepix) en inglés (`/`) y español (`/es`). Usa los paquetes publicados en npm.

```bash
npm install
npm run dev          # desarrollo
npm run build        # genera build/client, listo para un hosting estático
npm run preview      # sirve build/client en http://localhost:4173
```

## Antes de publicar

- Definí `VITE_SITE_URL` (por ejemplo `https://midominio.com`) al compilar. Sin eso no salen `canonical`, `hreflang` ni la imagen para compartir.
- El hosting tiene que devolver `__spa-fallback.html` en las direcciones que no existen.

## Controles

`npm test` prueba la lógica y compila el código que genera el playground. Los demás necesitan un build, y los dos del navegador también `npm run preview` y Chrome:

| Comando | Qué revisa |
| --- | --- |
| `npm run html` | Idioma, título, descripción y enlaces del HTML de cada ruta |
| `npm run verificar` | El español contra el diseño (2 px), y desbordes y textos sin traducir en inglés |
| `npm run comportamiento` | Rutas, idiomas, demos vivas, imágenes, teclado, movimiento reducido y contextos WebGL |

`verificar/cambios.json` nombra las secciones que difieren del diseño a propósito.

## Dónde está cada cosa

- `src/idiomas/`: todos los textos y las direcciones. El español define la forma y el inglés tiene que cumplirla para compilar.
- `src/ejemplos/`: el código que se muestra. Son archivos reales, que se compilan con el resto.
- `src/kinepix/`: montaje de las demos. Sólo se carga en el navegador, con `useDemo`.
- `src/kinepix/copiado/`: archivos de la librería que no están en npm. Si cambian allá, hay que volver a copiarlos.
- `Docs/`: la guía y el diseño originales, y el diseño y el plan de este proyecto.

Al subir la versión de Kinepix, los pesos de la página de inicio se miden solos en el build. Revisá los textos y la lectura de celdas en `demos.ts`, que usa una función interna.
