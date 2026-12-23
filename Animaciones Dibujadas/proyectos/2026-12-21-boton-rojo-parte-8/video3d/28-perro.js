import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Firulais corre hacia la cámara, a ras del suelo.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const pe = m.perro(E, [0, 0, 0]);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ visible: false }); const z = -5 + 9 * q; pe.poner(t); pe.objeto.position.set(0, 0.6 * Math.abs(Math.sin(t * 13)), z); pe.objeto.rotation.y = -Math.PI / 2 + 0.25;
    k.camara(E, { pos: [2 - 2.4 * u, 1.3 + 0.6 * u, z + 5.6], mira: [0, 2.1, z], fov: 50, giro: 0.1 - 0.14 * u }, { t, mano: 0.6 });
  };
}
