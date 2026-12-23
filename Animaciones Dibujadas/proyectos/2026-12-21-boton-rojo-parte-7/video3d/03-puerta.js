import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La puerta revienta hacia la cámara en astillas.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 1.2, n0: 40, n1: 120 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [4, 9, 0], color: "#ffb070", fuerza: 90, alcance: 26 });
  const X = v.frase(2).t("explotó"), D = m.trozos(E, { en: X, centro: [0, 4, -9], n: 130, colores: ["#5a3a26", "#7a4a2a", "#3a2417", "#ff7a3a"], fuerza: 15, tam: 0.6, caja: [2.2, 3.4, 0.3], dir: [0, 0.35, 1.1] });
  k.rafaga(E, { en: X, centro: [0, 4, -8.5], n: 260, color: "#ffb04a", fuerza: 16 }); k.particulas(E, "humo", { centro: [0, 3, -8], caja: [6, 5, 2], inicio: X, n: 60, color: "#6a5a58" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const x = t > X; C.golpe(x ? 0 : Math.abs(Math.sin(t * 30)) * k.tramo(t, desde, X)); C.abrir(x ? 1.05 : 0); C.roja.intensity = x ? 160 * Math.max(0.35, 1 - (t - X) * 1.4) : 20; D(t); yo.poner({ visible: false });
    k.camara(E, { pos: [-2.6 + 3.4 * u, 1.6 + 2 * u, 1 + (x ? 3 * k.suave(k.tramo(t, X, hasta)) : -1.4 * k.tramo(t, desde, X))], mira: [0, 4.2, -9], fov: 54, giro: 0.08 }, { t, mano: 0.4, golpes: [X], fuerza: 1.1 });
  };
}
