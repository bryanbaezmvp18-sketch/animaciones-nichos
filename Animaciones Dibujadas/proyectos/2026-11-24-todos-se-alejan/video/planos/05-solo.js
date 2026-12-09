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
// «…te preguntas: «Dios, ¿por qué me dejaste solo?».» Corte a contrapicado: desde abajo y detrás de ella, su silueta
// mirando un cielo inmenso; en «Dios» levanta la cabeza; «SOLO» aparece y sus letras se separan.
export const desde = (vv) => vv.frase(3).t("te");
export const entrada = "barrido-v";
const T0 = f(3).t("te"), Tdios = f(3).t("dios"), Tsol = f(3).t("solo"), Tfin = f(3).fin + 0.15;
export function dibuja(g, t) {
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1920); g.scale(s, s); g.translate(-540, -1920);
  p.contrapicado(g, t, su(tr(t, Tdios - 0.2, Tdios + 0.5)));
  g.restore();
  k.palabraAnimada(g, "SOLO", 540, 900, t, Tsol - 0.02, { tam: 160, color: "225,230,245", brillo: false, espacio: 0.05 + 0.9 * su(tr(t, Tsol + 0.3, Tfin)) });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
