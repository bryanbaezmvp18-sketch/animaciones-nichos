import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Ella grita y señala; la cámara entra de golpe a su cara.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  const f = v.frase(11);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); yo.poner({ visible: false }); ma.poner({ pos: [0, 0, 0], rumbo: 0.25, pose: { ...k.poseSenala(1, 1), tronco: 0.1 }, cara: "grita", boca: k.bocaHabla(t, f.inicio, f.t("Yo")) });
    const z = k.suave(k.tramo(t, desde, desde + 0.35)); k.camara(E, { pos: [2.5 - 1.5 * z, 4.2, 10.5 - 4.6 * z - 0.6 * u], mira: [0.2, 4.2, 0], fov: 48, giro: 0.08 * (1 - u) }, { t, mano: 0.7 });
  };
}
