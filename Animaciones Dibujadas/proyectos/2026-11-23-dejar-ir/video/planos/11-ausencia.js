import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Y aunque hoy su ausencia te duela,» Corte: la cama: ella sentada a un lado; la cámara pasa al otro lado, vacío,
// con su almohada.
export const desde = (vv) => vv.frase(7).inicio;
const T0 = f(7).inicio, Taus = f(7).t("ausencia"), Tfin = f(7).t("algun");
const cam = (t) => { const u = su(tr(t, T0, Taus + 0.4)); return { x: mz(200, -110, u), y: 1300, z: mz(1.7, 1.9, su(tr(t, T0, Tfin))) }; };
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P: k.postura("encorvada", null, 0, { cuello: -0.25 * su(tr(t, Taus, Taus + 0.5)) }), luna: 0.62, oscuro: 0.12, extra(g) {
    g.fillStyle = "#e8e0d6"; k.redondo(g, -230, 1340, 170, 52, 24); g.fill();
    g.fillStyle = "rgba(0,0,0,0.15)"; g.beginPath(); g.ellipse(-140, 1366, 60, 10, 0, 0, Math.PI * 2); g.fill();
    k.luzCalida(g, -140, 1360, 260, 0.25, "160,180,230");
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
