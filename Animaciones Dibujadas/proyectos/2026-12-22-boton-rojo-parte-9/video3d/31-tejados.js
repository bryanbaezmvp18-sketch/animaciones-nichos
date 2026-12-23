import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De lado: corren por la cumbrera saltando de casa en casa, con la luna detrás.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const X = (d) => 8 + 11 * (t0(d)), t0 = (d) => d, alto = (x) => { const a = ((x + 6) % 15 + 15) % 15; return a > 11.2 ? 2.6 * Math.sin(Math.PI * (a - 11.2) / 3.8) : 0; };
  k.luz(E, { pos: [30, 28, 14], color: "#c9b8ff", fuerza: 300, alcance: 50 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const x = 11 + 15 * q, xl = x - 3.8; E.sombraEn([x, Y, 0], 24); yo.poner({ pos: [x, Y + alto(x), 0], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 15, 1.3), bi: [-1.2, 0.3], tronco: 0.25 }, cara: "decidido" }); lu.poner({ pos: [xl, Y + alto(xl), 0], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 18, 1.3), bd: [1.5, 0.1], tronco: 0.2 }, cara: "miedo" });
    k.camara(E, { pos: [x + 3 - 5 * u, Y + 1.6 + 2 * u, 17 - 1.5 * u], mira: [x - 1.4, Y + 3.2, 0], fov: 54, giro: -0.08 + 0.14 * u }, { t, mano: 0.8 });
  };
}
