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
// «Porque a veces, lo que Dios permite que salga de tu vida…» Barrido al pasillo: un saco pesado se desliza solo hacia
// la puerta abierta y sale por ella; en «vida» la puerta se cierra.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tdios = f(11).t("dios"), Tsal = f(11).t("salga"), Tvid = f(11).t("vida"), Tfin = f(11).t("deja");
const cam = (t) => ({ x: mz(430, 520, su(tr(t, T0, Tfin))), y: 1300, z: mz(1.0, 1.1, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), sale = su(tr(t, Tdios, Tvid - 0.05)), cierra = su(tr(t, Tvid, Tfin - 0.05));
  pu.escenaPasillo(g, t, c, { abre: 0.85 * (1 - cierra), luz: mz(1.3, 0.5, cierra), antes(g) {
    if (sale < 1) { g.save(); g.globalAlpha = 1 - su(tr(sale, 0.75, 1)); co.saco(g, mz(160, 560, sale), pu.SUELO - 110, 1, Math.sin(t * 8) * 0.04); g.restore(); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
