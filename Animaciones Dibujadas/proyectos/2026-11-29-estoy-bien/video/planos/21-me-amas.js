import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…ni que el cansancio me haga olvidar cuánto me amas.» Barrido al primer plano: un corazón de luz enorme le llena el pecho;
// él cierra los ojos y sonríe.
export const desde = (vv) => vv.frase(14).t("ni");
export const entrada = "barrido";
const T0 = f(14).t("ni"), Tama = f(14).t("amas"), Tfin = f(15).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a1c1c", "#0e0606");
  const u = su(tr(t, Tama - 0.8, Tama + 0.2));
  zoomEn(g, 540, 1050, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 860, 2.1, { cara: k.expresion("cansada", "paz", u), pose: "manos al pecho", luz: u, semilla: 18 });
    k.brillo(g, medio(s)[0], medio(s)[1] - 30, 420, "255,140,120", u);
    p.corazon(g, t, medio(s)[0], medio(s)[1] - 30, 70 + 30 * u, { grietas: 0, oro: 1, brillo: 0.8, al: u });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
