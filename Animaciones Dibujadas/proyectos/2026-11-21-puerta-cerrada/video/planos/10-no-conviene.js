import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «A veces, Dios puede estar alejándote de aquello que tú deseas, pero que no te conviene.» Destello: ella alarga la
// mano hacia una caja dorada que brilla; en «Dios» una mano de luz la aparta con suavidad; en «no te conviene» la caja
// se apaga y se deshace en polvo negro.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tdios = f(6).t("dios"), Tale = f(6).t("alejandote"), Tdes = f(6).t("deseas"), Tno = f(6).t("no"), Tfin = f(7).inicio;
const cam = (t) => ({ x: mz(470, 440, su(tr(t, T0, Tfin))), y: 1330, z: mz(1.05, 1.18, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tno + 0.2, 0.05));
  const aparta = su(tr(t, Tdios + 0.1, Tdes)), x = mz(290, 150, aparta);
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.3, gente: [{ P: k.postura("de pie", "sostiene algo", 1 - 0.7 * aparta, { torso: 0.15 * (1 - aparta), cuello: 0.1 }), x, triste: 0.7 }], antes(g) {
    g.fillStyle = "#2a1c12"; g.fillRect(560, 1470, 200, 22); g.fillRect(640, 1490, 40, 160);
    p.caja(g, t, 660, 1470, 70, { brillo: 1, deshace: tr(t, Tno, Tfin - 0.1) });
  }, extra(g, ss) {
    const luz = su(tr(t, Tdios - 0.2, Tdios + 0.4)) * (1 - su(tr(t, Tfin - 0.6, Tfin - 0.1)));
    m.manoLuz(g, ss[0].hombro[0] - 160, ss[0].hombro[1] + 20, 0.9, -1.4, luz);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
