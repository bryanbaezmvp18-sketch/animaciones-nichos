import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde la calle hacia arriba: el cielo nocturno se agrieta, las grietas brillan y se abren dos ojos gigantescos que
// miran la ciudad; en «ciudad» miran hacia abajo, a nosotros.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [200, 2000], lejos: 6000, post: { bloom: 0.8, umbral: 0.7, vineta: 0.45 } });
  const B = m.barrio(E, { noche: true, gente: 0 });
  m.despejar(B, (x, z) => Math.abs(x) < 9 && z > 30 && z < 70);
  const R = m.cieloRoto(E, { centro: [0, -40], alto: 230 });
  const f = v.frase(10), Ag = f.t("agrietado"), O = f.t("ojos"), Ci = f.t("ciudad");
  E.sombraEn([0, 0, 40], 60);
  return (t) => {
    const gr = k.tramo(t, Ag - 0.5, Ag + 0.7), ab = k.entra(k.tramo(t, O - 0.3, O + 0.3));
    const mira = t < Ci - 0.3 ? [Math.sin((t - O) * 1.8) * 0.9, -0.3] : [0, 0.9 * k.entra(k.tramo(t, Ci - 0.3, Ci + 0.1))];
    R.poner({ t, grietas: gr, abiertos: ab, mira });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [2, 2.2, 62 - 4 * u], mira: [0, 30 + 120 * u, 10 - 40 * u], fov: 66 }, { t, golpes: [O], fuerza: 0.3, mano: 0.4 });
  };
}
