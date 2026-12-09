// «¿Alguna vez has orado con todas tus fuerzas… y has sentido que Dios no te responde?»
// Fotograma 0: de cerca, las manos juntas y apretadas junto a la vela; de ellas salen palabras de luz («Dios, por
// favor», «ayúdame», «escúchame»…) que suben. «fuerzas»: las manos tiemblan. «y has sentido»: la cámara sube con las
// palabras, atraviesa el techo y sale al cielo de noche; «responde»: las palabras se deshacen en la oscuridad y nada
// vuelve. Cielo vacío y quieto; corte al cuarto en «Has».
import * as k from "#kit";
import { v } from "#voz";
import * as m from "./mundo.js";

const { suave: su, tramo: tr, mez: mz } = k;
// (Las piezas del hook: el cielo, las palabras que suben y la escena; el plano es planos/01-ojo.js.)
const f1 = v.frase(1);
const Tfuer = f1.t("fuerzas"), Tsent = f1.t("y"), Tresp = f1.t("responde"), Tfin = v.frase(2).inicio;
export const momentos = { Tfuer, Tsent, Tresp };

const camY = k.claves([[0, 1150], [Tsent - 0.1, 1110], [Tresp - 0.3, -2300], [Tfin, -2380]]);
const camZ = k.claves([[0, 2.5], [Tsent - 0.1, 2.25], [Tsent + 0.6, 1.2], [Tresp - 0.3, 0.75], [Tfin, 0.72]]);
const camX = k.claves([[0, 575], [Tsent, 580], [Tresp, 560], [Tfin, 560]]);
export const cam = (t) => ({ x: camX(t), y: camY(t), z: camZ(t) });

const az = k.azar(222);
export const PALABRAS = Array.from({ length: 12 }, (_, i) => ({ texto: m.ORACION[i % m.ORACION.length], t0: -0.9 + i * 0.36, dx: (az() - 0.5) * 220, f: 0.85 + az() * 0.35, osc: az() * 6, tam: 30 + az() * 14 }));
const CIELO = Array.from({ length: 260 }, () => ({ x: -700 + az() * 2500, y: -3400 + az() * 3500, s: 1 + az() * 2.5, f: az() * 6 }));
const NUBES = Array.from({ length: 10 }, () => ({ x: -500 + az() * 2100, y: -2600 + az() * 2400, r: 300 + az() * 400 }));

export function cielo(g, t) {
  const gr = g.createLinearGradient(0, -3400, 0, 260); gr.addColorStop(0, "#04050a"); gr.addColorStop(1, "#11121c");
  g.fillStyle = gr; g.fillRect(-900, -3600, 2900, 3860);
  for (const n of NUBES) { const ng = g.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r); ng.addColorStop(0, "rgba(60,58,72,0.25)"); ng.addColorStop(1, "rgba(60,58,72,0)"); g.fillStyle = ng; g.fillRect(n.x - n.r, n.y - n.r, 2 * n.r, 2 * n.r); }
  for (const e of CIELO) { g.fillStyle = `rgba(235,235,255,${0.35 + 0.3 * Math.sin(t * 1.3 + e.f)})`; g.fillRect(e.x, e.y, e.s * 1.4, e.s * 1.4); }
  // el tejado en corte
  g.fillStyle = "#0b0908"; g.beginPath(); g.moveTo(-900, 210); g.lineTo(540, -120); g.lineTo(2000, 210); g.closePath(); g.fill();
  g.strokeStyle = "rgba(242,166,90,0.15)"; g.lineWidth = 4; g.beginPath(); g.moveTo(-900, 210); g.lineTo(540, -120); g.lineTo(2000, 210); g.stroke();
}

// dónde está cada palabra en t (sube con su paso y, desde «y has sentido», vuela con la cámara)
export function palabraEn(p, t, origen) {
  const a = t - p.t0;
  const vuela = 2900 * p.f * su(tr(t, Tsent - 0.05, Tresp - 0.1 + p.f * 0.2));
  const abre = 1 + 2.2 * su(tr(t, Tsent, Tresp));
  return { x: origen[0] + p.dx * su(tr(a, 0, 1.2)) * abre + Math.sin(t * 1.5 + p.osc) * 18, y: origen[1] - 40 - a * 190 - vuela, a };
}


export function hacer(cam, extra = null) { return function dibuja(g, t) {
  const c = cam(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  cielo(g, t);
  m.cuarto(g, t);
  const tiembla = Math.sin(t * 46) * 4 * su(tr(t, Tfuer - 0.5, Tfuer)) * (1 - su(tr(t, Tsent, Tsent + 0.4)));
  const s = m.arrodillada(g, m.RODILLA[0], m.RODILLA[1], 1, { tiembla, inclina: 0.3 });
  m.vela(g, t, m.VELA[0], m.VELA[1], 1, 1, 1);
  // las palabras
  for (const p of PALABRAS) {
    const q = palabraEn(p, t, s.manos);
    if (q.a < 0) continue;
    const se = 1 - su(tr(t, Tresp - 0.2 + p.f * 0.15, Tresp + 0.35 + p.f * 0.15));
    const al = su(tr(q.a, 0, 0.35)) * se;
    const sy = 960 + (q.y - c.y) * c.z, libre = su(tr(sy, 470, 600));
    m.palabraLuz(g, p.texto, q.x, q.y, (p.tam * 1.15) / c.z, al * libre);
    // al deshacerse, unas chispas
    if (se < 1 && se > 0) { const az2 = k.azar(p.t0 * 1000 | 0); for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,214,150,${se})`; g.fillRect(q.x + (az2() - 0.5) * 160 * (1 - se), q.y - (az2()) * 80 * (1 - se), 4, 4); } }
  }
  if (extra) extra(g, t, s);
  g.restore();
  k.vineta(g, 0.66); k.grano(g, t, 0.07);
}; }
