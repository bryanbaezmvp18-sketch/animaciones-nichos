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
// «…ese abrazo» Barrido: su mamá la espera en la puerta con los brazos abiertos; ella pasa de largo con prisa, mirando el
// celular.
export const desde = (vv) => vv.frase(4).t("ese");
export const entrada = "barrido";
const T0 = f(4).t("ese"), Tfin = f(4).t("simple") - 0.14;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    pu.puerta(g, 760, 1780, 340, 820, { abre: 1, luz: 0.8, t });
    p.quien(g, t, p.MAMA, 760, 1790, 1.0, { cara: k.expresion("feliz", "triste", su(tr(t, T0 + 0.3, Tfin))), pose: k.poseFrente("brazos abiertos", "abajo", su(tr(t, T0 + 0.3, Tfin))), semilla: 10 });
    const s = p.quien(g, t, p.ELLA, mz(420, 120, tr(t, T0, Tfin + 0.3)), 1800, 1.1, { cara: "cansada", pose: CEL, giro: -0.5, semilla: 2 });
    p.celularPeq(g, medio(s)[0], medio(s)[1] - 40, 0.9);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
