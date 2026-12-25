# JC Capital · Una estrella para ti · Navidad en 2D

Saludo vertical de 30 s (1080×1920, 30 fps, 900 cuadros). Composición: `NavidadJCCapital`.

## Comandos
Requiere Node 18 o superior. Desde esta carpeta:

```bash
npm install        # instalación
npm run preview    # previsualización en el navegador (Remotion Studio)
npm run render     # crea out/NavidadJCCapital.mp4 (H.264 yuv420p, AAC 48 kHz)
```

`npm run check` revisa los tipos. `node tools/cuadros.mjs carpeta 0.5 30 545 899` saca cuadros sueltos.

## Dónde editar
- `src/textos.ts`: todos los textos, subtítulos y sus tiempos.
- `src/Persona.tsx`: los cinco personajes articulados (`FICHA`: piel, pelo, contextura y altura).
- `src/Objetos.tsx`: estrella, bolsas y postal. `src/Fondo.tsx`: restaurante por capas.
- `src/Escena.tsx`: actuación y cámara (0–19,95 s). `src/Grupo.tsx`: foto de los cinco. `src/Tarjeta.tsx`: cierre.
- `public/`: logo y voz originales, sin modificar, y la fuente Montserrat (licencia OFL).

La voz suena una sola vez desde el cuadro 0, a volumen y velocidad originales. No hay música ni efectos.
Remotion es gratuito para particulares y empresas de hasta 3 empleados; las mayores necesitan licencia (remotion.dev/license).
