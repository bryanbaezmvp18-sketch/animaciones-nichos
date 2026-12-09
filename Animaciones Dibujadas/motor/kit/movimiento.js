// Más movimiento: la cámara que acompaña, partículas en el aire, caminar de un punto a otro y secuencias de poses y
// caras en el tiempo. Todo depende solo de t (el mismo fotograma sale siempre igual).
//
//   k.camara(g, t, { t0, t1, de: { x: 540, y: 1300, z: 1 }, a: { x: 600, y: 1200, z: 1.25 }, temblor: 0.4 }, () => { ...dibuja la escena... });
//   k.particulas(g, t, { tipo: "petalos", n: 40, viento: 1, al: 1 });      // nieve, petalos, hojas, polvo, chispas, luciernagas, burbujas
//   const c = k.camina(t, t0, t1, 200, 760);  k.figura(g, c.x, suelo, { ..., paso: c.paso, giro: c.giro });
//   pose: k.secuencia(t, [[T0, "abajo"], [T1, "orando"], [T2, "manos al cielo"]], k.poseFrente)
//   cara: k.secuencia(t, [[T0, "triste"], [T1, "esperanza"]], k.expresion)
//   postura: k.arrodillarse(t, t0, t1) → un número 0..1 (0 de pie, 1 de rodillas) para figura({ postura })
import { azar, mez, suave, tramo } from "./base.js";

// La cámara: va de `de` a `a` entre t0 y t1 (con suavidad), y respira un poco a mano (temblor 0..1).
// x, y: el punto de la escena que queda al centro; z: el acercamiento. rot: un giro leve (radianes).
export function camara(g, t, { t0 = 0, t1 = 1, de = {}, a = {}, temblor = 0.35, curva = suave, limita = true } = {}, dibujar) {
  const u = curva(tramo(t, t0, t1));
  const P = (k, d) => mez(de[k] ?? d, a[k] ?? de[k] ?? d, u);
  let x = P("x", 540) + Math.sin(t * 0.9) * 6 * temblor + Math.sin(t * 2.3 + 1) * 2 * temblor;
  let y = P("y", 960) + Math.sin(t * 1.1 + 2) * 5 * temblor;
  const z = Math.max(P("z", 1), limita ? 1.01 : 0), rot = P("rot", 0) + Math.sin(t * 0.7) * 0.003 * temblor;
  // limita: la cámara no se sale de la escena (nunca se ven los bordes negros)
  if (limita) { const hx = 540 / z + 4, hy = 960 / z + 4; x = Math.max(hx, Math.min(1080 - hx, x)); y = Math.max(hy, Math.min(1920 - hy, y)); }
  g.save(); g.translate(540, 960); g.rotate(rot); g.scale(z, z); g.translate(-x, -y);
  dibujar(g);
  g.restore();
}

// Partículas en el aire, por toda la pantalla (o en la caja x0, y0, w, h). viento: empuje de lado (-2..2).
const PART = {
  nieve: { col: "255,255,255", r: [3, 9], vy: [60, 140], gira: 0 },
  petalos: { col: "240,140,170", r: [8, 16], vy: [70, 130], gira: 1 },
  hojas: { col: "210,140,60", r: [10, 18], vy: [80, 150], gira: 1 },
  polvo: { col: "255,236,200", r: [1.5, 4], vy: [-12, 12], gira: 0, luz: 1 },
  chispas: { col: "255,210,120", r: [2, 5], vy: [-160, -60], gira: 0, luz: 1 },
  luciernagas: { col: "255,240,150", r: [3, 6], vy: [-20, 20], gira: 0, luz: 1, parpadea: 1 },
  burbujas: { col: "220,240,255", r: [8, 22], vy: [-120, -60], gira: 0, aro: 1 },
};
export function particulas(g, t, { tipo = "nieve", n = 40, viento = 0.5, al = 1, semilla = 7, x0 = 0, y0 = 0, w = 1080, h = 1920, color = null } = {}) {
  if (al <= 0.003) return;
  const P = PART[tipo]; if (!P) throw new Error(`No hay partículas «${tipo}». Hay: ${Object.keys(PART).join(", ")}.`);
  const az = azar(semilla), col = color || P.col;
  g.save(); if (P.luz) g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const r = mez(P.r[0], P.r[1], az()), vy = mez(P.vy[0], P.vy[1], az()), fx = az(), fy = az(), fase = az() * 6.28;
    const vx = viento * 40 * (0.6 + az() * 0.8);
    const yy = (((fy * h + vy * t) % h) + h) % h, xx = (((fx * w + vx * t + Math.sin(t * 1.3 + fase) * 30) % w) + w) % w;
    const a = al * (P.parpadea ? 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + fase)) : 0.85);
    g.save(); g.translate(x0 + xx, y0 + yy);
    if (P.gira) { g.rotate(t * 1.5 + fase); g.scale(1, 0.55 + 0.45 * Math.sin(t * 3 + fase)); }
    if (P.aro) { g.strokeStyle = `rgba(${col},${0.6 * a})`; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, r, 0, 6.29); g.stroke(); g.fillStyle = `rgba(255,255,255,${0.5 * a})`; g.beginPath(); g.arc(-r * 0.35, -r * 0.35, r * 0.2, 0, 6.29); g.fill(); }
    else if (P.luz) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, r * 3); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 3, 0, 6.29); g.fill(); }
    else if (tipo === "hojas") { g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.ellipse(0, 0, r, r * 0.5, 0, 0, 6.29); g.fill(); g.strokeStyle = `rgba(120,70,30,${0.5 * a})`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); }
    else if (tipo === "petalos") { g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.ellipse(0, 0, r, r * 0.6, 0, 0, 6.29); g.fill(); g.fillStyle = `rgba(255,255,255,${0.3 * a})`; g.beginPath(); g.ellipse(-r * 0.3, -r * 0.15, r * 0.4, r * 0.2, 0, 0, 6.29); g.fill(); }
    else { g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.arc(0, 0, r, 0, 6.29); g.fill(); }
    g.restore();
  }
  g.restore();
}

// Caminar de x0 a x1 entre t0 y t1: dónde va (x), la fase de los pasos (paso) y hacia dónde mira (giro).
// Antes de t0 está quieto en x0; después de t1, quieto en x1 (paso null: deja de caminar).
export function camina(t, t0, t1, x0, x1, { zancada = 70 } = {}) {
  const u = tramo(t, t0, t1), x = mez(x0, x1, u), andando = t > t0 && t < t1;
  return { x, paso: andando ? (Math.abs(x - x0) / zancada) * Math.PI : null, giro: andando ? Math.sign(x1 - x0) * 0.45 : 0, u };
}

// Una secuencia en el tiempo: [[t, valor], ...] y la función que mezcla dos valores (k.poseFrente, k.expresion, k.mez).
// Cada cambio dura `trans` segundos (por defecto 0,45) y termina en su t.
export function secuencia(t, pasos, mezcla, trans = 0.45) {
  let i = 0; while (i < pasos.length - 1 && t >= pasos[i + 1][0]) i++;
  const [ti, vi] = pasos[i];
  if (i === 0 && t < ti) return mezcla(vi);
  const ant = i > 0 ? pasos[i - 1][1] : vi, u = suave(tramo(t, ti - trans, ti));
  if (i > 0 && t < ti) return mezcla(ant, vi, u);
  const sig = pasos[i + 1]; if (sig && t >= sig[0] - trans) return mezcla(vi, sig[1], suave(tramo(t, sig[0] - trans, sig[0])));
  return mezcla(vi);
}

// De pie → de rodillas (o al revés con `sube`): el número para figura({ postura }).
export const arrodillarse = (t, t0, t1, sube = false) => { const u = suave(tramo(t, t0, t1)); return sube ? 1 - u : u; };

// Un vaivén suave (flotar, respirar, mecerse): amplitud a, periodo p segundos.
export const vaiven = (t, a = 10, p = 3, fase = 0) => Math.sin((t / p) * Math.PI * 2 + fase) * a;
