import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…incluso aquellas que nunca te atreves a contar.» Zoom al primer plano: aprieta contra el pecho una cajita cerrada; en
// «contar» una mano de luz se posa sobre ella, la caja brilla y su cara se llena de paz.
export const desde = (vv) => vv.frase(5).t("incluso");
export const entrada = "zoom";
const T0 = f(5).t("incluso"), Tnun = f(5).t("nunca"), Tcon = f(5).t("contar"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  oscuro(g, "#24181a", "#070506");
  const luz = su(tr(t, Tcon - 0.3, Tcon + 0.4));
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  const s = p.ella(g, t, 540, 860, 2.0, { cara: k.expresion(k.expresion("preocupada", "llora", su(tr(t, Tnun - 0.2, Tnun + 0.3))), "paz", luz), pose: "manos al pecho", luz, semilla: 5 });
  const bx = (s.manoIzq[0] + s.manoDer[0]) / 2, by = (s.manoIzq[1] + s.manoDer[1]) / 2;
  pu.caja(g, t, bx, by + 40, 80, { brillo: 0.15 + 0.85 * luz });
  m.manoLuz(g, bx + 40, by - 150, 0.75, 2.6, luz);
  k.luzCalida(g, bx, by, 600, 0.8 * luz);
  g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
