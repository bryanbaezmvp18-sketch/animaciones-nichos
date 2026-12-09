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
// «¿por qué permitiste que esto me pasara?» Barrido: su cara de cerca, mirando arriba, llorando; «¿POR QUÉ?».
export const desde = (vv) => vv.frase(3).t("por");
export const entrada = "barrido";
const T0 = f(3).t("por"), Tper = f(3).t("permitiste"), Tfin = f(3).fin + 0.1;
const P = k.postura("orando arriba"), CAD = [330, 1640 - k.alturaCadera(k.postura("arrodillada"))];
const S = k.persona(k.lienzo(4, 4).getContext("2d"), CAD[0], CAD[1], P, { sombra: false, mira: -1 });
const cam = (t) => ({ x: S.cabeza[0] - 10, y: S.cabeza[1] + 150, z: mz(2.5, 2.2, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tper, 0.05));
  co.escenaCuarto(g, t, c, { P, cadera: CAD, mira: -1, luna: 0.62, oscuro: 0.15, triste: 1, extra(g, s) {
    m.manosJuntas(g, s.manoA[0] - 8, s.manoA[1] + 6, 0.95);
    for (let i = 0; i < 2; i++) { const u = ((t - T0 + i * 0.9) % 1.8) / 1.8; g.fillStyle = `rgba(215,232,250,${0.9 * (1 - u)})`; g.beginPath(); g.ellipse(s.ojo[0] + 4, s.ojo[1] + 12 + u * 110, 5, 8, 0, 0, Math.PI * 2); g.fill(); }
  } });
  k.palabraAnimada(g, "¿POR QUÉ?", 540, 1540, t, T0 - 0.02, { tam: 130, color: "235,225,215", brillo: false });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
