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
// «Así que levanta la mirada,» Corte: de cerca, en el camino al amanecer, levanta la cara hacia la luz.
export const desde = (vv) => vv.frase(8).inicio;
const T0 = f(8).inicio, Tlev = f(8).t("levanta"), Tfin = f(8).t("seca");
const X = 200, P0 = k.postura("de pie");
const S = k.persona(k.lienzo(4, 4).getContext("2d"), X, pu.yCamino(X) - k.alturaCadera(P0) * 0.8, P0, { esc: 0.8, sombra: false });
const cam = (t) => ({ x: S.cabeza[0] + 20, y: S.cabeza[1] + 90, z: mz(2.6, 2.4, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), sube = su(tr(t, Tlev - 0.1, Tlev + 0.5));
  pu.camino(g, t, c, 1, (g) => {
    const P = k.conVida(k.postura("de pie", "mira arriba", sube, { cuello: 0.35 * (1 - sube) }), t, 4);
    const s = k.persona(g, X, pu.yCamino(X) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 1 - sube });
    k.luzCalida(g, s.cabeza[0] + 40, s.cabeza[1], 260, 0.8 * sube);
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
