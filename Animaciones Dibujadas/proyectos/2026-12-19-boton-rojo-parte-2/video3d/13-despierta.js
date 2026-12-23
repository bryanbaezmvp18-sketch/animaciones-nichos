import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Despierta de golpe en su habitación, sentado en la cama, con unas gafas de realidad virtual.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  C.reloj(5);
  const G = v.frase(12).t("gafas");
  return (t) => {
    const sal = k.pulso ? k.pulso(t, desde, 0.4) : 0;
    gafas(0);
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: 0, pose: { ...k.poseSentado(), bi: [0.5 + 1.8 * sal, 0.4], bd: [0.5 + 1.8 * sal, 0.4], cab: [0.25 * Math.sin(t * 3), -0.1, 0] }, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [1.5 + 1.5 * u, 5.2, 6 - 1.5 * u], mira: [4.6, 4.6, -2.4], fov: 46 }, { t, mano: 0.25, golpes: [desde + 0.05] });
  };
}
