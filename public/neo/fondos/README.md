# Fondos externos opcionales — Neo Roneo

La película funciona completa con los fondos vectoriales (SVG) incluidos. Si quieres subir el nivel,
puedes añadir PNG/WebP ilustrados (1080×1920 o más, 9:16) por capas. Hoy NO hay ninguno incluido; faltan:

| Escena | Archivos sugeridos (por capa) |
|---|---|
| 1 Dormitorio al amanecer | `s1-lejos.webp` (ciudad bajo lluvia vista por la ventana), `s1-ventana.webp` (marco + gotas), `s1-cuarto.webp` (cama, pared, cortina) |
| 2 Parque dorado | `s2-lejos.webp` (cielo cálido + edificios), `s2-arboles.webp`, `s2-camino.webp` (banca, pasto, camino), `s2-primer-plano.webp` (hojas desenfocadas) |
| 3 Estación bajo lluvia | `s3-lejos.webp`, `s3-andenes.webp` (rieles, tren, techo), `s3-gente.webp` (siluetas), `s3-charcos.webp` |
| 4 Dormitorio oscuro | `s4-cuarto.webp` (cama, mesa, luz de luna), `s4-ventana.webp` |
| 5 Calle de noche | `s5-lejos.webp`, `s5-tiendas.webp` (escaparates con luces), `s5-reflejos.webp` (asfalto mojado), `s5-bokeh.webp` |
| 6 Dejar ir | reutiliza `s2-lejos`/`s2-camino` (recuerdo) y `s5-lejos` (presente frío) |
| 7 Parque al amanecer | `s7-lejos.webp`, `s7-arboles.webp`, `s7-banca.webp`, `s7-primer-plano.webp` |

Paleta de referencia: #101321 · #252B45 · #535779 · #9385A6 · #D5A38B · #F1D5B5.
La integración sigue el patrón de `src/baile/env/plates.tsx` (imagen por capa con respaldo SVG si falta el archivo).
