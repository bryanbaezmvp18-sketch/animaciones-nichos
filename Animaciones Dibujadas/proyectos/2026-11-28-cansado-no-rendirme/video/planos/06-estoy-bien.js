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
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «…y las veces que he dicho «estoy bien»,» Barrido: entre sus compañeros, sonríe y dice «estoy bien».
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "barrido";
const T0 = f(3).t("y"), Tbie = f(3).t("bien"), Tfin = f(3).t("cuando");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    k.figura(g, 170, 1900, { tipo: "mujer", pelo: "corto", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" }, cara: "sonrie", giro: 0.6, t, esc: 1.0, semilla: 7 });
    k.figura(g, 910, 1900, { tipo: "hombre", ropa: { chaqueta: "#3a5a8c", chaqueta2: "#263d60", claro: "#5f84bb" }, cara: "sonrie", habla: 0.5, giro: -0.6, t, esc: 1.0, semilla: 8 });
    p.elCara(g, t, 540, 1020, 1.9, { cara: { sonrisa: 0.6, triste: 0.5, rubor: 0.2 }, habla: su(tr(t, T0 + 0.3, Tbie + 0.4)) * 0.8, pose: { izq: [-122, 272], der: [130, 130] }, semilla: 9 });
  });
  k.palabraAnimada(g, "«ESTOY BIEN»", 540, 1680, t, Tbie - 0.4, { tam: 96 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
