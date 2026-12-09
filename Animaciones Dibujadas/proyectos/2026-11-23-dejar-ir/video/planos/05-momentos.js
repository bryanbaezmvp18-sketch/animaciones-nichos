import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Duele recordar los momentos,» Zoom: fotos de recuerdos de los dos flotan en la oscuridad, encendidas.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tmom = f(3).t("momentos"), Tfin = f(3).t("las");
const az = k.azar(14);
const FOTOS = Array.from({ length: 7 }, (_, i) => ({ x: 120 + az() * 840, y: 620 + az() * 900, s: 0.8 + az() * 0.7, rot: (az() - 0.5) * 0.6, z: 0.3 + az() * 0.7, e: i % 3, t0: T0 + i * 0.1 }));
export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1050, 0, 540, 1050, 1200); bg.addColorStop(0, "#2a1c16"); bg.addColorStop(1, "#070505");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const z = mz(1, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tmom, 0.05);
  g.save(); g.translate(540, 1050); g.scale(z, z); g.translate(-540, -1050);
  for (const ft of FOTOS.slice().sort((a, b) => a.z - b.z)) {
    const a = t - ft.t0, y = ft.y - a * 25 * ft.z + Math.sin(t + ft.x) * 10;
    p.polaroid(g, ft.x, y, ft.s * (0.7 + 0.3 * ft.z), ft.rot + Math.sin(t * 0.5 + ft.y) * 0.05, ft.e, su(tr(a, 0, 0.4)) * (0.5 + 0.5 * ft.z));
  }
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.7 });
}
