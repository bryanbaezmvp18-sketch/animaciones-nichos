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
// «No permitas que un mal momento te haga perder la fe.» Destello: la llamita entre sus manos, de cerca, en la lluvia;
// en «mal momento» el viento casi la apaga; en «perder» ella la cubre con la mano; en «fe» crece fuerte y lo ilumina todo.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tmal = f(4).t("mal"), Tper = f(4).t("perder"), Tfe = f(4).t("fe"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1150, 0, 540, 1150, 1300); bg.addColorStop(0, "#1a1418"); bg.addColorStop(1, "#05050a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const viento = su(tr(t, Tmal - 0.2, Tmal + 0.3)) * (1 - su(tr(t, Tper, Tfe)));
  const fuerza = Math.max(0.12, 0.6 - 0.45 * viento) + 0.6 * su(tr(t, Tfe - 0.1, Tfe + 0.5));
  const s = mz(1.5, 1.7, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfe, 0.06);
  p.lluvia(g, t, 1 - 0.6 * su(tr(t, Tfe, Tfin)), 0.2 * viento + 0.05);
  p.llamaEnManos(g, t, 540, 1250, s, fuerza, 1.5 * viento, su(tr(t, Tper - 0.2, Tper + 0.3)) * (1 - su(tr(t, Tfe + 0.2, Tfe + 0.8))));
  m.acabado(g, t, { bloom: 0.5 + 0.3 * su(tr(t, Tfe, Tfe + 0.5)), bokeh: 0.5 });
}
