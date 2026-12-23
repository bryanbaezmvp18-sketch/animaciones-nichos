import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Los perros pasean de manos, con el rabo al aire.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 2 }, (_, i) => m.vecino(E, i));
  const D = [0, 1].map(() => m.perro(E, [0, 0, 0])); D.forEach((d) => { [3, 4].forEach((i) => { const p = d.objeto.children[i]; p.position.x = 1.5; p.position.y = 1.0; p.scale.y = 1.5; }); d.objeto.scale.setScalar(1.5); d.objeto.children[2].position.set(1.75, 1.75, 0); });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d, i) => { d.poner(t); const x = -4.2 + q * 2.4 + i * 5.2, g = d.objeto; g.position.set(x, 2.6 + 0.25 * Math.abs(Math.sin(t * 11 + i)), 4 - (i % 2) * 1.6); g.rotation.set(0, -0.75, -1.3 + 0.1 * Math.sin(t * 11 + i)); g.children[2].rotation.z = 1.25 + 0.1 * Math.sin(t * 8 + i); [3, 4].forEach((n) => { g.children[n].rotation.z = PI / 2 + 0.4 * Math.sin(t * 11 + i + n * PI); }); }); V.forEach((p, i) => m.gira(p, { pos: [-2 + q * 2 + i * 5, 0, -3.5], rumbo: PI / 2 - 0.6, pose: m.poseManos(t * 9 + i), cara: "feliz" }));
    k.camara(E, { pos: [-2.5 + 2.6 * q, 1.5 + 1.0 * u, 19.5 - 1.5 * u], mira: [-0.4 + 2.2 * q, 0.9, 3], fov: 52, giro: -0.12 + 0.16 * u }, { t, mano: 0.5 });
  };
}
