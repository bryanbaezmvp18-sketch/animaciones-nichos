import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…que los problemas se multiplican» Barrido: las facturas y los papeles se multiplican y lo rodean.
export const desde = (vv) => vv.frase(6).t("problemas") - 0.64;
export const entrada = "barrido";
const T0 = f(6).t("problemas") - 0.64, Tmul = f(6).t("multiplican"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  const u = su(tr(t, T0, Tfin));
  zoomEn(g, 540, 1200, mz(1.0, 1.1, u), () => {
    p.elCara(g, t, 540, 1050, 1.5, { cara: "preocupada", pose: "cara en las manos", semilla: 9 });
    const n = Math.floor(2 + 12 * u), az = k.azar(71);
    for (let i = 0; i < n; i++) { g.save(); g.translate(120 + az() * 840, 500 + az() * 1200); g.rotate((az() - 0.5) * 0.8); g.fillStyle = "#efe6d6"; g.fillRect(-80, -50, 160, 100); g.fillStyle = "#C9372C"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("$", 52, 34); g.fillStyle = "rgba(90,70,50,0.5)"; for (let j = 0; j < 3; j++) g.fillRect(-60, -30 + j * 22, 90 - j * 15, 8); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
