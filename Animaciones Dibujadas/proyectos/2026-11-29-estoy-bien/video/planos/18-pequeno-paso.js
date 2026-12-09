import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Señor, si hoy no puedo avanzar mucho, ayúdame a dar aunque sea un pequeño paso.» Barrido al camino del amanecer: delante
// de él se enciende una piedrita de luz y en «paso» la pisa.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tpas = f(12).t("paso"), Tfin = f(13).inicio;
const X = 140;
const xEn = (t) => X + 130 * su(tr(t, Tpas - 0.2, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 80, y: pu.yCamino(x) - 280, z: mz(1.35, 1.25, su(tr(t, T0, Tfin))) };
  pu.camino(g, t, c, mz(0.4, 0.8, su(tr(t, T0, Tfin))), (g) => {
    const P = t > Tpas - 0.2 ? k.andando((t - Tpas + 0.2) * 5 + 1.2, 0.8) : k.conVida(k.postura("de pie", null, 0, { torso: 0.15, cuello: 0.25 }), t, 3);
    k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0.5 * (1 - su(tr(t, Tpas, Tfin))) });
    const ex = X + 130, luz = su(tr(t, T0 + 1.0, Tpas));
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.7 * luz})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 50, 10, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); k.brillo(g, ex, pu.yCamino(ex) - 6, 140, "255,214,150", luz);
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
