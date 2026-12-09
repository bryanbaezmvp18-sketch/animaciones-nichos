import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «Mírate ahora… sigues aquí.» Destello a la mañana: se mira en el espejo; el reflejo, triste, en «sigues» sonríe.
// «SIGUES AQUÍ».
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tsig = f(2).t("sigues"), Taqu = f(2).t("aqui"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#6a4a30", "#2a1a10");
  k.luzCalida(g, 300, 700, 900, 0.8);
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  zoomEn(g, 540, 1050, z, () => p.espejo(g, t, 540, 1050, 560, 780, (g) => {
    p.ella(g, t, 540, 1000, 1.6, { cara: k.expresion("cansada", "feliz", su(tr(t, Tsig - 0.2, Tsig + 0.4))), pose: k.poseFrente("abajo", "manos al pecho", su(tr(t, Tsig, Taqu + 0.3))), luz: su(tr(t, Tsig, Taqu)), semilla: 4 });
  }));
  k.palabraAnimada(g, "SIGUES AQUÍ", 540, 1640, t, Taqu - 0.05, { tam: 96 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
