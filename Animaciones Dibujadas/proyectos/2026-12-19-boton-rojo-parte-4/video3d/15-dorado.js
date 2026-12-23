import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primerísimo plano: en su muñeca no hay un botón rojo… hay uno dorado que brilla.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const vi = k.personaje(E, m.ROPA.viejo); const b = m.botonDorado(vi); vi.cab.visible = false;
  const Do = v.frase(15).t("dorado");
  return (t) => {
    const w = m.brazoAlFrente(vi, { t, acerca: 0.05, pos: [0, 0, 0] });
    b.poner({ brillo: 1 + 1.5 * Math.max(0, Math.sin((t - Do) * 6)) * (t > Do ? 1 : 0) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [w[0] + 2.6 - 0.4 * u, w[1] + 0.9, w[2] + 2.2 - 0.4 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.3, golpes: [Do] });
  };
}
