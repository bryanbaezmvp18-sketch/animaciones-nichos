import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…y fingiste que todo estaba bien.» Zoom: levanta una máscara blanca sonriente y se la pone delante de la cara.
export const desde = "fingiste";
export const entrada = "zoom";
const Tfin0 = f(2).t("fingiste"), Ttodo = f(2).t("todo"), Tbien = f(2).t("bien"), Tfin = f(3).inicio;
const S = p.medidas(k.postura("sentada"));
const cam = (t) => ({ x: S.cabeza[0] + 60, y: S.cabeza[1] + 120, z: mz(2.2, 2.45, su(tr(t, Tfin0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tbien, 0.05));
  const sube = su(tr(t, Tfin0 + 0.05, Ttodo + 0.35));
  p.escenaCuarto(g, t, c, { P: k.postura("sostiene algo", "seca lágrima", sube, { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4, torso: 0.15 }), luna: 0.66, oscuro: 0.12, extra(g, s) {
    const x = mz(s.manoA[0] + 10, s.cabeza[0] + 34, sube), y = mz(s.manoA[1] - 40, s.cabeza[1] + 4, sube);
    p.mascara(g, x, y, 0.85, mz(-0.5, -0.05, sube), 1);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
