# Motor 3D

Escenas 3D de verdad (Three.js en la tarjeta gráfica, con luz, sombras, cielo, niebla y brillo) para los videos de
siempre. No sustituye al motor de `motor/`: lo alimenta. Un plano 3D es un plano normal que muestra fotogramas que el
motor 3D dibujó antes. Subtítulos, transiciones, voz, efectos, música, `render`, `ver`, `revisar` y `portada` funcionan
igual que siempre. Se pueden mezclar planos 2D y 3D en el mismo video.

## Cómo se usa

1. **El plano** (como siempre, en `video/planos/`), con `plano3d`:

   ```js
   // proyectos/<p>/video/planos/03-plaza.js
   import { plano3d } from "../../../../motor3d/puente.mjs";
   export const desde = "plaza";
   export const entrada = "corte";
   export const dibuja = plano3d(import.meta.url);
   ```

   `plano3d(import.meta.url, { encima(g, t) {...} })` dibuja algo en 2D por encima (con `#kit`).
   `{ escena: "03-plaza" }` usa la escena de otro plano (dos planos seguidos con la misma escena y otra cámara).

2. **Su escena 3D**, con el mismo nombre, en `video3d/`:

   ```js
   // proyectos/<p>/video3d/03-plaza.js
   import * as k from "kit3d";
   import { v } from "voz3d";              // la voz: v.t("palabra"), v.t("palabra", 2), v.fin("palabra")...
   export default function ({ desde, hasta }) {   // se monta una vez
     const E = k.escena({ cielo: "dia" });
     const M = k.pueblo(E, { gente: 16 });
     const yo = k.personaje(E, k.ROPAS.protagonista);
     const cam = k.ruta([[desde, { pos: [30, 25, 50], mira: [0, 3, 0] }], [hasta, { pos: [6, 6, 20], mira: [0, 4, 8] }]]);
     return (t) => {                        // cada fotograma; t = segundo del video
       yo.poner({ pos: [0, 0, 8], rumbo: 0, pose: k.poseAnda(t * 9), cara: "feliz", parpadeo: k.parpadeo(t, 3) });
       k.camara(E, cam(t), { t, mano: 0.5 });
     };
   }
   ```

   Todo depende solo de `t` (nada de `Math.random()` ni de contadores): el mismo segundo sale siempre igual.

3. **Preparar el 3D y hacer el render de siempre:**

   ```
   node motor3d/preparar.mjs <proyecto>
   node motor/render.mjs <proyecto> --borrador
   ```

   `preparar` solo vuelve a dibujar las escenas que cambiaron (la escena, el kit 3D o la voz). Para mirar una escena sin
   dibujarla entera: `--fotogramas 120,300` (fotograma = segundo × 30) y mira `video3d/.cache/<escena>/120.jpg`.
   `--solo 03-plaza` para una sola. `--forzar` para rehacerla.

## Lo que trae `kit3d`

- **Escena:** `k.escena({ cielo, niebla: [cerca, lejos] | false, sol, fov, post })`.
  - Cielos: `dia`, `tarde`, `atardecer`, `amanecer`, `nublado`, `noche` (estrellas), `rojo`, `tormenta`, `interior`,
    `espacio`.
  - `post`: `{ bloom, umbral, vineta, grano, saturacion, contraste, tinte: ["#ff0000", 0.2], calidez }`.
  - `E.pon(obj)`, `E.mira(pos, objetivo, { fov, giro })`, `E.sombraEn(centro, radio)` (dónde caen las sombras
    nítidas: ponlo donde está la acción), `E.cieloA("noche", u)` (cambia el cielo en vivo), `E.anima((t) => ...)`.
- **Cámara:** `k.ruta([[t, { pos, mira, fov }], ...])`, `k.orbita(centro, radio, altura, angulo)`.
  - `k.camara(E, c, { t, golpes: [t1], fuerza, mano })`: golpes = sacudidas; mano = cámara en mano.
- **Personajes Roblox:** `k.personaje(E, k.ROPAS.x)`. Ropas listas: protagonista, madre, padre, alcalde, guardia,
  policia, medico, obrero, nina, nino, abuela, rico, rica, comun, comun2, pobre, deportista, chef, noob, bebe. También
  puedes dar una propia: `{ piel, camisa, mangas, pantalon, zapatos, pelo: { estilo, color }, sombrero: { tipo, color },
  detalle, accesorio }`.
  - `p.poner({ pos, rumbo, esc, pose, cara, parpadeo, boca, mira: [x, y], ojosRojos, tumbado, visible })`.
  - Poses: `poseAnda(fase)`, `poseCorre(fase)`, `poseSostiene(u)`, `poseBrazosArriba(u, fase)`, `poseSenala(lado)`,
    `poseSaluda(fase)`, `poseSentado()`, `poseManosCabeza(u)`, `poseCruzado()`, `poseHabla(t)`, `poseRespira(t)`,
    `poseBaila(t)`. Mézclalas con `mezPose(a, b, u)`.
  - Caras: normal, feliz, sonrisa, risa, susto, miedo, triste, llora, preocupada, decidido, enojado, sorpresa, dormido,
    grita, guino, sospecha, pensando, aburrido, enamorado, malvado. `boca: k.bocaHabla(t, a, b)` mientras habla.
  - `p.sostener(obj, 1)` lo pega a la mano derecha. `p.donde("cabeza" | "ojos" | "mano-d" | "mano-i" | "pies")`.
- **Mundos completos:** `k.pueblo(E, {...})`, `k.ciudad(E, {...})`, `k.parque(E, {...})`, `k.sala(E, {...})`.
  - Opciones: `noche`, `gente`, `semilla`…
  - Devuelven `puntos` útiles (fuente, frente, cruce, lago, sofá…) y se animan solos: brisa, agua, tráfico y gente.
  - En la plaza del pueblo, los ejes de las calles quedan libres para la cámara.
- **Objetos:**
  - Edificios: casa, edificio, tienda.
  - Naturaleza: arbol (redondo, pino, palmera, otono, cerezo, seco), arbusto, flores, roca, montana, nube.
  - Suelos y agua: suelo, calle, cebra, plazaCircular, agua.
  - Vehículos: auto (sedan, taxi, policia, camioneta, bus, deportivo, ambulancia), bici.
  - Mobiliario urbano: banca, mesa, silla, sombrilla, farol, fuente, pozo, escalera, valla, seto, buzon, hidrante,
    basurero, cono, semaforo, letrero, puesto.
  - Parque: columpio, tobogan.
  - Interiores: cama, sofa, television, estante, lampara, puerta, cuarto.
  - Cosas sueltas: cajaMisterio, llave, globo, moneda.
  - Piezas para construir lo que falte: bloque, cilindro, esfera.
  - Todos aceptan `{ pos, rumbo, esc }`. Algunos se animan: `auto.rodar(d)`, `auto.sirena(t)`, `puerta.abrir(u)`,
    `cajaMisterio.abrir(u)`, `fuente.agua(t)`, `arbol.brisa(t)`.
- **Gente:** `k.multitud(E, { n, zona, mira, animo: "quieto" | "anima" | "habla" | "saluda" | "pasea" | "mezcla" })`.
  Luego `mover(t)` en cada fotograma, o regístralo: `E.anima(m.mover)`.
- **Efectos:** `k.particulas(E, "polvo" | "chispas" | "confeti" | "humo" | "lluvia" | "nieve" | "hojas" | "brillos" |
  "magia", {...})`, `k.rafaga(E, { en, centro })`, `k.haz`, `k.aura`, `k.luz`, `k.foco`.
- **Texturas** (dibujadas, sin archivos): `texCesped`, `texAdoquin`, `texAsfalto`, `texBaldosa`, `texMadera`,
  `texLadrillo`, `texPiedra`, `texTejas`, `texAgua`, `texFachada`, `texLetrero`. Úsalas con
  `k.mat("#fff", { mapa: k.texMadera() })`.
- **Modelos .glb** (Kenney, Quaternius, CC0), en `motor3d/modelos/` o `video3d/modelos/`:
  `export async function antes() { ... await k.cargarModelo("/motor3d/modelos/x.glb") }`.
- **Utilidades** (como el kit 2D): `tramo`, `suave`, `entra`, `sale`, `rebote`, `pulso`, `sacudida`, `azar`, `ruido`,
  `parpadeo`, `claves`, `recorrido`. Y `k.THREE` para lo que no esté.

## Medidas

El personaje mide 5,2 de alto y 4 de ancho con los brazos. La puerta de una casa mide 2,6. Una calle mide 9-12 de ancho y
un auto 7 de largo. El suelo es y = 0 y el frente de todo mira a +z con `rumbo: 0`.

## Si algo falla

- `node motor3d/probar.mjs` comprueba el navegador, la tarjeta gráfica y dibuja una escena de prueba.
- El motor 3D necesita Chrome o Edge instalados (usa el que haya). Si dice que dibuja «sin tarjeta gráfica», irá lento
  pero saldrá igual.
- Un error en una escena dice el archivo, el segundo y la línea.
- Los fotogramas pesan: `video3d/.cache/` se puede borrar cuando el video esté terminado; se rehace solo.
