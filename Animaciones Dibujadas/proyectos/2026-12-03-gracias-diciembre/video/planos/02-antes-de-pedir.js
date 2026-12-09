import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Y antes de pedirle algo más a Dios, quiero que recuerdes…» Barrido: de noche, junto a la ventana, se arrodilla para orar…
// y se detiene a recordar.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "barrido";
const T0 = f(1).t("y"), Tdio = f(1).t("dios"), Tfin = f(1).t("recuerdes");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.3, z0: 1.05, z1: 1.14 });
  const baja = su(tr(t, T0, T0 + 0.8)), pausa = su(tr(t, Tdio + 0.2, Tfin));
  const W = (a) => p.el(g, t, 540, 1830, 1.12, { postura: a, cara: k.expresion("ora arriba", "pensativa" in {} ? "neutra" : "neutra", pausa), pose: k.poseFrente("abajo", "orando", baja), semilla: 3 });
  const s = p.el(g, t, 540, 1830, 1.12, { postura: "arrodillada", cara: k.expresion("ora arriba", "triste", pausa), pose: k.poseFrente("orando", "mano al pecho", pausa), semilla: 3 });
  k.brillo(g, s.cabeza[0], s.cabeza[1] - 160, 200, "255,226,170", 0.4 * pausa);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
