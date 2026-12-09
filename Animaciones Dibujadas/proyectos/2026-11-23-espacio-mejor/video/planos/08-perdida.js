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
// «No todo lo que pierdes es una pérdida.» Destello: sentada con la foto; en «pierdes» se le cae de las manos y, al
// caer, se deshace en luz que sube.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tpie = f(5).t("pierdes"), Tper = f(5).t("perdida"), Tfin = f(6).inicio;
const S = co.medidas(SENTADA_FOTO);
const cam = (t) => ({ x: S.manoA[0] - 20, y: mz(S.manoA[1] - 40, S.manoA[1] - 120, su(tr(t, Tper, Tfin))), z: mz(1.8, 1.6, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), cae = Math.max(0, t - Tpie), u = su(tr(t, Tper - 0.15, Tper + 0.5));
  co.escenaCuarto(g, t, c, { P: k.postura("sentada", "sentada mira arriba", u * 0.6, { brazoA: 0.6 * (1 - u), codoA: 0.2, cuello: 0.45 * (1 - u) }), luna: 0.6, oscuro: 0.1, triste: 1 - u, extra(g, s) {
    const x = S.manoA[0] + 20 + cae * 40, y = S.manoA[1] - 60 + 700 * cae * cae;
    if (u < 1) { g.save(); g.globalAlpha = 1 - u; re.foto(g, x, Math.min(1620, y), 0.55, 0.12 + cae * 2); g.restore(); }
    if (u > 0) { const az = k.azar(4); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 70; i++) { const px = x + (az() - 0.5) * 140, py = Math.min(1620, y) - az() * 120 - u * 500 * az(); g.fillStyle = `rgba(255,214,150,${(1 - su(tr(t, Tfin - 0.4, Tfin))) * az()})`; g.fillRect(px, py, 5, 5); } g.restore(); k.luzCalida(g, x, Math.min(1620, y) - 200, 500, 0.7 * u); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
