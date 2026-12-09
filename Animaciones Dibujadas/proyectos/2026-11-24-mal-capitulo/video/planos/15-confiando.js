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
// «…seca tus lágrimas y sigue confiando.» Barrido: se seca las lágrimas y en «sigue» echa a andar hacia el amanecer.
export const desde = (vv) => vv.frase(8).t("seca");
export const entrada = "barrido";
const T0 = f(8).t("seca"), Tlag = f(8).t("lagrimas"), Tsig = f(8).t("sigue"), Tfin = f(9).inicio;
const xEn = (t) => mz(250, 600, su(tr(t, Tsig, Tfin + 0.3)));
const cam = (t) => { const x = xEn(t); return { x: x + 60, y: pu.yCamino(x) - 320, z: mz(1.4, 1.1, su(tr(t, Tsig, Tfin))) }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), anda = t > Tsig;
  const P = anda ? k.andando((t - Tsig) * 6.5) : k.conVida(k.postura("de pie", "seca lágrima", su(tr(t, T0, Tlag)) * (1 - su(tr(t, Tlag + 0.3, Tsig)))), t, 4);
  pu.camino(g, t, c, 1, (g) => { k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0.3 }); });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
