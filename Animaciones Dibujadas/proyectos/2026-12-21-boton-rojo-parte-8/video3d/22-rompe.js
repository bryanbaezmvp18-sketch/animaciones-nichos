import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El golpe: la espada parte el botón rojo.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  G.poner({ pos: [0, 0, -40], esc: 7, rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [0.9, 0.5], bi: [0.4, 0.7], cab: [0, -0.1, 0] }, cara: "grita", boca: 0.9, ojosRojos: true }); const cb = G.donde("ojos"), M = [cb[0], cb[1] + 2.4, cb[2] + 1.6];
  const I = v.frase(11).t("rompí") + 0.08, D = m.trozos(E, { en: I, centro: M, n: 120, colores: ["#ff2a2a", "#ff8a6a", "#2a2d33"], fuerza: 13, tam: 0.7, dir: [0, 0.3, 1], caja: [1, 1, 0.4], emite: "#701010" }); k.rafaga(E, { en: I, centro: M, n: 320, color: "#9fd8ff", fuerza: 22 }); const L = k.luz(E, { pos: [M[0], M[1], M[2] + 4], color: "#8fd0ff", fuerza: 0, alcance: 50 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t * 0.4); es(1); D(t); const p = k.entra(k.tramo(t, desde - 0.1, I)), w = Math.max(0, t - I); bf(3 + 2 * Math.sin(t * 40), t > I); L.intensity = t > I ? 420 * Math.max(0.1, 1 - w * 1.4) : 0;
    G.poner({ cara: t > I ? "susto" : "grita", boca: 0.9, pose: { ...k.POSE_QUIETA, bd: [0.9, 0.9], bi: [0.4, 1.0], cab: [0, -0.1 - 0.35 * Math.min(1, w * 1.6), 0], tronco: -0.12 * Math.min(1, w) } });
    const y = M[1] - 3.4, z = M[2] + 2.8 + 6 * (1 - p) + 3 * w; E.sombraEn([M[0], y, z], 40);
    yo.poner({ pos: [M[0] + 1.4 + 3 * (1 - p), y + 3 * (1 - p), z], rumbo: Math.PI + 0.3, pose: { ...k.POSE_QUIETA, bd: [2.8 - 1.5 * p, 0], bi: [2.2 - 1 * p, 0.1], pi: [0.9, 0.2], pd: [-0.4, 0.2] } });
    k.camara(E, { pos: [M[0] - 11 + 7 * u, M[1] - 2 + 3 * u, M[2] + 17 + 2 * u], mira: [M[0], M[1] - 1, M[2]], fov: 58, giro: -0.16 + 0.22 * u }, { t, mano: 0.4, golpes: [I], fuerza: 1.6 });
  };
}
