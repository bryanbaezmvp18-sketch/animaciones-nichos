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
// «…quiero pedirle a Dios algo muy especial por ti y por tu familia.» Zoom: ella ora en la cocina con la luz de la mañana; su
// esposo y su hija a su lado; suben corazones.
export const desde = (vv) => vv.frase(1).t("quiero");
export const entrada = "zoom";
const T0 = f(1).t("quiero"), Tdio = f(1).t("dios"), Tfam = f(1).t("familia"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  manana(g);
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6 * su(tr(t, Tdio - 0.3, Tdio + 0.4)));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const fa = su(tr(t, Tfam - 0.6, Tfam));
    g.save(); g.globalAlpha = fa; ESPOSO(g, t, 820, 1800, 1.0, { cara: "ora", pose: "orando", giro: -0.3, semilla: 3 }); HIJA(g, t, 980, 1830, 0.8, { cara: "ora", pose: "orando", giro: -0.3, semilla: 4 }); g.restore();
    p.ellaPie(g, t, 420, 1800, 1.15, { cara: "ora", pose: "orando", luz: 0.6, semilla: 2 });
    p.corazonesSuben(g, t, 600, 1200, tr(t, Tfam - 0.4, Tfin + 0.4));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
