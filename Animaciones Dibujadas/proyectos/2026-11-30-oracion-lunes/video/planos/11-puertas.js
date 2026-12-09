import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Abre puertas de oportunidades,» Barrido: una puerta se abre llena de luz delante de ella.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Topo = f(5).t("oportunidades"), Tfin = f(5).t("dame");
export function dibuja(g, t) {
  const c = { x: 540, y: 1260, z: mz(1.15, 1.3, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.7);
  const ab = su(tr(t, T0 + 0.2, Topo + 0.5));
  p.conCam(g, c, (g) => {
    pu.puerta(g, 650, 1660, 300, 620, { abre: ab, luz: 0.6 + 0.4 * ab, t });
    k.brillo(g, 650, 1350, 600, "255,214,150", 0.7 * ab);
    p.ellaPie(g, t, 330, 1700, 0.95, { cara: k.expresion("sorpresa", "feliz", ab), pose: k.poseFrente("abajo", "mano extendida", ab), giro: 0.5, luz: ab, semilla: 8 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
