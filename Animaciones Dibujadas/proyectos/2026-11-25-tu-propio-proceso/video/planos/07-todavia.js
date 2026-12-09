import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Mientras tú te preguntas: «Dios, ¿por qué yo todavía no?».» Barrido: sola en el suelo de su cuarto oscuro, mira
// arriba con tristeza; en «todavía» la cámara golpea.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tdio = f(3).t("dios"), Ttod = f(3).t("todavia"), Tpor = f(3).t("por"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a26", "#050408");
  k.luzCalida(g, 540, 600, 700, 0.35);
  zoomEn(g, 540, 1300, mz(1.0, 1.3, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Ttod, 0.05), () => {
    k.figura(g, 540, 1760, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("triste", { triste: 1, alza: 0.9, sonrisa: -0.5, abre: 0.2 }, su(tr(t, Tdio - 0.2, Tdio + 0.4))), pose: k.poseFrente(k.poseFrente("abajo", "manos al pecho", su(tr(t, T0, Tdio))), "manos al cielo", 0.55 * su(tr(t, Tpor - 0.2, Tpor + 0.4)) * (1 - su(tr(t, Ttod + 0.2, Tfin)))), t, esc: 1.3, semilla: 3 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
