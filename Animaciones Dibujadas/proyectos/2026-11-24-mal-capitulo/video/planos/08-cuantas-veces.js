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
// «Recuerda cuántas veces pensaste que no podrías seguir…» Barrido a un espacio oscuro: las veces que cayó; sus
// siluetas rendidas aparecen una tras otra (de rodillas, en el suelo, con la cara en las manos).
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tvec = f(5).t("veces"), Tpen = f(5).t("pensaste"), Tseg = f(5).t("seguir"), Tfin = f(5).t("y");
const VECES = [["arrodillada encogida", 220, Tvec - 0.1], ["en el suelo", 540, Tpen + 0.2], ["arrodillada encogida", 860, Tseg - 0.1]];
const FANT = { ...k.ROPA, chaqueta: "#6a7a9a", chaqueta2: "#4a5a7a", claro: "#8a9aba", pantalon: "#3a4458", pantalon2: "#2a3448", piel: "#8a8aa0", piel2: "#6a6a80", pelo: "#2a2a3a", zapato: "#9aa0b0" };
export function dibuja(g, t) {
  vacio(g);
  const s = mz(1.0, 0.92, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  VECES.forEach(([pose, x, t0], i) => {
    const al = su(tr(t, t0, t0 + 0.4));
    if (al <= 0) return;
    const P = k.conVida(k.postura(pose), t, 5 + i), esc = 0.62;
    g.save(); g.globalAlpha = 0.65 * al; k.persona(g, x, 1650 - k.alturaCadera(P) * esc + (pose === "en el suelo" ? 6 : 0), P, { esc, t, ropa: FANT, triste: 1, mira: i === 1 ? 1 : (i ? -1 : 1) }); g.restore();
    k.luzCalida(g, x, 1500, 260, 0.25 * al, "140,160,220");
  });
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
