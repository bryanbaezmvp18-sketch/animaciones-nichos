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
// «Y cuando las lágrimas nublen mis ojos, recuérdame que no estoy solo.» Zoom al primer plano: todo se ve borroso por las
// lágrimas; en «recuérdame» una figura de luz aparece a su lado y le pone la mano en el hombro.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tnub = f(11).t("nublen"), Trec = f(11).t("recuerdame"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c2030", "#06060c");
  const u = su(tr(t, Trec - 0.2, Tfin - 0.3));
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    p.figuraLuz(g, t, 820, 2300, 1.9, u, { giro: -0.4 });
    const s = p.elCara(g, t, 470, 960, 2.2, { cara: k.expresion("llora", "paz", u), semilla: 16 });
    m.manoLuz(g, s.hombros[1][0] + 30, s.hombros[1][1] - 40, 0.8, 2.6, u);
  });
  const niebla = su(tr(t, Tnub - 0.3, Tnub + 0.4)) * (1 - u);
  if (niebla > 0) { g.save(); g.fillStyle = `rgba(160,180,210,${0.35 * niebla})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.7 * (0.5 + niebla) });
}
