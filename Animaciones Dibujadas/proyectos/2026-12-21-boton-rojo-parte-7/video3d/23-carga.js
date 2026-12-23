import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El doble, en lo alto de los escombros, carga un rayo rojo.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ot = k.personaje(E, m.ROPA.prota), R = m.rayo(E);
  E.pon(k.bloque(5, 4, 5, k.mat("#8f8a86"), 0, 2, -12)); const L = k.luz(E, { pos: [0, 10, -9], color: "#ff2a1a", fuerza: 0, alcance: 24 }); const A = k.aura(E, { color: "#ff3a20", radio: 1.2, centro: [0, 9.2, -9.4], opacidad: 0.7 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); yo.poner({ visible: false }); const c = k.suave(k.tramo(t, desde, hasta - 0.05)); L.intensity = 160 * c;
    ot.poner({ pos: [0, 4, -12], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [1.55, -0.3], bd: [1.55, -0.3], pi: [0.25, 0.2], pd: [-0.25, 0.2] }, cara: "sonrisa", ojosRojos: true });
    A.position.set(0, 7.4, -9.2); A.latir(t); A.scale.multiplyScalar(0.3 + 1.1 * c); R([0, 7.4, -9.2], [0, 7.4, -9], 0, t);
    k.camara(E, { pos: [-5 + 4 * u, 3 + 1.5 * u, 3.5 - 3.5 * u], mira: [0, 7.4, -12], fov: 56, giro: 0.16 - 0.1 * u }, { t, mano: 0.4 + c });
  };
}
