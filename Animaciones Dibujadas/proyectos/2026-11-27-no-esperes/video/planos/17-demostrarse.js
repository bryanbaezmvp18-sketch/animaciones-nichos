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
// «…también debe demostrarse.» Barrido: le lleva un regalo a su mamá; mamá lo recibe feliz.
export const desde = (vv) => vv.frase(9).t("tambien");
export const entrada = "barrido";
const T0 = f(9).t("tambien"), Tdem = f(9).t("demostrarse"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  calido(g);
  const da = su(tr(t, T0 + 0.2, Tdem + 0.3));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.quien(g, t, p.MAMA, 750, 1800, 1.15, { cara: k.expresion("sorpresa", "feliz", da), pose: k.poseFrente("abajo", "sostiene", da), giro: -0.4, semilla: 10 });
    const s = p.quien(g, t, p.ELLA, 340, 1800, 1.15, { cara: "feliz", pose: k.poseFrente("sostiene", "mano extendida", da), giro: 0.45, semilla: 2 });
    p.regalo(g, mz(medio(s)[0], 620, da), mz(medio(s)[1] - 40, 1300, da), 0.9);
    p.corazonesSuben(g, t, 560, 1250, tr(t, Tdem - 0.2, Tfin + 0.3));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
