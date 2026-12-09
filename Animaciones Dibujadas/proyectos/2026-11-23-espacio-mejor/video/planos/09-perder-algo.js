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
// «A veces, perder algo significa recuperar…» Corte: de pie, encorvada bajo un saco pesado; en «perder» se le cae de la
// espalda; en «recuperar» se endereza y le llega la luz.
export const desde = (vv) => vv.frase(6).inicio;
const T0 = f(6).inicio, Tper = f(6).t("perder"), Trec = f(6).t("recuperar"), Tfin = f(6).t("paz");
const cam = (t) => ({ x: mz(400, 430, su(tr(t, T0, Tfin))), y: mz(1200, 1140, su(tr(t, T0, Tfin))), z: mz(1.3, 1.45, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), suelta = su(tr(t, Tper - 0.1, Tper + 0.4)), cae = Math.max(0, t - Tper), luz = su(tr(t, Trec - 0.2, Trec + 0.5));
  const P = k.postura("de pie", "mira arriba", luz * 0.6, { torso: 0.45 * (1 - suelta), cuello: 0.35 * (1 - suelta) });
  co.escenaCuarto(g, t, c, { P, cadera: [420, 1640 - k.alturaCadera(P)], luna: 0.66, oscuro: 0.1, triste: 1 - luz, extra(g, s) {
    re.hilo; co.saco(g, s.hombro[0] - 70 - cae * 120, Math.min(1560, s.hombro[1] + 60 + 900 * cae * cae), 0.9, -0.2 - cae * 1.5);
    k.luzCalida(g, s.pecho[0], s.pecho[1] - 100, 600, 0.8 * luz);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
