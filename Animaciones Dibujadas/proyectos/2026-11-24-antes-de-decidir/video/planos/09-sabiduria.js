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
// «Pídele sabiduría para reconocer lo que te conviene,» Barrido: arrodillada, ora; una luz cálida le baja sobre la cabeza.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tsab = f(6).t("sabiduria"), Tfin = f(6).t("paciencia");
const CAD = [430, 1640 - k.alturaCadera(k.postura("arrodillada"))];
const cam = (t) => ({ x: mz(520, 500, su(tr(t, T0, Tfin))), y: mz(1180, 1100, su(tr(t, T0, Tfin))), z: mz(1.3, 1.5, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), luz = su(tr(t, Tsab - 0.2, Tsab + 0.6));
  co.escenaCuarto(g, t, c, { P: k.postura("arrodillada", "orando arriba", 0.5 * luz), cadera: CAD, luna: 0.6, oscuro: 0.1, triste: 0, extra(g, s) {
    m.manosJuntas(g, s.manoA[0] + 8, s.manoA[1] + 6, 0.95);
    k.luzCalida(g, s.cabeza[0], s.cabeza[1] - 120, 500, 0.9 * luz); k.brillo(g, s.cabeza[0], s.cabeza[1] - 60, 220, "255,226,170", 0.7 * luz);
  } });
  k.rayosLuz(g, t, 540 + (CAD[0] + 60 - c.x) * c.z, -100, 0, 600, 1500, 0.8 * luz);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
