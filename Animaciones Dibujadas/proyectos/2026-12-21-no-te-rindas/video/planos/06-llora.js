import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «pero llora en silencio.» Barrido abajo a su cuarto: sola, sentada en la cama, se quita la máscara sonriente y llora;
// le caen las lágrimas. Todo se apaga un poco.
export const desde = (vv) => vv.frase(4).t("llora");
export const entrada = "barrido-abajo";
const T0 = f(4).t("llora") - 0.001, Tll = f(4).t("llora"), Tfin = f(5).t("conoces");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-dia", t, T0, Tfin, { z0: 1.12, z1: 1.2, oscuro: 0.25, tinte: "120,140,200", tinteAl: 0.2 });
  const u = su(tr(t, T0 + 0.05, Tll + 0.45));
  const s = ella(g, t, 540, 2050, 1.6, { postura: "sentada", silla: false, cara: k.expresion("sonrie", "llora", u), pose: k.poseFrente("sostiene", "abajo", u) });
  // la máscara sonriente baja de su cara a su mano
  p.mascara(g, mz(s.cabeza[0], s.manoDer[0] + 40, u), mz(s.cabeza[1], s.manoDer[1] + 30, u), mz(1.5, 0.9, u), mz(0, 0.6, u), mz(1, 0.85, u));
  [0, 0.45, 0.9].forEach((d, i) => { const q = tr(t, Tll + 0.2 + d, Tll + d + 0.9); vo.lagrima(g, s.ojos[i % 2][0], s.ojos[i % 2][1] + 20, s.ojos[i % 2][0] + (i % 2 ? 10 : -10), s.ojos[i % 2][1] + 260, q); });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
