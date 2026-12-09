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
const SENT = { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 };
const ORANDO_SENTADA = k.postura("sentada", null, 0, { brazoA: 0.45, codoA: 1.75, brazoB: 0.4, codoB: 1.7, cuello: 0.1 });
const vacio = (g, luz = 0, col = ["#07070c", "#141018"]) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); } };
// «Elegimos caminos sin saber a dónde nos llevarán» Barrido a un cruce de caminos entre la niebla: se mete por uno y se
// pierde en la niebla.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tsab = f(3).t("saber"), Tfin = f(3).t("y");
export function dibuja(g, t) {
  const c = { x: 541, y: mz(1300, 1260, su(tr(t, T0, Tfin))), z: mz(0.9, 1.0, su(tr(t, T0, Tfin))) };
  ca.escenaCruce(g, t, c, 0, 0);
  const u = tr(t, T0 - 0.1, Tfin), x = mz(560, 200, u), y = mz(1880, 1420, u), esc = mz(0.7, 0.3, u);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const P = k.andando((t - T0) * 6);
  g.save(); g.globalAlpha = 1 - su(tr(u, 0.6, 1)); k.persona(g, x, y - k.alturaCadera(P) * esc, P, { esc, t, mira: -1, triste: 0.4 }); g.restore();
  g.restore();
  const ng = g.createLinearGradient(0, 600, 0, 1700); ng.addColorStop(0, "rgba(230,228,224,0.85)"); ng.addColorStop(1, "rgba(230,228,224,0.25)");
  g.fillStyle = ng; g.fillRect(0, 0, 1080, 1920);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.3, aire: 0.5 });
}
