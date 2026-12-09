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
// «Si esta semana llegan problemas, que no me falte la paciencia.» Barrido: llueve sobre ella, pero cierra los ojos, respira en
// calma y a su lado crece una plantita.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tpro = f(6).t("problemas"), Tpac = f(6).t("paciencia"), Tfin = f(7).inicio;
import { flor } from "../proceso.js";
export function dibuja(g, t) {
  p.oscuro(g, "#24242e", "#08080c");
  const calma = su(tr(t, Tpac - 0.6, Tpac + 0.2));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#a0502c"; g.fillRect(800, 1700, 120, 90);
    flor(g, t, 860, 1705, 150 + 200 * calma, tr(t, Tpac, Tfin), "#ef6a8a", 1.0);
    const s = p.ellaPie(g, t, 430, 1800, 1.2, { cara: k.expresion("preocupada", "paz", calma), pose: k.poseFrente("se abraza", "manos al pecho", calma), semilla: 11 });
    p.nubeOscura(g, t, s.cabeza[0], s.cabeza[1] - 300, 230, su(tr(t, Tpro - 0.3, Tpro + 0.2)) * (1 - 0.6 * calma));
  });
  k.palabraAnimada(g, "PACIENCIA", 540, 700, t, Tpac - 0.05, { tam: 100 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
