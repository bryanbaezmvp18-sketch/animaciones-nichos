import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El protagonista se acerca a una gran ventana redonda; al otro lado, el espacio y un planeta morado con anillos.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "espacio", niebla: false, lejos: 8000, post: { bloom: 0.8, umbral: 0.7, vineta: 0.5 } });
  E.hemi.intensity = 0.4;
  const { THREE } = k;
  // la pared con su ventana redonda (un agujero en una pared gruesa) y el marco que brilla
  const mp = k.mat("#2a3140", { metal: 0.6, rugoso: 0.4 });
  for (const [w, h, x, y] of [[31, 44, -24.5, 20], [31, 44, 24.5, 20], [18, 3, 0, 1.5], [18, 23, 0, 32.5]]) E.pon(k.bloque(w, h, 1.5, mp, x, y, -0.75));
  const marco = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.7, 12, 96), k.mat("#5fe0ff", { emite: 2.2 })); marco.position.set(0, 12, 0.1); E.pon(marco);
  E.pon(k.bloque(80, 0.4, 40, k.mat("#1c222c", { metal: 0.5, rugoso: 0.4 }), 0, -0.2, 15));
  m.planeta(E, { pos: [-150, 200, -2200], radio: 260 });
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [0, 10, 6], color: "#c08aff", fuerza: 80, alcance: 30 });
  const Ve = v.frase(17).t("ventana"), Ver = v.frase(17).t("verdad");
  return (t) => {
    const anda = k.entra(k.tramo(t, desde - 0.2, Ve + 0.6)), z = 16 - 12 * anda;
    yo.poner({ pos: [0, 0, z], rumbo: Math.PI, pose: anda < 1 ? k.poseAnda(t * 7, 0.6) : { ...k.POSE_QUIETA, bi: [0.4, 0.3], bd: [0.4, 0.3] }, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3)), pasa = k.muySuave(k.tramo(t, Ver - 0.9, hasta + 0.3));
    k.camara(E, { pos: [2.5 - 1.5 * pasa, 5 + 6 * pasa, 26 - 8 * u - 12 * pasa], mira: [0, 8 + 4 * pasa, -10 - 200 * pasa], fov: 52 }, { t, mano: 0.3 });
  };
}
