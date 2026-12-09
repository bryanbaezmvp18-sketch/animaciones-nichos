import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Y entre lágrimas te preguntaste: Dios, ¿por qué me pasa esto a mí?» Corte: su cara, llorando, mirando arriba;
// las lágrimas caen; «¿POR QUÉ?» aparece letra a letra.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tdios = f(3).t("dios"), Tpor = f(3).t("por"), Tfin = f(4).inicio;
const P = k.postura("de pie", "mira arriba", 1), S = k.persona(k.lienzo(4, 4).getContext("2d"), 300, p.SUELO - k.alturaCadera(P), P, { sombra: false });
const cam = (t) => ({ x: S.cabeza[0] + 40, y: S.cabeza[1] + 170, z: mz(2.4, 2.0, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.3, gente: [{ P: k.postura("de pie", "mira arriba", su(tr(t, T0, Tdios))), x: 300, triste: 1 }], extra(g, ss) {
    for (let i = 0; i < 3; i++) {
      const u = ((t - T0 + i * 0.7) % 2.1) / 2.1, s = ss[0];
      const x = s.ojo[0] - 4, y = s.ojo[1] + 12 + u * 120;
      g.fillStyle = `rgba(215,232,250,${0.9 * (1 - u)})`; g.beginPath(); g.ellipse(x, y, 5, 8, 0, 0, Math.PI * 2); g.fill();
    }
  } });
  k.palabraAnimada(g, "¿POR QUÉ?", 540, 1500, t, Tpor - 0.05, { tam: 130, color: "235,225,215", brillo: false });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
