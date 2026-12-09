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
// «Dios mío, enséñame a guardar silencio cuando mis palabras puedan lastimar.» Barrido al primer plano: va a responder, pero se
// tapa la boca con la mano, cierra los ojos y respira; las esquirlas rojas se deshacen en el aire.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tsil = f(6).t("silencio"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const tapa = su(tr(t, Tsil - 0.5, Tsil));
  k.luzCalida(g, 540, 1000, 800, 0.3 + 0.4 * tapa);
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 960, 2.4, { cara: k.expresion({ enojo: 0.6, abre: 0.3 }, "ora", tapa), pose: k.poseFrente("abajo", { izq: [-122, 272], der: [10, -60] }, tapa), semilla: 11 });
    g.save(); g.globalAlpha = 1 - tapa; p.palabrasHirientes(g, t, s.boca[0], s.boca[1], s.boca[0] + 400, s.boca[1] - 200, 0.45 + 0.1 * Math.sin(t), 5); g.restore();
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
