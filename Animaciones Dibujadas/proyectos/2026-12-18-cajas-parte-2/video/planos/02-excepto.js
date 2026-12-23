// «…excepto yo.» Él, de frente, con su caja negra; detrás, en la avenida de noche, una multitud sostiene cajas doradas,
// plateadas y de madera que brillan. Un humo morado sale de la suya.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(1).t("excepto") - 0.15;
export const entrada = "destello";
const T0 = m.f(1).t("excepto"), Tfin = m.f(2).inicio;
const C = m.ciudad({ semilla: 3, radio: 4, noche: 1 });
const r = k.azar(5), gente = [];
for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) gente.push({ x: -11 + i * 4.4 + (r() - 0.5) * 1.5 + (j % 2) * 2, z: -7 - j * 5 + (r() - 0.5) * 2, ropa: [k.ROPAS.rico, k.ROPAS.comun, k.ROPAS.pobre, k.ROPAS.rica, k.ROPAS.comun2, k.ROPAS.pobre2][(i + j) % 6], mat: ["oro", "plata", "madera"][(i + 2 * j) % 3], rumbo: (r() - 0.5) * 0.6 });
export function dibuja(g, t) {
  const l = C.cajas.slice();
  gente.forEach((p, i) => { k.muneco(l, { pos: [p.x, 0, p.z], rumbo: p.rumbo, ropa: p.ropa, cara: "normal", parpadeo: m.parpadeo(t, i), pose: k.poseSostiene(1.0) }); m.cajaEnManos(l, { pos: [p.x, 0, p.z], rumbo: p.rumbo, material: p.mat, lado: 1.3 }); });
  m.prota(l, { pos: [0, 0, 0], cara: "decidido", parpadeo: m.parpadeo(t, 8), pose: k.poseSostiene(1.0) });
  m.cajaEnManos(l, { pos: [0, 0, 0], material: "negra", lado: 1.3, abierta: 0 });
  const c = k.mira([0.8, 5.4, 9.0 - 0.8 * k.tramo(t, T0, Tfin)], [0, 4.4, -2]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#3d4450", rejilla: 4 }, niebla: [20, 120], luces: [{ pos: [0, 3.5, 2], color: [150, 80, 255], radio: 6, fuerza: 1 }], t });
  gente.forEach((p) => { if (p.mat === "oro") m.brilloEn(g, c, [p.x, 3, p.z + 1.4], 3.5, "255,210,120", 0.5); });
  k.atmosfera(g, t, 0, 0, { n: 50, color: "150,90,255", al: 0.6, sube: 50, semilla: 4 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.7 });
}
