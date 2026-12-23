import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Grúa hacia arriba: la plaza revive, llena de gente y confeti.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const r = k.azar(9), N = Array.from({ length: 16 }, (_, i) => ({ p: k.personaje(E, k.ropaAlAzar(r)), x: ((i % 6) - 2.5) * 3 + r(), z: -2 - Math.floor(i / 6) * 3.4, f: r() * 6 }));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.forEach((o, i) => { const y = Math.abs(Math.sin(t * 6 + o.f)) * 0.9; o.p.poner({ pos: [o.x, y, o.z + 1.6 * q], rumbo: 0, pose: k.poseBrazosArriba(1, t * 9 + o.f), cara: i % 2 ? "feliz" : "risa" }); }); yo.poner({ visible: false });
    k.camara(E, { pos: [6 - 9 * u, 2.5 + 7.5 * u, 10 + 5 * u], mira: [0, 4 - 0.5 * u, -5], fov: 58, giro: 0.1 - 0.12 * u }, { t, mano: 0.3 });
  };
}
