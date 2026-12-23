import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Por fuera: la estación en forma de anillo flota sobre un planeta morado y naranja con anillos, que no es la Tierra;
// la cámara se aleja hasta verlo entero.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "espacio", niebla: false, lejos: 12000, post: { bloom: 0.8, umbral: 0.7, vineta: 0.45 } });
  E.hemi.intensity = 0.5;
  const est = m.estacion(E, { pos: [0, 0, 0], radio: 120 });
  m.planeta(E, { pos: [-300, -700, -2600], radio: 1500 });
  const T = v.frase(18).t("Tierra");
  return (t) => {
    est.rotation.z = t * 0.05;
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.6));
    k.camara(E, { pos: [90 + 110 * u, 230 + 40 * u, 300 + 520 * u], mira: [0, 100 - 300 * u, 0 - 600 * u], fov: 56 }, { t, mano: 0.3 });
    void T;
  };
}
