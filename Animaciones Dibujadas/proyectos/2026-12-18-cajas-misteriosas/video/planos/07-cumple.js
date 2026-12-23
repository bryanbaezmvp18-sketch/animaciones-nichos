// «Algunos se convertían en médicos, otros en millonarios y otros estaban condenados a trabajar toda su vida.» En el
// escenario de los 18 años, tres jóvenes abren su caja: un fogonazo y se convierten en médico, en millonario (le
// llueven billetes) y en obrero (con su pico, bajo una luz gris). La cámara recorre el escenario.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(5).inicio;
export const entrada = "zoom";
const F5 = m.f(5), Tm = F5.t("medicos"), Tr = F5.t("millonarios"), Tc = F5.t("condenados"), Tfin = m.f(6).inicio;
const L = m.plaza();
const jovenes = [
  { x: -10, antes: k.ROPAS.comun, despues: k.ROPAS.medico, mat: "plata", T: Tm, cara: "feliz" },
  { x: 0, antes: k.ROPAS.comun2, despues: k.ROPAS.empresario, mat: "oro", T: Tr, cara: "feliz" },
  { x: 10, antes: k.ROPAS.pobre, despues: k.ROPAS.obrero, mat: "madera", T: Tc, cara: "triste" },
];
const toma = (x, d = 17) => ({ pos: [x + 2, 7, d], mira: [x, 5.4, 0] });
const cam = k.ruta([[F5.inicio, toma(-12, 17)], [Tm + 0.2, toma(-10)], [Tr - 0.15, toma(-8)], [Tr + 0.3, toma(0)], [Tc - 0.15, toma(2)], [Tc + 0.3, toma(10)], [Tfin, toma(11, 13)]]);
const r = k.azar(4), billetes = Array.from({ length: 30 }, () => [(r() - 0.5) * 8, r() * 6, (r() - 0.5) * 4, r() * 6]);
export function dibuja(g, t) {
  const l = L.slice();
  jovenes.forEach((J) => {
    const despues = t >= J.T + 0.08;
    const abre = k.entra(k.tramo(t, J.T - 0.35, J.T));
    k.muneco(l, { pos: [J.x, 1.6, 1], ropa: despues ? J.despues : J.antes, cara: despues ? J.cara : "sorpresa", parpadeo: m.parpadeo(t, J.x + 20), pose: despues ? (J.mat === "oro" ? k.poseBrazosArriba(0.8, t * 6) : J.mat === "madera" ? { ...k.POSE_QUIETA, bd: [1.2 + 0.6 * Math.sin(t * 7), 0], tronco: 0.12 } : k.poseSostiene(0.6)) : k.poseSostiene(1.0) });
    if (!despues) m.cajaEnManos(l, { pos: [J.x, 1.6, 1], material: J.mat, lado: 1.6, abierta: abre });
    if (despues && J.mat === "madera") k.caja(l, { pos: [J.x + 1.6, 4.2, 2.4], M: k.rotX(-0.6 - 0.6 * Math.sin(t * 7)), centro: [0, 0, 0], tam: [0.3, 3, 0.3], color: "#7a5236" });
  });
  for (const [x, y0, z, o] of billetes) {
    const u = t - Tr; if (u < 0) break;
    const y = 12 - ((u * 4 + o) % 10);
    k.caja(l, { pos: [x, 1.6 + y, z + 1], M: k.mulM(k.rotY(o + t * 3), k.rotX(0.5)), tam: [1, 0.5, 0.05], color: "#5fbf5a", sombra: false, borde: false });
  }
  const c = cam(t);
  const gris = k.tramo(t, Tc, Tc + 0.5);
  k.pinta3d(g, c, l, { cielo: m.mezCielo(k.CIELOS.tarde, k.CIELOS.interior, gris * 0.6), suelo: { y: 0, color: "#7c8a99", rejilla: 4 }, niebla: [80, 400] });
  jovenes.forEach((J) => { const p = k.punto3d(c, [J.x, 4, 2]); if (p) k.fogonazo(g, p.x, p.y, t - J.T, 700, J.mat === "oro" ? "255,210,110" : J.mat === "plata" ? "200,230,255" : "200,170,130"); });
  k.atmosfera(g, t, 0, 0, { n: 40, color: "255,220,160", al: 0.6 });
  m.acabado(g, t, { color: gris > 0 ? `rgba(60,70,90,${0.35 * gris})` : null });
}
