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
// «No te aferres a lo que ya se fue.» Corte: de cerca, sus manos aprietan un hilo rojo que tira hacia fuera; en «fue»
// abre las manos y el hilo se escurre y se va.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Taf = f(10).t("aferres"), Tfue = f(10).t("fue"), Tfin = f(11).inicio;
const CAD = [330, 1640 - k.alturaCadera(k.postura("de pie"))];
const S = k.persona(k.lienzo(4, 4).getContext("2d"), CAD[0], CAD[1], k.postura("sostiene algo"), { sombra: false });
const cam = (t) => ({ x: S.manoA[0] + 30, y: S.manoA[1] - 40, z: mz(1.9, 2.1, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Taf, 0.05)), suelta = su(tr(t, Tfue - 0.2, Tfin));
  const tira = Math.sin(t * 7) * 0.04 * (1 - suelta);
  co.escenaCuarto(g, t, c, { P: k.postura("sostiene algo", null, 0, { torso: -0.08 + tira, codoA: 0.5 * suelta, brazoA: 0.1 - 0.3 * suelta }), cadera: CAD, luna: 0.7, oscuro: 0.1, extra(g, s) {
    re.hilo(g, t, s.manoA[0], s.manoA[1], tr(t, Tfue - 0.15, Tfin + 0.2));
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
