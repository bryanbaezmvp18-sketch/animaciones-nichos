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
// «Así que hoy, mientras tengas la oportunidad, abraza a tus padres,» Barrido: abraza a su mamá con fuerza; su papá se une y
// las abraza a las dos.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tabr = f(10).t("abraza"), Tpad = f(10).t("padres"), Tfin = f(10).t("llama");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const pa = su(tr(t, Tpad - 0.3, Tpad + 0.3));
    p.quien(g, t, p.PAPA, mz(1100, 860, pa), 1800, 1.2, { cara: "feliz", pose: { izq: [-260, 60], der: [122, 272] }, giro: -0.4, inclina: -0.1, semilla: 11 });
    p.abrazoLado(g, t, p.ELLA, p.MAMA, 470, 1800, 1.2, { juntos: su(tr(t, Tabr - 0.6, Tabr)), caraA: "feliz", caraB: "feliz" });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
