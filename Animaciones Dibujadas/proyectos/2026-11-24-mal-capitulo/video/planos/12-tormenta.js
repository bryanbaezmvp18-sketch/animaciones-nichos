import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const LUZ = { ...k.ROPA, chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };
// un espacio oscuro con suelo, para lo que pasa «dentro» de ella
const vacio = (g, luz = 0) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#07070c"); bg.addColorStop(1, "#141018"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); k.rayosLuz(g, 0, 540, -100, 0, 800, 1800, 0.8 * luz); } };
// «Una tormenta no dura para siempre,» Barrido: nubes negras sobre el mar, lluvia; en «siempre» las nubes se abren y
// entra el sol en rayos.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Ttor = f(7).t("tormenta"), Tsie = f(7).t("siempre"), Tfin = f(7).t("y");
export function dibuja(g, t) {
  const s = mz(1.05, 1.0, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Ttor, 0.04);
  g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-540, -960);
  p.tormenta(g, t, su(tr(t, Tsie - 0.2, Tfin)));
  g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
