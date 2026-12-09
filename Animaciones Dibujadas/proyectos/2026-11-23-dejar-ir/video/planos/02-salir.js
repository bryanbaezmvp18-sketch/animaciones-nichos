import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…en realidad necesitaba salir de tu vida?» Barrido al pasillo: esa persona se va por la puerta llena de luz; en
// «vida» la puerta se cierra despacio.
export const desde = "en";
export const entrada = "barrido";
const T0 = f(1).t("en"), Tsal = f(1).t("salir"), Tvid = f(1).t("vida"), Tfin = f(2).inicio;
const cam = (t) => ({ x: mz(420, 470, su(tr(t, T0, Tfin))), y: 1270, z: mz(0.95, 1.08, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = tr(t, T0 - 0.2, Tvid), cierra = su(tr(t, Tvid, Tfin - 0.15));
  const x = mz(160, 600, u), se = su(tr(u, 0.6, 1));
  pu.escenaPasillo(g, t, c, { abre: 0.85 * (1 - cierra), luz: mz(1.3, 0.35, cierra), gente: u < 1 ? [{ P: k.andando((t - T0) * 6.5), x, vida: false, ropa: p.EL, triste: 0, al: 1 - se, semilla: 8 }] : [] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
