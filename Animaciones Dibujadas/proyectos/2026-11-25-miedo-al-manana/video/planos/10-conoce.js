import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Dios conoce tus preocupaciones,» Barrido: arrodillada, ora; sus preocupaciones (nubecitas oscuras) le salen del pecho,
// suben a la luz y se vuelven oro.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tpre = f(5).t("preocupaciones"), Tfin = f(5).t("incluso");
export function dibuja(g, t) {
  oscuro(g, "#2a1c18", "#08060a");
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.8);
  k.luzCalida(g, 540, 300, 700, 0.9);
  const z = mz(1.05, 1.15, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1200); g.scale(z, z); g.translate(-540, -1200);
  const s = k.figura(g, 540, 1720, { ...p.ELLA, postura: "arrodillada", cara: "ora arriba", pose: "orando", t, esc: 1.25, luz: 0.8, semilla: 4 });
  p.burbujas(g, t, s.pecho[0], s.pecho[1], 540, 380, tr(t, T0 + 0.1, Tfin + 0.3));
  g.restore();
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
