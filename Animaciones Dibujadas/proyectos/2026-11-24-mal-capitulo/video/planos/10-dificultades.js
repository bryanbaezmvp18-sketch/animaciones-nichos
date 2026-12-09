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
// «Dios no te prometió una vida sin dificultades,» Barrido: sube una escalera empinada, con esfuerzo, encorvada.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("pero");
export const paso = (t) => 1.6 * tr(t, f(6).inicio, f(7).inicio);
export const pos = (s) => { const i = Math.floor(s), u = s - i; const [x0, y0] = ca.escalon(i), [x1, y1] = ca.escalon(Math.min(ca.PELDANO.n - 1, i + 1)); return [mz(x0, x1, u) + 60, mz(y0, y1, su(u)) - ca.PELDANO.h]; };
const cam = (t) => { const [x, y] = pos(paso(t)); return { x: x + 130, y: y - 240, z: 1.05 }; };
export function dibuja(g, t) {
  const c = cam(t), [x, y] = pos(paso(t));
  const P = k.andando((t - T0) * 4, 1.1), Pc = { ...P, torso: P.torso + 0.35 };
  ca.escenaEscalera(g, t, c, { cima: 0.3, gente: [{ P: Pc, x, y: y - k.alturaCadera(Pc) + 26, vida: false, triste: 0.8 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
