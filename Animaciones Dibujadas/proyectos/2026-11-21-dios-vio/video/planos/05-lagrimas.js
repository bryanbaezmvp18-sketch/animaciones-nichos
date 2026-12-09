import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…tragaste tus lágrimas» Barrido: una lágrima le cae por la cara y se la seca con la mano.
export const desde = "tragaste";
export const entrada = "barrido";
const Ttra = f(2).t("tragaste"), Tlag = f(2).t("lagrimas"), Tfin = f(2).t("y");
const P0 = k.postura("encorvada", null, 0, { cuello: 0.3 }), S = p.medidas(P0);
const S2 = p.medidas(k.postura("seca lágrima"));
const cam = (t) => { const w = su(tr(t, Tlag, Tlag + 0.5)); return { x: mz(S.cabeza[0], S2.cabeza[0], w) + 10, y: mz(S.cabeza[1], S2.cabeza[1], w) + 90, z: mz(3.0, 3.2, su(tr(t, Ttra, Tfin))) }; };
export function dibuja(g, t) {
  const c = cam(t), seca = su(tr(t, Tlag + 0.1, Tlag + 0.45));
  p.escenaCuarto(g, t, c, { P: k.postura("encorvada", "seca lágrima", seca), luna: 0.64, oscuro: 0.15, extra(g, s) {
    const u = tr(t, Ttra + 0.05, Tlag + 0.3);
    if (u > 0 && seca < 0.6) { const x = s.ojo[0] - 2, y = s.ojo[1] + 12 + u * 70; g.fillStyle = "rgba(215,232,250,0.95)"; g.beginPath(); g.ellipse(x, y, 5, 8, 0, 0, Math.PI * 2); g.fill(); k.brillo(g, x, y, 30, "200,225,255", 0.7); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
