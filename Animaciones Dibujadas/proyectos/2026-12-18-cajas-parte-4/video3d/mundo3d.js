// Lo que comparten las escenas 3D de la parte 4: la ciudad amurallada, el páramo de fuera, la criatura (el hermano),
// los guardias con lanzas, los rayos, la onda de luz y las ciudades lejanas.
import * as k from "kit3d";
const THREE = k.THREE;

export const RM = 78, ALTO_M = 34, PUERTA = 13;     // radio, alto de la muralla y ancho de sus puertas (en los 4 ejes)
// El cielo rojo de la noche de las criaturas (oscuro arriba, horizonte encendido, luz cálida que deja ver todo).
export const CIELO_ROJO = { arriba: "#1c0714", horizonte: "#c4381f", abajo: "#4a1410", sol: [-0.35, 0.4, 0.65], colorSol: "#ff9a6a", fuerzaSol: 2.4, cieloLuz: "#9a5a7a", sueloLuz: "#3a1a1c", ambiente: 1.0, niebla: "#6a2220", nubes: 0.5, estrellas: 0.6, exposicion: 1.12 };
export const ROPA = {
  prota: k.ROPAS.protagonista,
  madre: k.ROPAS.madre,
  alcalde: k.ROPAS.alcalde,
  guardia: { ...k.ROPAS.guardia, camisa: "#2a1a24", mangas: "#2a1a24", pantalon: "#1a1016", sombrero: { tipo: "casco", color: "#3a0e14" } },
  hermano: { piel: "#e8b88a", camisa: "#5b2a86", mangas: "#5b2a86", pantalon: "#23262d", zapatos: "#f4f4f4", pelo: { estilo: "despeinado", color: "#1a1a1a" }, detalle: "sudadera" },
};

// ── el páramo de fuera ────────────────────────────────────────────────────────────────────────────
export function paramo(E, { desde = RM + 2, semilla = 4, flores = 0 } = {}) {
  const r = k.azar(semilla);
  const suelo = new THREE.Mesh(new THREE.RingGeometry(desde, 900, 64, 1), k.mat("#ffffff", { mapa: k.texTierra([60, 60], "#7a6650"), rugoso: 1 }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.y = 0.06; suelo.receiveShadow = true; E.pon(suelo);
  for (let i = 0; i < 60; i++) {
    const a = r() * Math.PI * 2, d = desde + 10 + r() * 220;
    if (Math.abs(Math.sin(a * 2)) < 0.06 && d < 200) continue;
    if (i % 3 === 0) E.pon(k.arbol({ tipo: "seco", pos: [Math.sin(a) * d, 0, Math.cos(a) * d], alto: 7 + r() * 5, semilla: i }));
    else E.pon(k.roca({ pos: [Math.sin(a) * d, 0, Math.cos(a) * d], tam: 1 + r() * 2.5, color: "#6e655c", semilla: i }));
  }
  if (flores) for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = desde + 6 + r() * 60; E.pon(k.flores({ pos: [Math.sin(a) * d, 0.05, Math.cos(a) * d], n: 8, radio: 2, semilla: i })); }
}

// ── la muralla ────────────────────────────────────────────────────────────────────────────────────
// Un anillo de tramos de piedra con almenas y torres, con una puerta en cada eje. derrumbe(t, t0, dura): cada tramo
// brilla en dorado y se hunde (con un orden que sale del centro de la onda: se le pasa el ángulo de la cámara).
export function muralla(E, { radio = RM, alto = ALTO_M, n = 60, semilla = 2 } = {}) {
  const r = k.azar(semilla);
  const piedra = new THREE.MeshStandardMaterial({ map: k.texPiedra([3, 4], "#8d8478"), roughness: 0.95, emissive: new THREE.Color("#ffc94a"), emissiveIntensity: 0 });
  const oscura = new THREE.MeshStandardMaterial({ color: "#5d564e", roughness: 1, emissive: new THREE.Color("#ffc94a"), emissiveIntensity: 0 });
  const tramos = [], ancho = (2 * Math.PI * radio) / n + 0.3;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;  // el tramo 0 está en +z (la puerta sur)
    const enPuerta = i % (n / 4) === 0;
    const g = new THREE.Group();
    if (enPuerta) { // arco de la puerta
      g.add(k.bloque(ancho, 8, 6, piedra, 0, alto - 4, 0));
      for (const s of [-1, 1]) g.add(k.bloque(1.2, alto - 8, 6, oscura, s * (ancho / 2 - 0.6), (alto - 8) / 2, 0));
    } else {
      g.add(k.bloque(ancho, alto, 5, piedra, 0, alto / 2, 0));
      g.add(k.bloque(ancho + 0.2, 1.2, 5.6, oscura, 0, alto * 0.35, 0));
    }
    for (let j = 0; j < 2; j++) g.add(k.bloque(ancho / 4, 2.2, 5.4, piedra, (j - 0.5) * ancho / 2, alto + 1.1, 0));
    g.position.set(Math.sin(a) * radio, 0, Math.cos(a) * radio); g.rotation.y = a;
    if (i % 6 === 3 && !enPuerta) { // torre
      const torre = k.cilindro(4.2, 4.6, alto + 10, piedra, 0, (alto + 10) / 2, 0, 10); g.add(torre);
      g.add(new THREE.Mesh(new THREE.ConeGeometry(5.6, 7, 10), k.mat("#4a1c22", { plano: true }))).position.y = alto + 13.5;
      const antorcha = k.bloque(0.8, 1.2, 0.8, k.mat("#ff7a2a", { emite: 2.5 }), 0, alto + 2, 4.6); g.add(antorcha);
    }
    E.pon(g);
    tramos.push({ g, a, orden: r() * 0.4, y0: 0 });
  }
  const M = {
    tramos, piedra, oscura,
    // u por tramo: 0 de pie, 1 hundido. retraso(a) = cuánto tarda en llegarle la onda a ese ángulo.
    derrumbe(t, t0, dura = 1.6, retraso = () => 0) {
      let brillo = 0;
      for (const s of tramos) {
        const u = k.tramo(t, t0 + retraso(s.a) + s.orden, t0 + retraso(s.a) + s.orden + dura);
        s.g.position.y = -alto * 1.15 * k.sale(u);
        s.g.rotation.z = 0.25 * Math.sin(s.a * 7) * u;
        s.g.visible = u < 1;
        brillo = Math.max(brillo, Math.sin(Math.PI * Math.min(1, u * 1.5)));
      }
      piedra.emissiveIntensity = oscura.emissiveIntensity = 0.45 * brillo;
    },
  };
  return M;
}

// ── la ciudad entera (dentro de la muralla) ───────────────────────────────────────────────────────
export function ciudad(E, { noche = true, gente = 16, semilla = 3, muros = true, animo = "mezcla", flores = 0, fuente = true, libre = 0 } = {}) {
  const P = k.pueblo(E, { semilla, gente, noche, bosque: false, animo, fuente });
  if (libre && P.gente) alejar(P.gente, libre);
  paramo(E, { flores });
  const M = muros ? muralla(E) : null;
  return { ...P, muralla: M };
}

// Aparta a la gente del centro de la plaza: nadie más cerca que «r» (para que no tape a los protagonistas ni a la cámara).
export function alejar(multitud, r) {
  for (const g of multitud.gente) { const d = Math.hypot(g.pos[0], g.pos[2]); if (d < r) { const a = d > 0.01 ? Math.atan2(g.pos[0], g.pos[2]) : g.fase; const nd = r + (g.fase % 1) * 3; g.pos[0] = Math.sin(a) * nd; g.pos[2] = Math.cos(a) * nd; g.rumbo = a + Math.PI; } }
}

// Pone una caja en las manos de cada persona de una multitud (con la pose de sostenerla).
export function conCajas(multitud, semilla = 2) {
  const r = k.azar(semilla), mats = ["oro", "plata", "madera", "madera", "plata"];
  for (const g of multitud.gente) { g.caja = k.cajaMisterio({ material: k.elige(r, mats), lado: 1.3 }); g.p.sostener(g.caja, 1, [0.75, -1.9, 0.9]); g.animo = "sostiene"; }
}

// ── la criatura (el hermano) ──────────────────────────────────────────────────────────────────────
// Un cuerpo de bloques morado oscuro con cuernos y ojos que brillan; mide unos 10 (el protagonista, 5,2).
// poner({ pos, rumbo, esc, anda (fase), brazos: [izq, der] (hacia delante, rad), abre: [izq, der] (hacia fuera), boca (0-1),
//         ojos (0-1 brillo), cab: [giro, inclina], tumbado (0-1), arrodilla (0-1) })
export function criatura(E, { esc = 1, color = "#2c1a3c", ojos = "#ff3a1a" } = {}) {
  const raiz = new THREE.Group(), cuerpo = new THREE.Group(); raiz.add(cuerpo);
  const m = k.mat(color, { rugoso: 0.8 }), m2 = k.mat("#3a2350", { rugoso: 0.8 }), m3 = k.mat("#1c1026", { rugoso: 0.9 });
  const mOjos = new THREE.MeshStandardMaterial({ color: ojos, emissive: new THREE.Color(ojos), emissiveIntensity: 2.2 });
  const piernas = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 1.15, 3.3, 0); g.add(k.bloque(1.7, 3.3, 1.8, m3, 0, -1.65, 0, 0.2)); g.add(k.bloque(1.9, 0.6, 2.3, m, 0, -3.0, 0.2, 0.2)); cuerpo.add(g); return g; });
  const tronco = new THREE.Group(); tronco.position.y = 3.3; cuerpo.add(tronco);
  tronco.add(k.bloque(4.4, 3.8, 2.8, m, 0, 1.9, 0, 0.35));
  tronco.add(k.bloque(3.0, 2.2, 0.3, m2, 0, 2.2, 1.45, 0.1));                     // pecho
  const brazos = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 2.85, 3.3, 0); g.add(k.bloque(1.5, 3.6, 1.5, m2, 0, -1.6, 0, 0.25)); g.add(k.bloque(1.7, 1.2, 1.7, m3, 0, -3.7, 0.1, 0.3)); for (let d = -1; d <= 1; d++) g.add(k.bloque(0.35, 0.7, 0.35, "#e8dcc4", d * 0.5, -4.5, 0.55)); tronco.add(g); return g; });
  const cab = new THREE.Group(); cab.position.y = 3.8; tronco.add(cab);
  cab.add(k.bloque(3.3, 2.5, 2.9, m, 0, 1.35, 0.1, 0.35));
  for (const s of [-1, 1]) {
    const o = k.bloque(0.85, 0.5, 0.2, mOjos, s * 0.8, 1.7, 1.57); o.castShadow = false; cab.add(o);
    const c1 = k.bloque(0.55, 1.6, 0.55, m3, s * 1.4, 3.1, -0.2); c1.rotation.z = -s * 0.45; cab.add(c1);
    const c2 = k.bloque(0.35, 1.2, 0.35, "#120a18", s * 1.95, 4.0, -0.2); c2.rotation.z = -s * 0.8; cab.add(c2);
  }
  const mandibula = new THREE.Group(); mandibula.position.set(0, 0.5, -0.8); cab.add(mandibula);
  mandibula.add(k.bloque(3.0, 0.7, 2.6, m3, 0, -0.15, 0.95, 0.2));
  for (let i = -2; i <= 2; i++) mandibula.add(k.bloque(0.3, 0.4, 0.2, "#efe6d0", i * 0.55, 0.3, 2.2));
  const luz = new THREE.PointLight(ojos, 0, 6, 2); luz.position.set(0, 1.7, 3); cab.add(luz);
  if (esc !== 1) raiz.scale.setScalar(esc);
  E.pon(raiz);
  return {
    objeto: raiz, cab, brazos, piernas, mOjos,
    poner(q = {}) {
      if (q.pos) raiz.position.set(q.pos[0], q.pos[1] ?? 0, q.pos[2]);
      if (q.rumbo != null) raiz.rotation.y = q.rumbo;
      if (q.esc != null) raiz.scale.setScalar(q.esc);
      const f = q.anda, bob = f == null ? 0 : Math.abs(Math.sin(f)) * 0.25;
      const sw = f == null ? 0 : Math.sin(f) * 0.55;
      piernas[0].rotation.x = -sw; piernas[1].rotation.x = sw;
      const [bi, bd] = q.brazos ?? [sw * 0.8, -sw * 0.8], [ai, ad] = q.abre ?? [0.12, 0.12];
      brazos[0].rotation.set(-bi, 0, -ai); brazos[1].rotation.set(-bd, 0, ad);
      mandibula.rotation.x = 0.5 * (q.boca ?? 0);
      const [cg, ci] = q.cab ?? [0, 0]; cab.rotation.set(ci, cg, 0);
      const brillo = q.ojos ?? 1; mOjos.emissiveIntensity = 2.4 * brillo; luz.intensity = 4 * brillo;
      const ar = q.arrodilla ?? 0;
      piernas[0].rotation.x += -1.45 * ar; piernas[1].rotation.x += -1.45 * ar;
      tronco.rotation.x = (q.inclina ?? 0) + 0.15 * ar;
      cuerpo.position.y = bob - 2.6 * ar;
      const tu = q.tumbado ?? 0;
      cuerpo.rotation.x = (-Math.PI / 2) * tu; cuerpo.position.y += 1.5 * tu; // cae de espaldas: la cara mira arriba
      return this;
    },
  };
}

// Una lanza con la punta roja que brilla (para un guardia: g.p.sostener(lanza(), 1, [...])).
export function lanza() {
  const g = new THREE.Group();
  const asta = k.cilindro(0.09, 0.09, 6, "#3a2a20", 0, 0, 0, 6); g.add(asta);
  const punta = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.1, 6), k.mat("#ff3a2a", { emite: 2 })); punta.position.y = 3.5; g.add(punta);
  g.rotation.x = Math.PI / 2 - 0.25;
  return g;
}

// Un rayo rojo de energía que va de «de» a «a» entre t0 y t0 + dura (una cápsula que brilla).
export function rayo(E, { de, a, t0, dura = 0.35, color = "#ff2a1a", grosor = 0.35 }) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const r = new THREE.Mesh(new THREE.CapsuleGeometry(grosor, 2.6, 4, 8), m);
  const A = new THREE.Vector3(...de), B = new THREE.Vector3(...a), dir = B.clone().sub(A).normalize();
  r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  E.pon(r);
  E.anima((t) => { const u = (t - t0) / dura; r.visible = u >= 0 && u <= 1; if (r.visible) r.position.copy(A).lerp(B, u); });
  return r;
}

// La onda de luz: un anillo dorado que crece sobre el suelo y una pared de luz que lo acompaña.
// radio(t) = 0 en t0 y crece a «vel» unidades por segundo. Devuelve { radio(t) }.
export function onda(E, { centro = [0, 0, 0], t0, vel = 260, alto = 30, color = "#ffd36a" }) {
  const mAnillo = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const anillo = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 128), mAnillo); anillo.rotation.x = -Math.PI / 2; anillo.position.set(centro[0], 0.4, centro[2]);
  const mPared = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, opacity: 0.5 });
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 128, 1, true), mPared); pared.position.set(centro[0], 0, centro[2]);
  E.pon(anillo, pared);
  const radio = (t) => Math.max(0, (t - t0) * vel);
  E.anima((t) => {
    const R = radio(t), on = t >= t0;
    anillo.visible = pared.visible = on && R > 0.1;
    if (!anillo.visible) return;
    anillo.scale.setScalar(R); mAnillo.opacity = 0.9 * Math.max(0.15, 1 - R / 3000);
    const h = alto * (0.6 + 0.4 * Math.min(1, R / 200)); pared.scale.set(R, h, R); pared.position.y = h / 2;
    mPared.opacity = 0.45 * Math.max(0.1, 1 - R / 3000);
  });
  return { radio };
}

// Una ciudad amurallada lejana (barata): muralla redonda, torres y casitas de colores.
export function ciudadLejana(E, { pos, esc = 1, semilla = 1 }) {
  const r = k.azar(semilla), g = new THREE.Group();
  const piedra = new THREE.MeshStandardMaterial({ color: "#8d8478", roughness: 1, emissive: new THREE.Color("#ffc94a"), emissiveIntensity: 0 });
  const muro = new THREE.Mesh(new THREE.CylinderGeometry(40, 40, 22, 40, 1, true), piedra); muro.position.y = 11; muro.material.side = THREE.DoubleSide; g.add(muro);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.28; const t = k.cilindro(3.5, 3.8, 30, piedra, Math.sin(a) * 40, 15, Math.cos(a) * 40, 8); g.add(t); }
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * 32; const h = 4 + r() * 10; g.add(k.bloque(6, h, 6, k.elige(r, ["#e7d3b0", "#cfdbe8", "#efb9a6", "#bcd9b4", "#f1e3a3"]), Math.sin(a) * d, h / 2, Math.cos(a) * d)); }
  g.position.set(...pos); g.scale.setScalar(esc); E.pon(g);
  return { objeto: g, muro, piedra, hundir(u) { muro.position.y = 11 - 24 * k.sale(u); muro.visible = u < 1; g.children.forEach((c, i) => { if (c !== muro && c.geometry?.type === "CylinderGeometry") { c.position.y = 15 - 32 * k.sale(u); c.visible = u < 1; } }); piedra.emissiveIntensity = 1.4 * Math.sin(Math.PI * Math.min(1, u * 1.4)); } };
}
