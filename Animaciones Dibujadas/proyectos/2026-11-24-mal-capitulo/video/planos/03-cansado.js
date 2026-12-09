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
// «Sé que estás cansado,» Corte: sentada al borde de la cama, encorvada, de noche.
export const desde = (vv) => vv.frase(2).inicio;
const T0 = f(2).inicio, Tfin = f(2).t("que", 2);
const cam = (t) => ({ x: mz(280, 300, su(tr(t, T0, Tfin))), y: mz(1250, 1200, su(tr(t, T0, Tfin))), z: mz(1.3, 1.5, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P: k.postura("encorvada", "cara en las manos", su(tr(t, T0 + 0.3, Tfin))), luna: 0.55, oscuro: 0.12 });
  p.lluvia(g, t, 0.15);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
