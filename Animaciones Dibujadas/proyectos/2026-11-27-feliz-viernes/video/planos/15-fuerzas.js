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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…y encontraste fuerzas para continuar.» Barrido: de pie con la luz detrás, firme. «FUERZAS».
export const desde = (vv) => vv.frase(7).t("encontraste");
export const entrada = "barrido";
const T0 = f(7).t("encontraste"), Tfue = f(7).t("fuerzas"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  calido(g);
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.7);
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.05), () => k.figura(g, 540, 1800, { ...p.ELLA, cara: "esperanza", pose: k.poseFrente("abajo", "en la cintura", su(tr(t, T0, Tfue))), t, esc: 1.3, luz: 1, semilla: 9 }));
  k.palabraAnimada(g, "FUERZAS", 540, 680, t, Tfue - 0.05, { tam: 120 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
