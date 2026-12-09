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
// «Porque un mal capítulo no significa que tu historia haya terminado. Dios todavía tiene mucho que escribir en tu
// vida. Amén.» Zoom a un libro abierto: «Capítulo 7, el mal momento»; en «capítulo» se pasa la página y aparece una
// nueva que brilla; en «Dios» una luz escribe líneas doradas en ella. «AMÉN».
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tcap = f(9).t("capitulo"), Tter = f(9).t("terminado"), Tdios = f(10).inicio, Tvid = f(10).t("vida"), Tamen = f(11).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  const s = mz(1.15, 1.35, su(tr(t, T0, Tdios))) * mz(1, 0.9, su(tr(t, Tdios, FIN))) * k.golpeZoom(t, Tcap, 0.04);
  const cx = mz(320, 760, su(tr(t, Tcap + 0.2, Tter)));
  g.save(); g.translate(540, 1150); g.scale(s, s); g.translate(-mz(540, cx, su(tr(t, T0, Tdios)) * (1 - su(tr(t, Tdios, Tdios + 1.2)))), -1150);
  p.libro(g, t, tr(t, Tcap, Tcap + 0.9), tr(t, Tdios, Tvid + 0.3));
  g.restore();
  k.palabraAnimada(g, "AMÉN", 540, 1700, t, Tamen - 0.02, { tam: 150 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
