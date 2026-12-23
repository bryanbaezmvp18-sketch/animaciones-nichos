import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De frente: su cara iluminada por la pantalla mientras lee el primer mensaje.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 4, libre: 9 });
  const yo = k.personaje(E, m.ROPA.prota), tel = m.telefono();
  yo.sostener(tel.g, 1, [0, -1.95, 0.35]);
  const pon = (t) => { P.gente.mover(t); tel.pantalla.emissiveIntensity = 1.2 + 0.4 * Math.sin(t * 9); };
  return (t) => {
    pon(t);
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [1.25, -0.35], cab: [0, 0.4, 0] }, cara: "sospecha" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-0.8, 5.6, 6.5 - 1.2 * u], mira: [0, 5.9, 0], fov: 46 }, { t, mano: 0.25 });
  };
}
