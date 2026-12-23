import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// A ras del suelo: la rueda chilla y sale disparado.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const M = m.moto(E);
  k.particulas(E, "humo", { centro: [0, 0.5, -2.5], caja: [2, 1, 2], n: 50, color: "#e8e4e0" }); const P = v.frase(6).t("a") ;
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); const d = 30 * Math.pow(Math.max(0, q - 0.25), 2); M.rueda(d * 1.5 + q * 22); M.g.position.set(0, 0, d); M.g.rotation.x = -0.32 * k.suave(k.tramo(t, desde + 0.2, desde + 0.5));
    yo.poner({ pos: [0, 1.1 + 0.3 * k.tramo(t, desde + 0.2, desde + 0.5), d - 0.7], rumbo: 0, pose: m.poseMoto(t), cara: "enojado" });
    k.camara(E, { pos: [2.8 - 1.2 * u, 0.7 + 0.8 * u, 6.5 + d * 0.92], mira: [0, 2.6, d], fov: 58 + 8 * u, giro: 0.14 }, { t, mano: 0.9, golpes: [desde + 0.25], fuerza: 0.5 });
  };
}
