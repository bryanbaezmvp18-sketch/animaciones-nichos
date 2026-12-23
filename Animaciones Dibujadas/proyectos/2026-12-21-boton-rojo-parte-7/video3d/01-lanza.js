import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El doble de ojos rojos lo lanza; la cámara vuela con él.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 1.2, n0: 40, n1: 120 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [4, 9, 0], color: "#ffb070", fuerza: 90, alcance: 26 });
  const ot = k.personaje(E, m.ROPA.prota), G = v.frase(1).t("lanzó") - 0.15;
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const w = Math.max(0, t - G), x = -3 + 13 * w;
    ot.poner({ pos: [-4.6, 0, -3], rumbo: Math.PI / 2 - 0.3, pose: { ...k.POSE_QUIETA, bi: [1.5, 0.1], bd: [1.5, 0.1], tronco: t > G ? 0.35 : -0.1 }, cara: "sonrisa", ojosRojos: true });
    yo.poner({ pos: [t < G ? -2.2 : x + 0.8, t < G ? 0.5 * k.tramo(t, desde, G) : 0.5 + 5 * w - 6 * w * w, -3], rumbo: -Math.PI / 2 + 0.5, pose: { ...k.poseBrazosArriba(0.7, t * 14), pi: [0.7, 0.2], pd: [0.3, 0.2] }, cara: "grita", boca: 0.8 });
    yo.objeto.rotation.z = -0.9 * Math.min(1, w * 2.2);
    k.camara(E, { pos: [-1.5 + 4 * u, 4.6 - 1.2 * u, 6.5 - 1.5 * u], mira: [-3 + 5.5 * u, 3.6, -3], fov: 54, giro: -0.12 * u }, { t, mano: 0.5, golpes: [G], fuerza: 0.6 });
  };
}
