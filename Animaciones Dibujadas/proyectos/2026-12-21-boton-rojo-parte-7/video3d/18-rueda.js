import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Rueda por el suelo; la cámara corre a su lado, a ras de tierra.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  k.particulas(E, "polvo", { centro: [0, 1, 2], caja: [22, 3, 5], n: 220, tam: 0.35, color: "#e8cfae" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); const p = k.suave(k.tramo(t, desde - 0.25, hasta - 0.1)), x = -11 + 11 * p;
    yo.poner({ pos: [x, 0, 2], rumbo: 1.2, pose: { ...k.poseManosCabeza(0.7), pi: [1.3, 0.1], pd: [1.1, 0.1] }, cara: "grita", tumbado: 1 }); yo.objeto.rotation.set(0, 1.57, 0); yo.cuerpo.rotation.y = -13 * p; yo.cuerpo.position.y = 1.0;
    k.camara(E, { pos: [x + 1 - 4 * u, 1.8 + 1.4 * u, 12 - u], mira: [x - 2.5, 1.5, 2], fov: 50, giro: 0.1 * Math.sin(t * 9) }, { t, mano: 0.9 });
  };
}
