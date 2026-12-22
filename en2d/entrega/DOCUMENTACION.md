# Documentación · TODO EN 2D EP01

## Pruebas del máster

Resultado de `tools/en2d/verify.py`:

```
OK    imagen | 1920x1080 60/1 yuv420p h264 bt709
OK    cuadros | 22857
OK    duración | video 380.950000 s, audio 380.940000 s, voz 380.940 s
OK    tasa de video | 19.2 Mbps, 932 MB
OK    audio | aac 48000 Hz 2 canales
OK    sonoridad | -14.0 LUFS, pico real -1.3 dBTP
OK    negros y congelados | ninguno
OK    sincronía inicio | desfase 0.00 ms
OK    sincronía centro | desfase 0.00 ms
OK    sincronía final | desfase 0.00 ms
voz original sha256 c62729c22861740e
TODO CORRECTO
```

La voz se conserva íntegra (380,94 s) y su archivo es idéntico al entregado. La revisión visual se hizo sobre fotogramas; la del sonido, con mediciones, sin escucha humana.

## Fuentes

- **[MPF](https://linhadotempo.mpf.mp.br/www/linha-do-tempo-prr5/assalto-ao-banco-central-no-ceara)**: R$ 164,8 millones; unos 3 meses; túnel de unos 80 m; más de 100 implicados; unos R$ 50 millones recuperados hasta octubre de 2020. Planos 07c, 07d, 09b, 10c, 10e.
- **[Agência Brasil / EBC, 8 ago 2005](https://memoria.ebc.com.br/agenciabrasil//noticia/2005-08-08/police-investigate-biggest-bank-robbery-brazilian-history)**: empresa de césped sintético; 78 m; bóveda cerrada el viernes y hallazgo el lunes; unas 3,5 toneladas; iluminación y aire acondicionado. Planos 05b, 07f, 08a, 09e, 10a.
- **[Diário do Nordeste](https://diariodonordeste.verdesmares.com.br/seguranca/maior-furto-a-banco-no-brasil-ha-15-anos-entrava-para-a-historia-1.2973147)**: fachada verde 'Grama Sintética'; hallazgo el lunes 8 de agosto de 2005. Planos 05b, 10a.
- **[Guinness World Records 15-22989](https://www.guinnessworldrecords.com/world-records/greatest-robbery-of-a-bank)**: Dar es Salaam Investment Bank, 11 jul 2007: US$ 282 millones más 220 millones de dinares (≈ US$ 173.000); guardias señalados; no consta nadie acusado. Planos 12b, 14e, 14f, 15b, 15c.
- **[NBC News, julio de 2007](https://www.nbcnews.com/id/wbna19725342)**: cifra en disputa: cerca de US$ 300 millones según policía y banco; HSBC, socio mayoritario, menos de US$ 1 millón; un funcionario de Interior dio US$ 366.000 más 282 millones de dinares. Planos 16h.
- **[Guinness World Records 15-83423](https://www.guinnessworldrecords.com/world-records/83423-greatest-robbery-of-a-bank-by-a-statesman)**: mayor robo a un banco cometido por un gobernante; ≈ US$ 1.000 millones; Qusay Hussein; tres camiones; US$ 900 millones en billetes de 100; confirmado por el Tesoro de EE. UU. en mayo de 2003. Planos 19c, 21a, 22a, 22c, 23k.
- **[The New York Times, vía The Irish Times, mayo de 2003](https://www.irishtimes.com/news/saddam-grabbed-1bn-from-bank-1.358094)**: unos US$ 900 millones y unos € 100 millones; unos US$ 650 millones hallados después en un palacio, con vínculo discutido. Planos 22a, 22c.

## Diferencias entre la voz y las fuentes

| Voz | Fuente | En pantalla |
|---|---|---|
| 165 millones de reales | 164,8 millones (MPF) | R$ 164.800.000 y ≈ 165 millones |
| banco Dar y Salam | Dar es Salaam Investment Bank | nombre correcto |
| 282 millones de dólares, como hecho | cifra discutida (NBC) | 'según los primeros informes' y ficha 'cifra en disputa' |
| los guardias, principales sospechosos | no consta que nadie fuera acusado | aclarado en 14f |
| tres de los robos más grandes de la historia | no hay clasificación mundial única | 'Tres grandes robos bancarios' |

## Cálculos

- 1.000.000.000 / 10.000 = 100.000 días; / 365,25 = 273,8 años
- 70 + 282 + 1.000 = 1.352 millones
- 282 / 70 = 4,03

## Licencias

| Recurso | Origen | Licencia |
|---|---|---|
| Voz | Archivo entregado por el cliente | Del cliente. Comprobar los términos del servicio que la generó para uso comercial |
| Imagen de referencia | Entregada por el cliente | Solo referencia; no aparece en el video ni en el ZIP |
| Personajes, escenarios, objetos, miniatura | Código propio de este proyecto | Del cliente |
| Música, ambientes y efectos | Sintetizados por `src/en2d/soundtrack/mix.py`, sin muestras | Del cliente |
| Mapas | Natural Earth | Dominio público |
| Montserrat y Anton | Google Fonts | SIL OFL 1.1 (textos en `public/en2d/fonts/`) |
| Remotion | remotion.dev | Gratis para personas y empresas de hasta 3 empleados; por encima exige licencia de empresa |
| React, TypeScript, FFmpeg, NumPy, SciPy, pyloudnorm, faster-whisper | Herramientas | MIT, Apache-2.0, BSD, LGPL/GPL según cada una |

No se usó ninguna fotografía ni logotipo. Los periódicos, documentos y el cartel del récord son ilustrativos. Guinness World Records se cita como fuente; no hay patrocinio.

## Instrucciones

Documental animado 2D, 1920×1080 a 60 fps, 380,94 s (22.857 cuadros). Todo está dibujado por código en Remotion; no usa servicios de pago.

### Requisitos

Node 22 · FFmpeg 6 o superior · Python 3.13 con `numpy 2.5`, `scipy 1.18`, `pyloudnorm 0.2` · 4 núcleos y 8 GB de RAM recomendados.

```bash
npm ci
pip install numpy scipy pyloudnorm
```

### Órdenes (desde la raíz)

| Para | Orden |
|---|---|
| Ver y editar | `npm run en2d:studio` |
| Prueba de 21 s (apertura) | `npm run en2d:test` |
| Música, efectos y mezcla | `npm run en2d:audio` |
| Preparar el render | `npm run en2d:bundle` |
| Render completo, reanudable | `npm run en2d:render` |
| Máster con sonido | `npm run en2d:master` |

Si el render se corta, repite la misma orden: solo hace los segmentos que faltan. Tras cambiar escenas, usa una carpeta de segmentos nueva.

### Dónde está cada cosa

- `src/en2d/data/timeline.ts`: los 107 planos y sus tiempos.
- `src/en2d/scenes/`: la animación de cada plano. `characters/`, `props/`, `backgrounds/`: el universo reutilizable.
- `src/en2d/soundtrack/mix.py`: música, efectos y mezcla.
- `tools/en2d/`: render, montaje, documentos y verificación.
- `en2d/docs/`: guía de estilo, storyboard, personajes, fuentes y licencias.
