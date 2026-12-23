import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El viejo, con su barba, le levanta el pulgar.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ visible: false }); vi.poner({ pos: [0, 0, 0], rumbo: 0.15, pose: k.poseSaluda(t * 9, 1), cara: "feliz" });
    k.camara(E, { pos: [-3.4 + 3.2 * u, 3.6 + 0.8 * u, 8.8 - 1.8 * u], mira: [0, 4.3, 0], fov: 48, giro: -0.08 + 0.08 * u }, { t, mano: 0.3 });
  };
}
