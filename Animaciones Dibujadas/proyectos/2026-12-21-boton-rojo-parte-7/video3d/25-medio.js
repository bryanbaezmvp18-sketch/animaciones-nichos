import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Ella salta al medio y recibe el rayo; todo se vuelve lento.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  const ot = k.personaje(E, m.ROPA.prota), R = m.rayo(E);
  const I = v.frase(14).t("puso"), D = m.trozos(E, { en: I, centro: [0, 4, 0.6], n: 110, colores: ["#ff8fb3", "#ffd0a0", "#ffffff", "#ff5a4a"], fuerza: 7, tam: 0.35, dir: [0, 0.2, -0.4], caja: [0.8, 1.2, 0.4], grav: 3, emite: "#602020" }); k.rafaga(E, { en: I, centro: [0, 4, -0.8], n: 300, color: "#ffd0a0", fuerza: 14 }); ot.objeto.visible = false;
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); D(t); const s = k.suave(k.tramo(t, desde, I)); R([0, 3.9, -30], [0, 4, -0.9], t < I ? 0.7 + 0.3 * k.tramo(t, desde, I) : k.tramo(t, I + 0.75, I + 0.55), t, 1.2);
    ma.poner({ pos: [-7 * (1 - s), 1.6 * Math.sin(s * Math.PI), 0], rumbo: Math.PI - 0.5 * (1 - s), pose: { ...k.POSE_QUIETA, bi: [0.2, 1.4], bd: [0.2, 1.4], tronco: t > I ? -0.25 : 0.1, cab: [0, t > I ? -0.3 : 0, 0] }, cara: "decidido" });
    yo.poner({ pos: [0.3, 0, 4.2], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [1.4, 0.3], bd: [1.4, 0.3] } });
    const a = 1.0 + 0.75 * u; k.camara(E, { pos: [Math.sin(a) * 12.5, 3.4 + 1.2 * u, 1 + Math.cos(a) * 12.5], mira: [0, 4, 1], fov: 50 }, { t, mano: 0.5, golpes: [I], fuerza: 1.0 });
  };
}
