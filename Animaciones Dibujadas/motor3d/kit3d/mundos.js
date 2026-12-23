// Mundos listos: un pueblo con plaza, una ciudad, un parque y una casa por dentro. Llenan la escena entera (suelo,
// edificios, árboles, autos, gente, montañas y nubes al fondo) y se animan solos (brisa, agua, autos que pasan).
// Devuelven puntos útiles para poner personajes y cámaras.
//
//   const E = k.escena({ cielo: "dia" });
//   const M = k.pueblo(E, { semilla: 3, gente: 14 });
//   // M.centro, M.puntos.fuente, M.puntos.banca1 ...
import * as O from "./objetos.js";
import { multitud } from "./multitud.js";
import { azar, elige } from "./util.js";
import { texAdoquin, texCesped, texBaldosa } from "./texturas.js";

// Lo que se pone igual en todos los exteriores: horizonte de montañas y nubes.
function horizonte(E, r, o = {}) {
  const n = o.montanas ?? 9, R = o.radio ?? 420;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + r() * 0.3, d = R + r() * 120;
    E.pon(O.montana({ pos: [Math.sin(a) * d, -2, Math.cos(a) * d], alto: 70 + r() * 90, ancho: 140 + r() * 120, color: elige(r, ["#6f9a5a", "#5f8a5a", "#7aa06a", "#8aa0a8"]), nieve: r() < 0.3, semilla: i + 1 }));
  }
  const nubes = [];
  for (let i = 0; i < (o.nubes ?? 10); i++) {
    const a = r() * Math.PI * 2, d = 140 + r() * 220;
    const nb = O.nube({ pos: [Math.sin(a) * d, 70 + r() * 50, Math.cos(a) * d], tam: 7 + r() * 6, semilla: i + 3 });
    nubes.push([nb, nb.position.x, 0.6 + r()]); E.pon(nb);
  }
  E.anima((t) => { for (const [nb, x0, v] of nubes) nb.position.x = x0 + t * v; });
}
// Mece todos los árboles y anima agua/fuentes/columpios que haya en la lista.
function vida(E, cosas) {
  E.anima((t) => { for (const c of cosas) { c.brisa?.(t); c.agua?.(t); c.ondas?.(t); c.mecer?.(t); } });
}
// Un auto que recorre una línea recta en bucle: de a a b (x,z), velocidad en unidades/s.
export function trafico(E, autos) {
  const lista = autos.map((d, i) => { const obj = O.auto({ tipo: d.tipo, color: d.color, luces: d.luces, semilla: d.semilla ?? i + 20 }); E.pon(obj); return { obj, d }; });
  E.anima((t) => {
    for (const { obj, d } of lista) {
      const dx = d.b[0] - d.a[0], dz = d.b[1] - d.a[1], L = Math.hypot(dx, dz);
      const s = ((t * d.vel + (d.desfase ?? 0)) % L + L) % L, u = s / L;
      obj.position.set(d.a[0] + dx * u, d.y ?? 0, d.a[1] + dz * u);
      obj.rotation.y = Math.atan2(dx, dz); obj.rodar(t * d.vel); obj.sirena(t);
    }
  });
  return lista.map((x) => x.obj);
}

// ── el pueblo con su plaza ────────────────────────────────────────────────────────────────────────
// o: { semilla, noche, gente (n), radio (de la plaza), fuente (true), montanas, nubes, autos (true) }
export function pueblo(E, o = {}) {
  const r = azar(o.semilla ?? 3), R = o.radio ?? 18, noche = !!o.noche, cosas = [];
  E.pon(O.suelo({ mapa: texCesped([60, 60]), tam: 1200 }));
  E.pon(O.plazaCircular({ radio: R, mapa: texAdoquin([12, 12]) }));
  // calles que salen de la plaza en cruz
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; E.pon(O.calle({ largo: 160, ancho: 9, pos: [Math.sin(a) * (R + 80), 0, Math.cos(a) * (R + 80)], rumbo: a })); }
  if (o.fuente ?? true) { const f = O.fuente({ radio: 4.5 }); E.pon(f); cosas.push(f); }
  // anillo de casas y tiendas alrededor de la plaza (entre las calles)
  const casas = [], nombres = ["PANADERÍA", "TIENDA", "CAFÉ", "FARMACIA", "HELADOS", "FLORES", "LIBROS", "JUGUETES"];
  for (let c = 0; c < 4; c++) for (let j = 0; j < 3; j++) {
    const a = (c * Math.PI) / 2 + Math.PI / 4 + (j - 1) * 0.36, d = R + 9 + (j === 1 ? 0 : 1.5);
    const pos = [Math.sin(a) * d, 0, Math.cos(a) * d], rumbo = a + Math.PI;
    const g = (c + j) % 3 === 0
      ? O.tienda({ pos, rumbo, nombre: nombres[(c * 3 + j) % nombres.length], noche, toldo: elige(r, [["#e8473b", "#ffffff"], ["#3f7fd6", "#ffffff"], ["#4caf50", "#f2e6c9"], ["#f2c94c", "#ffffff"]]), semilla: c * 10 + j })
      : O.casa({ pos, rumbo, pisos: 1 + (r() < 0.5 ? 1 : 0), noche, ancho: 8 + Math.round(r() * 2), semilla: c * 10 + j + 1 });
    E.pon(g); casas.push(g);
  }
  // segunda fila, más lejos (para que el fondo nunca esté vacío)
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + 0.1, d = R + 30 + r() * 14;
    if (Math.abs(Math.sin(a * 2)) < 0.18) continue; // deja libres las calles
    E.pon(O.casa({ pos: [Math.sin(a) * d, 0, Math.cos(a) * d], rumbo: a + Math.PI, pisos: 1 + Math.floor(r() * 2), noche, semilla: 100 + i }));
  }
  // árboles, faroles y bancas en el borde de la plaza
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8, p = [Math.sin(a) * (R - 2.5), 0, Math.cos(a) * (R - 2.5)];
    const ar = O.arbol({ pos: p, alto: 8, tipo: i % 4 === 3 ? "cerezo" : "redondo", semilla: i + 40 }); E.pon(ar); cosas.push(ar);
    // faroles y bancas a los lados de cada árbol, nunca en los ejes de las calles (por donde mira la cámara)
    const af = Math.PI / 14; const pf = [Math.sin(a + af) * (R - 1.2), 0, Math.cos(a + af) * (R - 1.2)];
    E.pon(O.farol({ pos: pf, luz: noche, alto: 6.5 }));
    E.pon(O.banca({ pos: [Math.sin(a - af * 1.4) * (R - 3), 0, Math.cos(a - af * 1.4) * (R - 3)], rumbo: a - af * 1.4 + Math.PI }));
    E.pon(O.flores({ pos: [Math.sin(a) * (R - 2.5), 0, Math.cos(a) * (R - 2.5)], radio: 1.6, n: 10, semilla: i }));
  }
  // árboles sueltos en el pasto
  for (let i = 0; i < ((o.bosque ?? true) ? 40 : 0); i++) {
    const a = r() * Math.PI * 2, d = R + 50 + r() * 120;
    if (Math.abs(Math.sin(a * 2)) < 0.12) continue;
    const ar = O.arbol({ pos: [Math.sin(a) * d, 0, Math.cos(a) * d], tipo: elige(r, ["redondo", "redondo", "pino"]), alto: 9 + r() * 5, semilla: 200 + i }); E.pon(ar); cosas.push(ar);
  }
  // detalles: puestos, buzón, hidrante, basureros
  E.pon(O.puesto({ pos: [R * 0.55, 0, -R * 0.35], rumbo: -0.6, colores: ["#e8473b", "#ffffff"], semilla: 2 }));
  E.pon(O.puesto({ pos: [-R * 0.55, 0, -R * 0.4], rumbo: 0.6, colores: ["#3f7fd6", "#ffffff"], semilla: 5 }));
  E.pon(O.buzon({ pos: [R + 2, 0, 5.5] })); E.pon(O.hidrante({ pos: [-(R + 2), 0, 5.8] })); E.pon(O.basurero({ pos: [5.5, 0, R + 2] }));
  // autos estacionados y uno que pasa
  if (o.autos ?? true) {
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, d = R + 14; E.pon(O.auto({ pos: [Math.sin(a) * d + Math.cos(a) * 3, 0, Math.cos(a) * d - Math.sin(a) * 3], rumbo: a, semilla: 60 + i, luces: noche })); }
    trafico(E, [{ a: [-2.5, 260], b: [-2.5, R + 10], vel: 9, semilla: 70, luces: noche }, { a: [R + 10, 2.5], b: [260, 2.5], vel: 7, semilla: 71, desfase: 60, luces: noche }]);
  }
  horizonte(E, r, o);
  vida(E, cosas);
  const gente = o.gente ? multitud(E, { n: o.gente, zona: [-R + 4, -R + 4, R - 4, R - 4], semilla: (o.semilla ?? 3) + 5, animo: o.animo ?? "mezcla", separacion: 3 }) : null;
  // quitar a quien quede dentro de la fuente
  if (gente) for (const g of gente.gente) if (Math.hypot(g.pos[0], g.pos[2]) < 6.5) { const a = Math.atan2(g.pos[0], g.pos[2]); g.pos = [Math.sin(a) * 7.5, 0, Math.cos(a) * 7.5]; }
  if (gente) E.anima(gente.mover);
  E.sombraEn([0, 0, 0], R + 14);
  return { centro: [0, 0, 0], radio: R, casas, gente, puntos: { fuente: [0, 0, 0], frente: [0, 0, R - 5], banca1: [Math.sin(Math.PI / 8 - Math.PI / 10) * (R - 3), 0, Math.cos(Math.PI / 8 - Math.PI / 10) * (R - 3)], calleSur: [0, 0, R + 20] } };
}

// ── la ciudad ─────────────────────────────────────────────────────────────────────────────────────
// Rejilla de manzanas con edificios, calles con tráfico, semáforos y gente en las banquetas.
// o: { semilla, noche, manzanas (3: 3×3), tam (de cada manzana), alto: [min, max], gente, trafico }
export function ciudad(E, o = {}) {
  const r = azar(o.semilla ?? 5), N = o.manzanas ?? 3, S = o.tam ?? 34, C = 12, paso = S + C, noche = !!o.noche;
  const [amin, amax] = o.alto ?? [14, 46];
  E.pon(O.suelo({ color: "#3b3e45", tam: 1600 }));
  const ext = ((N + 4) * paso) / 2;
  const tiendas = ["CAFÉ", "PIZZA", "BANCO", "HOTEL", "CINE", "MODA", "MARKET", "FARMACIA", "GYM", "TACOS", "SUSHI", "BURGER"];
  for (let i = -N - 1; i <= N + 1; i++) for (let j = -N - 1; j <= N + 1; j++) {
    const cx = i * paso, cz = j * paso, lejos = Math.max(Math.abs(i), Math.abs(j)) > N;
    E.pon(O.bloque(S, 0.3, S, "#b8b2aa", cx, 0.15, cz));
    if (i === 0 && j === 0 && o.plaza !== false) { // la manzana del centro es una plaza
      E.pon(O.suelo({ tam: S - 3, mapa: texBaldosa([8, 8]), pos: [cx, 0.32, cz] }));
      const f = O.fuente({ pos: [cx, 0.3, cz], radio: 4 }); E.pon(f); E.anima((t) => f.agua(t));
      for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + Math.PI / 4; const ar = O.arbol({ pos: [cx + Math.sin(a) * 11, 0.3, cz + Math.cos(a) * 11], semilla: k + 9 }); E.pon(ar); E.anima((t) => ar.brisa(t)); E.pon(O.banca({ pos: [cx + Math.sin(a + 0.5) * 9, 0.3, cz + Math.cos(a + 0.5) * 9], rumbo: a + 0.5 + Math.PI })); }
      continue;
    }
    // 2×2 edificios por manzana
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const w = S / 2 - 1.5, h = lejos ? amin + r() * (amax - amin) * 1.4 : amin + r() * (amax - amin);
      const frente = Math.abs(dz) > 0 ? (dz > 0 ? 0 : Math.PI) : 0;
      E.pon(O.edificio({ pos: [cx + dx * (S / 4), 0.3, cz + dz * (S / 4)], rumbo: frente, ancho: w, fondo: w, alto: Math.round(h), noche, tienda: !lejos && r() < 0.6 ? elige(r, tiendas) : null, colorTienda: elige(r, ["#c0392b", "#2f6fd6", "#2e7d32", "#8e5bd6", "#e8853d"]), balcones: r() < 0.3, semilla: (i + 9) * 31 + (j + 9) * 7 + dx + dz * 3 }));
    }
    if (!lejos) for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; E.pon(O.farol({ pos: [cx + Math.sin(a) * (S / 2 - 0.8), 0.3, cz + Math.cos(a) * (S / 2 - 0.8)], luz: noche && (i + j + k) % 2 === 0, alto: 7 })); const ar = O.arbol({ pos: [cx + Math.sin(a + 0.4) * (S / 2 - 1.2), 0.3, cz + Math.cos(a + 0.4) * (S / 2 - 1.2)], alto: 7, semilla: i * 9 + j * 3 + k }); E.pon(ar); E.anima((t) => ar.brisa(t)); }
  }
  // líneas de las calles y pasos de cebra en los cruces
  for (let i = -N - 1; i <= N; i++) {
    const m = (i + 0.5) * paso;
    E.pon(O.calle({ largo: ext * 2, ancho: C, banqueta: 0.01, pos: [m, 0, 0] }));
    E.pon(O.calle({ largo: ext * 2, ancho: C, banqueta: 0.01, pos: [0, 0.005, m], rumbo: Math.PI / 2 }));
  }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) { const x = (i + 0.5) * paso, z = (j + 0.5) * paso; E.pon(O.cebra({ ancho: C, pos: [x, 0.02, z + C / 2 + 2] })); E.pon(O.semaforo({ pos: [x + C / 2 + 0.8, 0.3, z + C / 2 + 0.8], rumbo: Math.PI, luz: elige(r, ["rojo", "verde", "verde"]) })); }
  // tráfico por las calles
  if (o.trafico ?? true) {
    const lista = [];
    for (let i = -N; i < N; i++) {
      const m = (i + 0.5) * paso;
      lista.push({ a: [m - 2.8, -ext], b: [m - 2.8, ext], vel: 10 + r() * 5, desfase: r() * 200, tipo: elige(r, ["sedan", "taxi", "sedan", "camioneta", "bus", "policia"]), luces: noche });
      lista.push({ a: [m + 2.8, ext], b: [m + 2.8, -ext], vel: 10 + r() * 5, desfase: r() * 200, tipo: elige(r, ["sedan", "taxi", "deportivo", "camioneta"]), luces: noche });
      lista.push({ a: [-ext, m + 2.8], b: [ext, m + 2.8], vel: 9 + r() * 5, desfase: r() * 200, tipo: elige(r, ["sedan", "taxi", "camioneta"]), luces: noche });
    }
    trafico(E, lista);
  }
  // gente en las banquetas
  let gente = null;
  if (o.gente) {
    const puntos = [];
    for (let k = 0; k < o.gente; k++) { const i = Math.floor(r() * 2 * N) - N, j = Math.floor(r() * 2 * N) - N, lado = r() < 0.5 ? -1 : 1; const x = i * paso + lado * (S / 2 - 1.6), z = j * paso + (r() - 0.5) * (S - 4); puntos.push(r() < 0.5 ? [x, z] : [z, x]); }
    gente = multitud(E, { puntos, semilla: (o.semilla ?? 5) + 3, animo: "mezcla" });
    for (const g of gente.gente) g.pos[1] = 0.3;
    E.anima(gente.mover);
  }
  horizonte(E, r, { radio: ext + 300, montanas: 6, nubes: o.nubes ?? 8 });
  E.sombraEn([0, 0, 0], 60);
  return { centro: [0, 0, 0], paso, calle: C, gente, puntos: { cruce: [paso / 2, 0, paso / 2], plaza: [0, 0.3, 0], avenida: [paso / 2, 0, 0] } };
}

// ── el parque ─────────────────────────────────────────────────────────────────────────────────────
// o: { semilla, gente, lago (true), juegos (true), noche }
export function parque(E, o = {}) {
  const r = azar(o.semilla ?? 7), cosas = [];
  E.pon(O.suelo({ mapa: texCesped([60, 60]), tam: 1200 }));
  // caminos de tierra en cruz
  E.pon(O.bloque(4, 0.06, 140, "#c9a878", 0, 0.03, 0)); E.pon(O.bloque(140, 0.06, 4, "#c9a878", 0, 0.03, 0));
  if (o.lago ?? true) { const a = O.agua({ radio: 12, pos: [-24, 0, -20] }); E.pon(a); cosas.push(a); for (let i = 0; i < 8; i++) { const an = (i / 8) * 6.28; E.pon(O.roca({ pos: [-24 + Math.sin(an) * 13.5, 0, -20 + Math.cos(an) * 13.5], tam: 0.8 + r() * 0.8, semilla: i })); } }
  if (o.juegos ?? true) { const c = O.columpio({ pos: [20, 0, -18] }); E.pon(c); cosas.push(c); E.pon(O.tobogan({ pos: [30, 0, -12], rumbo: -0.5 })); E.pon(O.suelo({ tam: 26, color: "#e6d3a3", pos: [24, 0.04, -16] })); }
  for (let i = 0; i < 70; i++) {
    const x = (r() - 0.5) * 220, z = (r() - 0.5) * 220;
    if (Math.abs(x) < 5 || Math.abs(z) < 5 || Math.hypot(x + 24, z + 20) < 16 || Math.hypot(x - 24, z + 16) < 16) continue;
    const ar = O.arbol({ pos: [x, 0, z], tipo: elige(r, ["redondo", "redondo", "pino", "otono", "cerezo"]), alto: 8 + r() * 5, semilla: i + 300 }); E.pon(ar); cosas.push(ar);
    if (r() < 0.3) E.pon(O.arbusto({ pos: [x + 3, 0, z + 2], flores: r() < 0.5 ? elige(r, ["#f28db2", "#f2c94c", "#ffffff"]) : null, semilla: i }));
  }
  for (let i = -3; i <= 3; i++) if (i) { E.pon(O.banca({ pos: [3.6, 0, i * 12], rumbo: -Math.PI / 2 })); E.pon(O.farol({ pos: [-3, 0, i * 12 + 6], luz: !!o.noche })); E.pon(O.basurero({ pos: [3.4, 0, i * 12 + 3] })); }
  E.pon(O.puesto({ pos: [10, 0, 8], rumbo: -Math.PI / 2, colores: ["#f28db2", "#ffffff"] }));
  E.pon(O.mesa({ pos: [14, 0, 14] })); E.pon(O.sombrilla({ pos: [14, 0, 14] })); for (const a of [0, 2.1, 4.2]) E.pon(O.silla({ pos: [14 + Math.sin(a) * 2.2, 0, 14 + Math.cos(a) * 2.2], rumbo: a + Math.PI }));
  E.pon(O.bici({ pos: [5, 0, -6], rumbo: 0.4 }));
  horizonte(E, r, o);
  vida(E, cosas);
  const gente = o.gente ? multitud(E, { n: o.gente, zona: [-30, -30, 30, 30], semilla: (o.semilla ?? 7) + 1, animo: "mezcla", separacion: 4 }) : null;
  if (gente) E.anima(gente.mover);
  E.sombraEn([0, 0, 0], 40);
  return { centro: [0, 0, 0], gente, puntos: { lago: [-24, 0, -20], juegos: [24, 0, -16], camino: [0, 0, 10], mesa: [14, 0, 14] } };
}

// ── una casa por dentro ───────────────────────────────────────────────────────────────────────────
// Sala con sofá, tele, estante, lámpara, mesa y ventana. o: { noche, pared, ancho, fondo }
export function sala(E, o = {}) {
  const W = o.ancho ?? 22, D = o.fondo ?? 18;
  E.pon(O.cuarto({ ancho: W, fondo: D, alto: 9, pared: o.pared ?? "#dfe8d8", noche: o.noche }));
  E.pon(O.sofa({ pos: [-3, 0, 2], rumbo: Math.PI * 0.95, color: o.sofa ?? "#3f7fd6" }));
  const tv = O.television({ pos: [-3, 0, -D / 2 + 1.2] }); E.pon(tv);
  E.pon(O.estante({ pos: [W / 2 - 1.2, 0, -2], rumbo: -Math.PI / 2 }));
  E.pon(O.lampara({ pos: [-W / 2 + 2, 0, -D / 2 + 2] }));
  E.pon(O.mesa({ pos: [5, 0, 3], redonda: false, ancho: 4.5, fondo: 3 }));
  for (const [x, z, a] of [[3.2, 3, Math.PI / 2], [6.8, 3, -Math.PI / 2]]) E.pon(O.silla({ pos: [x, 0, z], rumbo: a }));
  E.pon(O.suelo({ tam: 9, color: "#c0392b", pos: [-3, 0.02, -1] }));
  E.pon(O.puerta({ pos: [-W / 2 + 0.2, 0, 4], rumbo: Math.PI / 2 }));
  E.sombraEn([0, 0, 0], 16);
  return { centro: [0, 0, 0], tv, puntos: { sofa: [-3, 0, 2], tele: [-3, 0, -D / 2 + 1.2], mesa: [5, 0, 3] } };
}
