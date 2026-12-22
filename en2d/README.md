# TODO EN 2D · EP01

Documental animado 2D, 1920×1080 a 60 fps, 380,94 s (22.857 cuadros). Todo está dibujado por código en Remotion; no usa servicios de pago.

## Requisitos

Node 22 · FFmpeg 6 o superior · Python 3.13 con `numpy 2.5`, `scipy 1.18`, `pyloudnorm 0.2` · 4 núcleos y 8 GB de RAM recomendados.

```bash
npm ci
pip install numpy scipy pyloudnorm
```

## Órdenes (desde la raíz)

| Para | Orden |
|---|---|
| Ver y editar | `npm run en2d:studio` |
| Prueba de 21 s (apertura) | `npm run en2d:test` |
| Música, efectos y mezcla | `npm run en2d:audio` |
| Preparar el render | `npm run en2d:bundle` |
| Render completo, reanudable | `npm run en2d:render` |
| Máster con sonido | `npm run en2d:master` |

Si el render se corta, repite la misma orden: solo hace los segmentos que faltan. Tras cambiar escenas, usa una carpeta de segmentos nueva.

## Dónde está cada cosa

- `src/en2d/data/timeline.ts`: los 107 planos y sus tiempos.
- `src/en2d/scenes/`: la animación de cada plano. `characters/`, `props/`, `backgrounds/`: el universo reutilizable.
- `src/en2d/soundtrack/mix.py`: música, efectos y mezcla.
- `tools/en2d/`: render, montaje, documentos y verificación.
- `en2d/docs/`: guía de estilo, storyboard, personajes, fuentes y licencias.
