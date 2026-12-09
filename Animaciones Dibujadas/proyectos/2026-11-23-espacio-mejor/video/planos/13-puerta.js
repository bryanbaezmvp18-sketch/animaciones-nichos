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
// «…esa puerta se cerró» Barrido: la puerta, abierta y llena de luz, se cierra en «cerró»; la luz se corta.
export const desde = "esa";
export const entrada = "barrido";
const T0 = f(7).t("esa"), Tcer = f(7).t("cerro"), Tfin = f(7).t("alguien");
const cam = (t) => ({ x: 540, y: 1260, z: mz(0.95, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tcer + 0.05, 0.06) });
export function dibuja(g, t) {
  const c = cam(t), cierra = su(tr(t, Tcer - 0.15, Tcer + 0.08));
  pu.escenaPasillo(g, t, c, { abre: 0.7 * (1 - cierra), luz: mz(1.3, 0.3, cierra) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
