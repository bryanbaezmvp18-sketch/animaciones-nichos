import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Señor, hoy pongo mi vida…» Destello: abre las manos hacia arriba; baja una luz cálida sobre ella.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tpon = f(2).t("pongo"), Tvid = f(2).t("vida"), Tfin = f(2).t("la");
const cam = (t) => ({ x: 400, y: mz(1150, 1100, su(tr(t, T0, Tfin))), z: mz(1.3, 1.45, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tvid, 0.05)), u = su(tr(t, T0, Tpon));
  p.escenaRecibidor(g, t, c, { sinLlaves: true, gente: [{ P: k.postura("de pie", null, 0, { brazoA: 1.2 * u, codoA: 1.0 * u, brazoB: 1.1 * u, codoB: 1.0 * u, cuello: -0.4 * u }), x: 380, triste: 0, ojos: 1 }], extra(g, ss) {
    k.luzCalida(g, ss[0].cabeza[0], ss[0].cabeza[1] - 100, 700, 0.9 * u);
  } });
  k.rayosLuz(g, t, 540 + (380 - c.x) * c.z, -150, 0, 700, 1700, 0.9 * u);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
