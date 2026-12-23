import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El botón negro gigante emerge del suelo.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const D = m.trozos(E, { en: desde + 0.05, centro: [0, 0.5, -20], n: 170, colores: ["#6b6385", "#3b3550", "#544c6b"], fuerza: 14, tam: 0.9, dir: [0, 1, 0.3], caja: [5, 0.3, 5] }); k.particulas(E, "humo", { centro: [0, 2, -20], caja: [14, 4, 10], n: 60, tam: 5, inicio: desde, color: "#8a6a80" }); k.luz(E, { pos: [0, 7, -12], color: "#ff4a3a", fuerza: 200, alcance: 24 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); N.sube(k.entra(k.tramo(t, desde + 0.05, desde + 0.85))); N.brillo(1.2 + 0.8 * Math.sin(t * 9));
    k.camara(E, { pos: [6 - 5 * u, 2.2 + 5 * u, -3 + u], mira: [0, 2.4, -20], fov: 58, giro: 0.14 - 0.14 * u }, { t, mano: 1, golpes: [desde + 0.05, desde + 0.5, desde + 0.85], fuerza: 0.9 });
  };
}
