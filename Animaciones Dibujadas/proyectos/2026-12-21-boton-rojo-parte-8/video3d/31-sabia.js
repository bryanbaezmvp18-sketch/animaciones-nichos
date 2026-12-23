import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de su madre, orgullosa.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const ma = k.personaje(E, m.ROPA.madre);
  const f = v.frase(16);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ visible: false }); ma.poner({ pos: [0, 0, 0], rumbo: 0.15, pose: { ...k.poseHabla(t, 0.6), cab: [0, 0.05, 0.1] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    k.camara(E, { pos: [2 - 2.4 * u, 4.6, 8 - 2.4 * u], mira: [0, 4.4, 0], fov: 46 }, { t, mano: 0.25 });
  };
}
