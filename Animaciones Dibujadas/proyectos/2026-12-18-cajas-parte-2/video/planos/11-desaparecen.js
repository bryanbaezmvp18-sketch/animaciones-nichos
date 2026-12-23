// «Todas las cajas desaparecieron...» En la plaza, la gente con sus cajas en las manos: en «desaparecieron» cada caja
// se encoge en un destello y se esfuma; todos se miran las manos.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(7).inicio;
export const entrada = "destello";
const F = m.f(7), T0 = F.inicio, Td = F.t("desaparecieron");
const C = m.ciudad({ semilla: 3, radio: 4 });
const r = k.azar(9), gente = Array.from({ length: 36 }, (_, i) => ({ x: -14 + (i % 6) * 5.4 + (r() - 0.5) * 1.5 + (Math.floor(i / 6) % 2) * 2.2, z: 6 - Math.floor(i / 6) * 4.5 + (r() - 0.5) * 2, ropa: [k.ROPAS.rico, k.ROPAS.comun, k.ROPAS.pobre, k.ROPAS.rica, k.ROPAS.comun2, k.ROPAS.pobre2][i % 6], mat: ["oro", "plata", "madera"][i % 3], ret: r() * 0.4 }));
export function dibuja(g, t) {
  const l = C.cajas.slice();
  gente.forEach((p, i) => {
    const u = k.tramo(t, Td + p.ret, Td + p.ret + 0.25);
    k.muneco(l, { pos: [p.x, 0, p.z], rumbo: 0.2 * Math.sin(i), ropa: p.ropa, cara: u > 0.5 ? "sorpresa" : "normal", parpadeo: m.parpadeo(t, i), pose: k.poseSostiene(1.0) });
    if (u < 1) m.cajaEnManos(l, { pos: [p.x, 0, p.z], rumbo: 0.2 * Math.sin(i), material: p.mat, lado: 1.5 * (1 - u) + 0.01 });
  });
  const c = k.ruta([[T0, { pos: [2, 10, 22], mira: [0, 3.5, -6] }], [m.f(7).t("murallas"), { pos: [-2, 9, 18], mira: [0, 4, -8] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.dia, suelo: { y: 0, color: "#b7a88e", rejilla: 4 }, niebla: [200, 900] });
  gente.forEach((p, i) => { const q = k.punto3d(c, [p.x + 1.4 * Math.sin(0.2 * Math.sin(i)), 2.9, p.z + 1.5]); if (q) k.fogonazo(g, q.x, q.y, t - Td - p.ret, 260, "255,230,170"); });
  m.acabado(g, t);
}
