import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENT = { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 };
const ORANDO_SENTADA = k.postura("sentada", null, 0, { brazoA: 0.45, codoA: 1.75, brazoB: 0.4, codoB: 1.7, cuello: 0.1 });
const vacio = (g, luz = 0, col = ["#07070c", "#141018"]) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); } };
// «No tomes decisiones importantes sin antes buscar la dirección de Dios.» Destello: una brújula; la aguja gira sin
// rumbo y en «dirección» se para apuntando arriba, a la luz que nace en «Dios».
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tbus = f(5).t("buscar"), Tdir = f(5).t("direccion"), Tdios = f(5).t("dios"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const para = su(tr(t, Tbus, Tdir + 0.2));
  const giro = (t - T0) * 7 * (1 - para), ang = (giro % (Math.PI * 2)) * (1 - para);
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdir + 0.2, 0.05);
  g.save(); g.translate(540, 1180); g.scale(s, s); g.translate(-540, -1180);
  p.brujula(g, t, ang + Math.sin(t * 20) * 0.04 * (1 - para), su(tr(t, Tdir, Tdios + 0.3)));
  g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
