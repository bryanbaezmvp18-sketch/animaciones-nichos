import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «¿Quién cuida de esa persona que siempre está para todos,» Fotograma 0: bajo la lluvia, ella sostiene su paraguas sobre su
// amiga, su vecina mayor y una niña… y ella se queda mojándose.
export const desde = 0;
const T0 = 0, Tfin = f(1).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.14, z1: 1.06 });
  Q(g, t, p.VECINA, 500, 1830, 0.9, { cara: "sonrie", pose: "con bastón", baston: true, giro: 0.2, semilla: 2 });
  Q(g, t, p.AMIGA, 660, 1830, 0.95, { cara: "sonrie", pose: "se abraza", giro: -0.2, semilla: 3 });
  Q(g, t, p.NINA, 820, 1840, 0.9, { cara: "feliz", pose: "manos al pecho", giro: -0.3, semilla: 4 });
  const s = p.ella(g, t, 270, 1830, 1.0, { cara: "cansada", pose: { izq: [-122, 272], der: [150, -150] }, giro: 0.5, semilla: 1 });
  p.paraguas(g, t, s.manoDer[0], s.manoDer[1], 1.15, { rot: 0.45, alto: 260 });
  p.lluvia(g, t, 1.2);
  const az = k.azar(3); for (let i = 0; i < 10; i++) { const y = ((t * 900 + az() * 600) % 600); k.brillo(g, 230 + az() * 90, s.cabeza[1] - 60 + y, 6, "180,210,255", 0.7); }
  p.frio(g, 0.25);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
