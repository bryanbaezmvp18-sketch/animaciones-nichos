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
// «…y fuerzas para enfrentar los momentos difíciles.» Barrido: firme contra el viento, con la luz que la llena.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tfue = f(5).t("fuerzas"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#24202e", "#08060c");
  const u = su(tr(t, Tfue - 0.2, Tfue + 0.4));
  k.luzCalida(g, 540, 1100, 800, 0.3 + 0.5 * u);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.04), () => p.ellaPie(g, t, 540, 1800, 1.25, { cara: k.expresion({ enojo: 0.4 }, "esperanza", u), pose: k.poseFrente("se abraza", "en la cintura", u), luz: u, inclina: Math.sin(t * 6) * 0.02, semilla: 10 }));
  p.viento(g, t, 1 - 0.4 * u);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
