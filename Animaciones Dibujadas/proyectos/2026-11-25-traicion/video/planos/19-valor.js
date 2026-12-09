import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…no de tu valor como persona.» Zoom al primer plano: sostiene una gema que brilla; «TU VALOR».
export const desde = (vv) => vv.frase(12).t("no");
export const entrada = "zoom";
const T0 = f(12).t("no"), Tval = f(12).t("valor"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c2430", "#06080c");
  const u = su(tr(t, Tval - 0.2, Tval + 0.4));
  k.luzCalida(g, 540, 1200, 800, 0.4 + 0.4 * u, "180,220,255");
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 880, 1.9, { cara: k.expresion("esperanza", "sonrie", u), pose: "sostiene", luz: u, semilla: 12 });
    p.gema(g, t, medio(s)[0], medio(s)[1] - 110, 1.0 + 0.2 * u, 0.5 + 0.5 * u);
  });
  k.palabraAnimada(g, "TU VALOR", 540, 1700, t, Tval - 0.05, { tam: 110 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
