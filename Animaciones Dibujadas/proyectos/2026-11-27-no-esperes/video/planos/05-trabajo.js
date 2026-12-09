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
// «…el trabajo y las preocupaciones,» Barrido: de noche frente a la computadora; el reloj corre y las preocupaciones la
// rodean.
export const desde = (vv) => vv.frase(3).t("trabajo");
export const entrada = "barrido";
const T0 = f(3).t("trabajo"), Tpre = f(3).t("preocupaciones"), Tfin = f(3).t("que");
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a2a", "#06060c");
  p.reloj(g, t * 6, 850, 600, 80, 4);
  const s = p.ella(g, t, 540, 1080, 1.5, { cara: "cansada", pose: { izq: [-90, 180], der: [90, 180] }, semilla: 6 });
  // la pantalla de la computadora, de espaldas a nosotros (su luz azul en la cara)
  g.fillStyle = "#1a1a24"; k.redondo(g, 300, 1380, 480, 300, 16); g.fill(); g.fillStyle = "#0e0e16"; g.fillRect(500, 1680, 80, 80);
  k.luzCalida(g, 540, 1200, 600, 0.6, "140,180,255");
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, Tpre - 0.3, Tfin), ["dinero", "reloj", "pregunta", "casa"], { radio: 330 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
