import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De frente: detrás de ellos las casas se hunden una tras otra.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const X = (d) => 8 + 11 * (t0(d)), t0 = (d) => d, alto = (x) => { const a = ((x + 6) % 15 + 15) % 15; return a > 11.2 ? 2.6 * Math.sin(Math.PI * (a - 11.2) / 3.8) : 0; };
  k.particulas(E, "humo", { centro: [18, 15, 0], caja: [34, 9, 14], n: 90, tam: 7, color: "#7a6a98" }); const L = k.luz(E, { pos: [60, 27, 5], color: "#c9b8ff", fuerza: 260, alcance: 30 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const x = 54 + 15 * q; T.casas.forEach((c, i) => { const a = k.tramo(t, desde - 0.35 + i * 0.22, desde + 0.65 + i * 0.22); if (i * 15 < x - 9) { c.position.y = -22 * k.sale(a); c.rotation.z = 0.35 * a; } }); L.position.x = x + 8; E.sombraEn([x, Y, 0], 26);
    yo.poner({ pos: [x, Y + alto(x), 0.4], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 15, 1.3), tronco: 0.25 }, cara: "grita", boca: 0.7 }); const xl = x - 4; lu.poner({ pos: [xl, Y + alto(xl), -0.6], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 18, 1.3), tronco: 0.2 }, cara: "grita", boca: 0.7 });
    k.camara(E, { pos: [x + 11 - 1.5 * u, Y + 2.4 + 3 * u, 5 - 7 * u], mira: [x - 5, Y + 2.2, 0], fov: 60, giro: 0.16 - 0.3 * u }, { t, mano: 1.1, golpes: [desde + 0.2, desde + 0.6], fuerza: 0.7 });
  };
}
