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
// «…que has llorado en silencio» Barrido: de cerca, se tapa la boca; cae una lágrima.
export const desde = (vv) => vv.frase(2).t("que", 2);
export const entrada = "barrido";
const T0 = f(2).t("que", 2), Tllo = f(2).t("llorado"), Tfin = f(2).t("y");
const P = k.postura("encorvada", null, 0, { brazoA: 0.15, codoA: 1.55, cuello: 0.2, torso: -0.3 }), S = co.medidas(P);
const cam = (t) => ({ x: S.cabeza[0] + 10, y: S.cabeza[1] + 110, z: mz(2.8, 3.1, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P, luna: 0.57, oscuro: 0.12, extra(g, s) {
    const u = tr(t, Tllo, Tllo + 0.7);
    if (u > 0 && u < 1) { g.fillStyle = "rgba(215,232,250,0.95)"; g.beginPath(); g.ellipse(s.ojo[0] - 2, s.ojo[1] + 12 + u * 90, 5, 8, 0, 0, Math.PI * 2); g.fill(); k.brillo(g, s.ojo[0], s.ojo[1] + 12 + u * 90, 30, "200,225,255", 0.7); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
