import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Las casas se arrancan del suelo y vuelan.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const D = B.casas.slice(0, 10).map((c, i) => m.trozos(E, { en: desde + 0.1 + i * 0.09, centro: [c.g.position.x * 0.85, 0.5, c.g.position.z], n: 26, colores: ["#4f4668", "#3b3550"], fuerza: 9, tam: 0.8, dir: [0, 1, 0.1], caja: [4, 0.3, 4] })), P0 = B.casas.map((c) => c.g.position.clone());

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); B.casas.forEach((c, i) => { const a = k.suave(k.tramo(t, desde + 0.05 + i * 0.03, desde + 1.15 + i * 0.06)); c.g.position.set(P0[i].x * (1 - 0.62 * a), (15 + (i % 4) * 5) * a, P0[i].z - 22 * a); c.g.rotation.z = (i % 2 ? 1 : -1) * 0.9 * a; c.g.rotation.x = 0.4 * a; c.luz(1.3, "#ff5a2a"); });
    k.camara(E, { pos: [-3 + 5 * u, 2 + 2 * u, 15 - 3 * u], mira: [0, 8 + 6 * u, -30], fov: 66, giro: -0.14 + 0.26 * u }, { t, mano: 1.4, golpes: [desde + 0.1, desde + 0.5, desde + 0.9], fuerza: 0.9 });
  };
}
