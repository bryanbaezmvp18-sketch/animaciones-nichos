import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «…en realidad fue Dios protegiéndote?» Barrido: el cuarto entero; en «Dios» se forma a su alrededor una cúpula de luz.
export const desde = "en";
export const entrada = "barrido";
const T0 = f(1).t("en"), Tdios = f(1).t("dios"), Tfin = f(2).inicio;
const cam = (t) => ({ x: mz(260, 300, su(tr(t, T0, Tfin))), y: mz(1250, 1220, su(tr(t, T0, Tfin))), z: mz(1.05, 0.95, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tdios, 0.05)), u = tr(t, Tdios - 0.1, Tdios + 0.8);
  co.escenaCuarto(g, t, c, { P: k.postura("sentada", "sentada mira arriba", su(tr(t, Tdios, Tdios + 0.6))), luna: 0.57, oscuro: 0.1, triste: 1 - 0.6 * su(u), extra(g) {
    ca.cupula(g, t, co.CADERA[0] + 60, 1640, 560, u);
    k.luzCalida(g, co.CADERA[0] + 60, 1300, 700, 0.6 * su(u));
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
