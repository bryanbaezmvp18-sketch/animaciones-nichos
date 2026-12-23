// «En este mundo, las cajas no eran nuestra prisión…» Recuerdo de antes: la plaza de día, la gente con sus cajas en las
// manos; la cámara sube y deja ver la muralla gigante que encierra la ciudad, como una cárcel.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = 0;
const T1 = m.f(1).t("prision"), Tfin = m.f(1).t("eran", 2);
const C = m.ciudad({ semilla: 3, radio: 6 });
const MUR = []; m.muralla360(MUR, 0);
const r = k.azar(4), gente = Array.from({ length: 30 }, (_, i) => ({ x: -13 + (i % 6) * 5.2 + (r() - 0.5) * 1.5 + (Math.floor(i / 6) % 2) * 2, z: 10 - Math.floor(i / 6) * 4.5, ropa: [k.ROPAS.rico, k.ROPAS.comun, k.ROPAS.pobre, k.ROPAS.rica, k.ROPAS.comun2, k.ROPAS.pobre2][i % 6], mat: ["oro", "plata", "madera"][i % 3], ru: (r() - 0.5) * 0.8 }));
const cam = k.ruta([[0, { pos: [4, 6, 34], mira: [0, 4, 0] }], [T1, { pos: [2, 40, 70], mira: [0, 40, -150] }], [Tfin, { pos: [0, 60, 90], mira: [0, 70, -260] }]]);
export function dibuja(g, t) {
  const l = C.cajas.concat(MUR);
  gente.forEach((p, i) => { k.muneco(l, { pos: [p.x, 0, p.z], rumbo: p.ru, ropa: p.ropa, cara: "normal", parpadeo: m.parpadeo(t, i), pose: k.poseSostiene(1.0), mira: [0.3 * Math.sin(t + i), 0] }); m.cajaEnManos(l, { pos: [p.x, 0, p.z], rumbo: p.ru, material: p.mat, lado: 1.3 }); });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.tarde, suelo: { y: 0, color: "#b7a88e", rejilla: 4 }, niebla: [250, 1400], t });
  gente.forEach((p) => { if (p.mat === "oro") m.brilloEn(g, c, [p.x, 3, p.z + 1.4], 3.5, "255,210,120", 0.5); });
  m.acabado(g, t, { color: "rgba(255,170,90,0.12)" });
}
