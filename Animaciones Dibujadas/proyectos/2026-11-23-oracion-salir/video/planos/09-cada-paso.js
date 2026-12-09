import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Bendice cada paso que dé,» Barrido: de cerca, sus pies caminando por la acera; cada paso deja una huella de luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("cada", 2);
const VEL = 300, xEn = (t) => 100 + (t - T0) * VEL;
const PASOS = []; for (let t = T0; t < Tfin + 0.5; t += 1 / 60) if (Math.floor(((t - T0) * 6.5) / Math.PI) !== Math.floor(((t - 1 / 60 - T0) * 6.5) / Math.PI)) PASOS.push(t);
export const pasos = PASOS;
const cam = (t) => ({ x: xEn(t) - 60, y: p.SUELO - 200, z: 2.0 });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCalle(g, t, c, { hora: 0, gente: [{ P: k.andando((t - T0) * 6.5), x: xEn(t), vida: false, triste: 0 }], extra(g) {
    for (const tp of PASOS) {
      if (tp > t) break;
      const a = t - tp, x = xEn(tp) + (PASOS.indexOf(tp) % 2 ? 20 : -20), y = p.SUELO - 120;
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${Math.max(0, 0.9 - a * 0.4)})`;
      g.beginPath(); g.ellipse(x, y, 34, 9, 0, 0, Math.PI * 2); g.fill(); g.restore();
      k.brillo(g, x, y, 90, "255,214,150", Math.max(0, 0.8 - a * 0.4));
    }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
