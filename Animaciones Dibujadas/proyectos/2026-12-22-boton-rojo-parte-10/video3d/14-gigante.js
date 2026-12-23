import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde lo alto: el botón brilla y ellos se ven diminutos.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.luz(E, { pos: [0, 9, -14], color: "#ff4a3a", fuerza: 220, alcance: 28 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.4 + 1.2 * k.pulso(t, v.frase(6).t("Gigante"), 0.5)); J.capa(t, 2); yo.poner({ pos: [-1, 0, -9.5], rumbo: Math.PI }); lu.poner({ pos: [1.8, 0, -8.6], rumbo: Math.PI }); j.poner({ pos: [-5, 0, -7], rumbo: Math.PI - 0.5 });
    k.camara(E, { pos: [3 * Math.sin(u * 1.4), 24 - 9 * u, -2 + 2 * u], mira: [0, 1.5, -18], fov: 56, giro: 0.5 - 0.5 * u }, { t, mano: 0.4 });
  };
}
