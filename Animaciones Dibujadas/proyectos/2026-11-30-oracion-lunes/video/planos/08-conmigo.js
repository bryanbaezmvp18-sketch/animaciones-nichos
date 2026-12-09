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
// «…pero confío en que tú caminarás conmigo.» Destello al camino: camina tranquila y una figura de luz camina a su lado.
export const desde = (vv) => vv.frase(3).t("pero");
export const entrada = "destello";
const T0 = f(3).t("pero"), Tcam = f(3).t("caminaras"), Tfin = f(4).inicio;
const xEn = (t) => mz(-60, 260, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.0 };
  pu.camino(g, t, c, 1, (g) => {
    const luz = su(tr(t, Tcam - 0.6, Tcam + 0.2));
    g.save(); g.translate(0, pu.yCamino(x + 170) - ca.SUELO); ca.figuraLuz(g, t, x + 170, k.andando((t - T0) * 6.5 + 0.5), luz, 0.9); g.restore();
    const P = k.andando((t - T0) * 6.5); k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
