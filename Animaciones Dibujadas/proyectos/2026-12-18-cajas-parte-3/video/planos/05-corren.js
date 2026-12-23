// «Todos corrían desesperados. Entre la multitud,» La gente corre hacia la cámara gritando; detrás, una criatura
// enorme avanza por la avenida. La cámara retrocede con ellos.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(4).inicio;
export const entrada = "barrido";
const T0 = m.f(4).inicio, Tfin = m.f(5).t("vi");
const r = k.azar(17), gente = Array.from({ length: 28 }, (_, i) => ({ x: -12 + r() * 24, z: -4 - r() * 40, v: 7 + r() * 3, f: r() * 6, ropa: [k.ROPAS.rico, k.ROPAS.comun, k.ROPAS.pobre, k.ROPAS.rica, k.ROPAS.comun2, k.ROPAS.pobre2, k.ROPAS.medico, k.ROPAS.obrero][i % 8], cara: ["grita", "miedo", "susto"][i % 3] }));
export function dibuja(g, t) {
  const l = m.CIUDAD_NOCHE.cajas.concat(m.CALLE_ROTA);
  const u = t - T0;
  gente.forEach((p, i) => k.muneco(l, { pos: [p.x + 0.6 * Math.sin(u * 2 + i), 0, p.z + p.v * u], rumbo: 0.15 * Math.sin(i), ropa: p.ropa, cara: p.cara, pose: k.poseCorre(u * 11 + p.f) }));
  const pie = [6, 0, -110 + u * 8];
  m.monstruo(l, { pie, esc: 1.6, t, anda: u * 3 });
  const c = k.mira([-2, 5.5, 16 + 8.5 * u], [0, 8, -30 + 8.5 * u]);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430", rejilla: 6 }, niebla: [40, 500], t });
  m.fuegos(g, c, t, m.FUEGOS);
  m.ojosMonstruo(pie, 1.6, 0, u * 3).forEach((o) => m.brilloEn(g, c, o, 8, "255,40,20", 1));
  k.atmosfera(g, t, 0, 0, { n: 50, color: "255,150,80", al: 0.6, sube: 60, semilla: 6 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.7 });
}
export const desenfoque = () => 0.25;
