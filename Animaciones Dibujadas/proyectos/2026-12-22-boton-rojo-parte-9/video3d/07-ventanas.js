import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Una casa con cara: sus ventanas negras miran. Zoom.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  F.luz(0); k.luz(E, { pos: [-9, 13, 12], color: "#b8b0ff", fuerza: 420, alcance: 40 }); const ok = k.matPropio("#ff5a3a", { emite: 0, colorEmite: "#ff5a3a" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    F.g.rotation.z = 0.012 * Math.sin(t * 5); const z = k.suave(l); k.camara(E, { pos: [2.4 - 2.4 * u, 2.2 + 5 * z, 26 - 11 * z], mira: [0, 9.4, -4], fov: 56, giro: -0.12 + 0.18 * u }, { t, mano: 0.4 });
  };
}
