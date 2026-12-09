import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…las promesas y todo lo que soñaron juntos.» Barrido: dos anillos sobre la mesa; encima, la casa que soñaron,
// dibujada con luz, que se deshace en chispas en «juntos».
export const desde = (vv) => vv.frase(3).t("las");
export const entrada = "barrido";
const T0 = f(3).t("las"), Tpro = f(3).t("promesas"), Ttod = f(3).t("todo"), Tjun = f(3).t("juntos"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.55, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#2a1c12"; g.fillRect(0, 1380, 1080, 540);
  k.luzCalida(g, 540, 1350, 700, 0.9);
  const z = mz(1.05, 0.95, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tpro, 0.05);
  g.save(); g.translate(540, 1200); g.scale(z, z); g.translate(-540, -1200);
  p.anillos(g, 540, 1440, 70);
  p.casaSueno(g, t, 540, 1180, 210, su(tr(t, Ttod - 0.4, Tjun)), su(tr(t, Tjun, Tjun + 0.7)));
  g.restore();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
