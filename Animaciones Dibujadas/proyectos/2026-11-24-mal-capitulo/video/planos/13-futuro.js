import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const LUZ = { ...k.ROPA, chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };
// un espacio oscuro con suelo, para lo que pasa «dentro» de ella
const vacio = (g, luz = 0) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#07070c"); bg.addColorStop(1, "#141018"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); k.rayosLuz(g, 0, 540, -100, 0, 800, 1800, 0.8 * luz); } };
// «…y este momento difícil tampoco define tu futuro.» Barrido al camino al amanecer: camina hacia el horizonte, que se
// enciende en «futuro».
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tfut = f(7).t("futuro"), Tfin = f(8).inicio;
const xEn = (t) => mz(-500, 150, tr(t, T0, Tfin));
const cam = (t) => { const x = xEn(t); return { x: x + 160, y: pu.yCamino(x) - 300, z: mz(0.95, 0.8, su(tr(t, Tfut - 0.3, Tfin))) }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t);
  pu.camino(g, t, c, 0.6 + 0.4 * su(tr(t, Tfut - 0.4, Tfut + 0.4)), (g) => {
    const P = k.andando((t - T0) * 6.5);
    k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0.2 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
