import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// En medio de la calle flota una puerta con luz celeste; él corre hacia ella y se abre.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota), T = m.turba(E, { n: 0, semilla: 5 });
  const pu = m.puertaFlotante(E, [0, 1.2, -6]);
  const Pu = v.frase(5).t("puerta"), F = v.frase(5).fin;
  return (t) => {
    const z = 5 - 2.4 * k.tramo(t, desde, F + 0.3) * (F + 0.3 - desde);
    yo.poner({ pos: [-1.4, 0, z], rumbo: Math.PI, pose: k.poseCorre(t * 10, 1), cara: "miedo" });
    T.correr(t, [0, z + 5], Math.PI);
    pu.poner({ t, abre: k.suave(k.tramo(t, Pu + 0.2, Pu + 0.8)) });
    E.sombraEn([0, 0, z - 4], 26);
    const u = k.muySuave(k.tramo(t, desde, hasta));
    k.camara(E, { pos: [3.5 - 1.5 * u, 6.2 - 1 * u, z + 6.5], mira: [0, 3.8, -6], fov: 50 }, { t, mano: 0.5 });
  };
}
