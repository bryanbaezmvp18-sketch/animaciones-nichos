import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Señor, hoy pongo en tus manos mi vida, mi familia» Zoom: dos manos de luz enormes sostienen a ella con su esposo y su hijo, abrazados.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "zoom";
const T0 = f(7).inicio, Tfin = f(7).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#4a3a5a", "#120c18");
  k.brillo(g, 540, 1300, 900, "255,214,150", 0.35);
  p.zoomEn(g, 540, 1400, mz(1.12, 1.0, u(t)), () => {
    p.manosAbajo(g, 540, 1620, 2.2, su(tr(t, T0, f(7).t("manos"))));
    const fam = su(tr(t, f(7).t("vida") - 0.3, f(7).t("familia")));
    p.ella(g, t, 540, 1480, 0.6, { cara: "paz", pose: "manos al pecho", semilla: 8 });
    if (fam > 0.003) { g.save(); g.globalAlpha *= fam; p.el(g, t, 400, 1480, 0.65, { cara: "sonrie", pose: "manos al pecho", giro: 0.3, semilla: 9 }); p.quien(g, t, p.HIJO, 680, 1480, 0.6, { cara: "feliz", pose: "saluda", giro: -0.3, semilla: 10 }); g.restore(); }
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
