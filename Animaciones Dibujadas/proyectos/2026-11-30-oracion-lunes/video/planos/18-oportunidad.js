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
// «…y acompaña a quienes hoy necesitan una oportunidad.» Barrido: un hombre con su carpeta busca trabajo, cansado; una mano de
// luz se posa en su hombro y él levanta la vista con esperanza.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "barrido";
const T0 = f(8).t("y"), Taco = f(8).t("acompana"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a3a44", "#141418");
  const u = su(tr(t, Taco - 0.2, Taco + 0.5));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1800, { tipo: "hombre", pelo: "corto", ropa: { chaqueta: "#5a5a6a", chaqueta2: "#3a3a48", claro: "#7a7a8a" }, cara: k.expresion("cansada", "esperanza", su(tr(t, Taco + 0.3, Tfin))), pose: "sostiene", t, esc: 1.2, luz: u, semilla: 13 });
    g.fillStyle = "#3a5a8c"; g.fillRect(medio(s)[0] - 80, medio(s)[1] - 110, 160, 110); g.fillStyle = "#efe6d6"; g.fillRect(medio(s)[0] - 60, medio(s)[1] - 95, 120, 14);
    m.manoLuz(g, s.hombros[1][0] + 30, s.hombros[1][1] - 50, 0.75, 2.6, u);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
