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
// «…hoy las cosas no salieron como esperabas?» Barrido a su lista de planes en la mesa: cada línea se tacha en rojo.
export const desde = (vv) => vv.frase(1).t("hoy");
export const entrada = "barrido";
const T0 = f(1).t("hoy"), Tcos = f(1).t("cosas"), Tesp = f(1).t("esperabas"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1150); g.scale(s, s); g.translate(-540, -1150);
  p.listaPlanes(g, t, p.PLANES.map((_, i) => tr(t, Tcos - 0.1 + i * 0.28, Tcos + 0.15 + i * 0.28)));
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
