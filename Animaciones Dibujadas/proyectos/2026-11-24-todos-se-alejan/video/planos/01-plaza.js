import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «¿Alguna vez te has preguntado por qué, de repente, todos parecen alejarse de tu vida?» Fotograma 0: desde arriba,
// una plaza de noche; ella en el centro, rodeada de gente que la mira; la cámara gira y sube. En «todos» cada uno se da la
// vuelta y se va hacia fuera, por su lado, hasta dejarla sola en su círculo de luz.
export const desde = 0;
const Ttod = f(1).t("todos"), Tale = f(1).t("alejarse"), Tfin = f(2).inicio;
const az = k.azar(17);
const GENTE = Array.from({ length: 14 }, (_, i) => ({ th: (i / 14) * Math.PI * 2 + az() * 0.2, r: 170 + az() * 180, v: 260 + az() * 160, d: az() * 0.4, col: p.OTROS[i % p.OTROS.length] }));
const cam = (t) => ({ x: 0, y: 0, z: mz(1.9, 0.95, su(tr(t, 0, Tfin))), rot: mz(-0.3, 0.5, tr(t, 0, Tfin)) });
export const desenfoque = (t) => 0.4 * (1 - tr(t, 0, 1.2));
export function dibuja(g, t) {
  const c = cam(t);
  camArriba(g, c);
  p.plaza(g, t);
  for (const q of GENTE) {
    const va = Math.max(0, t - Ttod - q.d), r = q.r + q.v * va * va * 0.8 + q.v * 0.4 * va;
    const x = Math.cos(q.th) * r, y = Math.sin(q.th) * r, anda = va > 0;
    p.arriba(g, x, y, 1, anda ? q.th - Math.PI / 2 : q.th + Math.PI / 2, { color: q.col, fase: anda ? va * 9 : null, al: 1 - su(tr(r, 700, 1100)) });
  }
  p.arriba(g, 0, 0, 1.05, Math.sin(t * 0.8) * 0.15 + (t > Tale ? 0.4 * su(tr(t, Tale, Tfin)) : 0), { color: k.CINE.rojo });
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
