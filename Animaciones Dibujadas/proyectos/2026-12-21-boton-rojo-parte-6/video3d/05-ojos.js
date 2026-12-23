import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Negro total: solo dos ojos rojos que se acercan flotando.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.05, luna: 0.03 }), ma = k.personaje(E, m.ROPA.madre), O = v.frase(5).t("dos") - 0.1;
  const L = k.luz(E, { pos: [0, 5, 0], color: "#ff1a1a", fuerza: 0, alcance: 9 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const z = -9 + 9.5 * k.suave(k.tramo(t, O, hasta + 0.2)), y = 0.35 * Math.sin(t * 1.7);
    ma.poner({ visible: t > O, pos: [0.4 * Math.sin(t * 1.1), y, z], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0, 0, 0.35 * Math.sin(t * 0.9)] }, cara: "sonrisa", ojosRojos: true, parpadeo: 1 });
    L.position.set(0, y + 4.9, z + 1.6); L.intensity = t > O ? 0.9 : 0;
    k.camara(E, { pos: [0, 4.9, 6], mira: [0, 4.6, -4], fov: 44 }, { t, mano: 0.5 });
  };
}
