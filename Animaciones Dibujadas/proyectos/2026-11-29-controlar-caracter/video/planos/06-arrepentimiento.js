import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const tenso = (g) => { p.oscuro(g, "#3a1c1c", "#0e0606"); };
const ESP = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSA, ...o, t, esc });
const HIJ = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const GRITA = { izq: [-160, 100], der: [260, 20] };
// «Y cuando llega la calma, también llega el arrepentimiento.» Barrido: de noche, solo en la cama, mira la foto de su familia
// y se tapa la cara, arrepentido.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tarr = f(3).t("arrepentimiento"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  zoomEn(g, 540, 1250, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.camaNoche(g, t, 0.5);
    const u = su(tr(t, Tarr - 0.3, Tarr + 0.4));
    const s = p.elCara(g, t, 460, 1170, 1.15, { postura: "sentada", silla: false, cara: k.expresion("triste", "llora", u), pose: k.poseFrente({ izq: [-50, 160], der: [50, 160] }, "cara en las manos", u), semilla: 7 });
    if (u < 0.9) { g.save(); g.globalAlpha = 1 - u; const [mx, my] = medio(s); g.translate(mx, my - 50); g.fillStyle = "#6a4428"; g.fillRect(-60, -50, 120, 100); g.fillStyle = "#f6c890"; g.fillRect(-50, -40, 100, 80); g.fillStyle = "#2F6F6A"; g.beginPath(); g.arc(-12, -6, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = "#d0507a"; g.beginPath(); g.arc(18, 4, 9, 0, Math.PI * 2); g.fill(); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
