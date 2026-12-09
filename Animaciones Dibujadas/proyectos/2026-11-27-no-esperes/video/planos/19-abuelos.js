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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…llama a tus abuelos,» Barrido a la pantalla partida: arriba ella al teléfono, riendo; abajo los abuelos, felices de
// escucharla.
export const desde = (vv) => vv.frase(10).t("llama");
export const entrada = "barrido";
const T0 = f(10).t("llama"), Tfin = f(10).t("perdona");
export function dibuja(g, t) {
  p.llamadaPartida(g, t, (g) => {
    calido(g);
    p.ella(g, t, 540, 560, 1.7, { cara: "ríe", habla: 0.8, pose: { izq: [-122, 272], der: [60, -110] }, giro: 0.2, semilla: 14 });
  }, (g) => {
    p.oscuro(g, "#4a3a5a", "#1a1424"); k.luzCalida(g, 540, 500, 800, 0.6);
    p.quien(g, t, p.ABUELA, 380, 1400, 1.25, { cara: "ríe", pose: "manos al pecho", giro: 0.3, semilla: 15 });
    p.quien(g, t, p.ABUELO, 720, 1420, 1.25, { cara: "feliz", habla: 0.6, pose: { izq: [-60, -110], der: [122, 272] }, giro: -0.3, semilla: 16 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
