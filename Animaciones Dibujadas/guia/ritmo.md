# El ritmo y el acabado profesional

El creador lo pidió para todos sus vídeos: «los cambios de escena un poco más rápido y más animaciones». Estas son las
herramientas y las reglas. El ejemplo hecho con ellas es `proyectos/2026-11-20-silencio-de-dios-v2/` (compáralo con la
versión 1, `proyectos/2026-11-20-silencio-de-dios/`).

## 1. Un plano nuevo cada 2-4 s

- Cada frase, o media frase, trae su imagen. Un plano de más de 5 s solo si la cámara hace algo grande todo el rato.
- Mínimo 1,2 s por plano (revisar.mjs avisa): si una imagen no da para tanto, va dentro del plano de al lado con un giro
  rápido de cámara (desenfoque, ver abajo).
- Lo de METODO.md sigue valiendo para los **cortes secos** (`entrada: "corte"`): lo de antes reposa, nada a medias.

## 2. Las transiciones (`export const entrada = ...` en el plano)

Duran 0,36-0,44 s y están centradas en la palabra que trae el plano nuevo: el cambio cae en esa palabra.

| entrada | qué hace | para qué |
|---|---|---|
| `"corte"` | corte seco | otro sitio, una pausa de la voz, un golpe |
| `"barrido"` | la cámara gira deprisa a la derecha, con desenfoque | otro sitio u otra cosa del mismo sitio, sin pausa |
| `"barrido-v"` | lo mismo hacia arriba | subir: al cielo, de la tierra a la superficie |
| `"barrido-abajo"` | lo mismo hacia abajo | bajar: bajo la tierra, a las manos |
| `"zoom"` | la cámara atraviesa la imagen y sale en la otra | entrar en algo: en la tierra, en un recuerdo, en las manos |
| `"destello"` | un fogonazo cálido tapa el cambio | una revelación: la luz, Dios, lo que florece |
| `"fundido"` | fundido de 0,3 s | rara vez |
| `"sigue"` | nada se nota | el mismo plano partido en dos archivos |

Que no se repita la misma transición más de dos veces seguidas. En un barrido, zoom o destello **el cambio sí suena**:
`aire` (vel 1,1-1,2, db -11) en los barridos, `empujon` en los zooms, `estallido` al revés con `lp: 1400` en los
destellos.

## 3. El desenfoque de movimiento

Un plano puede exportar `desenfoque(t)` de 0 a 1: el motor mezcla 4 dibujos repartidos en el obturador. Para las
cámaras que se mueven deprisa (salir de un ojo, subir al cielo, girar al reloj), con la cámara como función
`cam(t) => { x, y, z }`:

```js
export const desenfoque = m.desenfoqueDe(cam);   // más cuanto más deprisa se mueve en pantalla
```

Cuesta 4 dibujos por fotograma donde no es 0: no lo pongas en planos lentos.

## 4. La persona con vida (`motor/kit/persona.js`)

```js
const P = k.conVida(k.postura("arrodillada", "orando arriba", u), t, 2);   // mezcla dos posturas y respira
const s = k.persona(g, x, y, P, { t, semilla: 2, triste: 0.8 });           // parpadea sola; (x, y) es la cadera
// y = suelo - k.alturaCadera(P) para que apoye en el suelo; s.cabeza, s.ojo, s.manoA, s.pecho...: dónde quedan
```

Posturas: `de pie`, `mira arriba`, `sentada`, `encorvada`, `cara en las manos`, `sentada mira arriba`, `arrodillada`,
`orando arriba`, `arrodillada encogida`, `abrazada`, `alcanza arriba`, `seca lágrima`, `mano al pecho`, y
`k.andando(fase)`. Se mezclan con `postura(a, b, u)` y se retocan con el cuarto argumento (`{ cuello: -0.3 }`).
Nunca quieta: cambia de postura con la voz (levanta la vista en «Dios», se encoge en «no puedo más»).

## 4b. La figura de frente, con cara (`motor/kit/figura.js`)

Para los planos donde importa la emoción: de frente o de tres cuartos, con ojos, cejas, boca, lágrimas y manos de
verdad. `persona` (de perfil) sigue sirviendo para caminar y los planos de lado. Muestras: `guia/figuras.jpg`,
`guia/figuras-tipos.jpg`, `guia/figuras-caras.jpg`, `guia/figuras-poses.jpg`.

```js
const s = k.figura(g, x, suelo, {
  tipo: "mujer",                                   // hombre, mujer, nino, nina, abuelo, abuela
  cara: k.expresion("llora", "esperanza", u),      // o un nombre: "sonrie", "ora", "paz"...
  pose: k.poseFrente("cara en las manos", "orando", u),
  giro: 0.4,                                       // -1..1: 0 de frente, ±0,5 tres cuartos
  postura: "de pie",                               // "sentada" (con silla; silla: false sin ella) o "arrodillada"
  habla: 0, t, semilla: 2, esc: 1, luz: 0,         // habla 0..1 mueve la boca sola; luz: borde cálido en la cara
  ropa: { chaqueta: "#C9372C" },                   // cambia colores; pelo, lentes, bigote, vestido también se cambian
});
// s.cabeza, s.r, s.ojos, s.boca, s.manoIzq, s.manoDer, s.pecho, s.hombros, s.cadera, s.alto
```

Caras: `neutra`, `sonrie`, `feliz`, `ríe`, `triste`, `llora`, `preocupada`, `ora`, `ora arriba`, `paz`, `sorpresa`,
`esperanza`, `cansada`, `enojada` (o un objeto `{ sonrisa, triste, cierra, abre, sorpresa, llora, baja, alza, rubor }`).
Poses: `abajo`, `orando`, `orando alto`, `mano al pecho`, `manos al pecho`, `brazos abiertos`, `manos al cielo`,
`cara en las manos`, `seca lágrima`, `saluda`, `sostiene`, `se abraza`, `mano extendida`, `en la cintura`.
Respira y parpadea sola. La emoción cambia con la voz: mezcla dos caras o dos poses con `u` (llora → esperanza en
«pero Dios...»). Primeros planos: escala 2-2,5 y encuadra la cara bajo los subtítulos.

Más tipos: `joven`, `joven-chica`, `medico` (bata, estetoscopio, corbata), `enfermera` (uniforme, estetoscopio),
`pastor` (traje y corbata). Accesorios en cualquiera: `bata`, `corbata: "#color"`, `estetoscopio`, `baston: true`
(con la pose `con bastón`), `biblia: true` (con `lee biblia`), `bebe: { cara }` (con la pose `carga`).
Más poses: `come` (mano a la boca), `carga`, `señala`, `de la mano izq` / `de la mano der`, `con bastón`, `lee biblia`.
Caminar de frente: `paso: t * 6` (la fase); correr: `paso: t * 9, corre: true`. Juntos:
`k.deLaMano(g, t, A, B, x, suelo, esc, { paso })`, `k.abrazoLado(g, t, A, B, x, suelo, esc, { juntos, caraA, caraB })`,
`k.bebe(g, t, x, y, esc, { cara })`. La figura no mezcla posturas (de rodillas ↔ de pie): para levantarse, funde dos
figuras con un `globalAlpha` cruzado. Muestra: `guia/figuras-nuevas.jpg`.

## 4c. Los fondos ilustrados (`fondos/`, `motor/kit/fondos.js`)

20 fondos verticales en el mismo estilo plano y cálido (hechos con Magnific, gratis): `bosque-luz`, `calle-noche-lluvia`,
`camino-niebla`, `campo-flores`, `capilla-vitral`, `casa-humilde`, `cementerio`, `cielo-estrellado`, `cocina-dia`,
`comedor-noche`, `cuarto-nina`, `dormitorio-noche`, `hospital-pasillo`, `iglesia-amanecer`, `montana-amanecer`,
`oficina-noche`, `parada-autobus`, `parque-atardecer`, `playa-atardecer`, `sala-atardecer` (muestra: `guia/fondos.jpg`).

```js
k.fondoFoto(g, "capilla-vitral", { x: 540, y: 980, z: mz(1.0, 1.1, u), oscuro: 0.2, tinte: "120,140,200", tinteAl: 0.3 });
// luego las figuras encima, con los pies hacia y ≈ 1700-1820; lluvia, rayos de luz o niebla, encima de todo
```

La cámara se mueve con x, y, z (empujes lentos, paneos). `oscuro` para la noche o la tristeza, `tinte` para el frío de
la lluvia o el cálido de un recuerdo. Para añadir fondos: un PNG vertical en `fondos/` (sale solo en `k.FONDOS`).

## 5. El acabado de cine (`motor/kit/cine.js`)

- `k.atmosfera(g, t, dx, dy, { bokeh })`: motas lejos y bokeh cerca de la cámara, con paralaje (dx, dy: lo que se ha
  movido la cámara). Da profundidad: va en casi todos los planos.
- `k.rayosLuz(g, t, x, y, ang, ancho, largo, al)`: rayos de luz que se mueven despacio.
- `k.bloom(g, fuerza)`: lo que brilla se derrama alrededor. 0,3-0,4 normal, 0,6-0,7 en lo que es todo luz.
- `k.golpeZoom(t, t0, fuerza)`: un golpe de zoom en la palabra fuerte (multiplica el zoom de la cámara).
- `k.palabraAnimada(g, texto, x, y, t, t0, { tam, sale })`: una o dos palabras grandes, letra a letra, dentro de la
  escena («SILENCIO», «AMÉN»). Subraya, no repite cada frase: dos o tres por vídeo como mucho, fuera de y 318-482.

Un `acabado(g, t, { dx, dy, bloom, velo })` en el `mundo.js` del proyecto (atmósfera + bloom + viñeta + grano) evita
repetirlo en cada plano.

## 6. La música de fondo

`node motor/musica.mjs <proyecto>` hace una música propia (cuerdas, piano que va a más, bajo a la mitad) que dura lo
que el vídeo: `--animo esperanza|calma|intima`. Con `--archivo pista.mp3` usa una pista del creador (con su licencia).
`render.mjs` la mezcla sola por debajo de la voz y la aparta cuando habla; ajustes en `guion.json`,
`"musica": { "db": -19, "pausa": 6 }`. Sin música no se entrega un vídeo, salvo que el creador diga que no la quiere.
