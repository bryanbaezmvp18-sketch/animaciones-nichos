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
// «A veces perdemos personas,» Barrido al pasillo: alguien se va por la puerta llena de luz, desvaneciéndose.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("oportunidades");
const cam = (t) => ({ x: mz(420, 470, su(tr(t, T0, Tfin))), y: 1270, z: mz(0.95, 1.05, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = tr(t, T0 - 0.2, Tfin - 0.1), x = mz(150, 590, u), se = su(tr(u, 0.6, 1));
  pu.escenaPasillo(g, t, c, { abre: 0.85, luz: 1.3, gente: [{ P: k.andando((t - T0) * 6.5), x, vida: false, ropa: re.EL, triste: 0, al: 1 - se, semilla: 8 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
