import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La campana enorme se balancea contra la luna.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-6, 58, -80], rl: 17 }), ca = m.campanario(E), G = [desde + 0.68, desde + 1.3]; for (const [x, z, s] of [[-17, -12, 4], [17, -10, 9]]) { const c = m.casaTorcida({ semilla: s }); c.g.position.set(x, 0, z); E.pon(c.g); } k.luz(E, { pos: [5, 27, 9], color: "#ffcf8a", fuerza: 260, alcance: 30 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    ca(0.62 * Math.sin((t - desde) * 5.05 - 1.85)); k.camara(E, { pos: [-9 + 13 * u, 21 - 1.5 * u, 27 - 3 * u], mira: [0, 30, 0], fov: 56, giro: -0.2 + 0.3 * u }, { t, mano: 0.4, golpes: G, fuerza: 0.7 });
  };
}
