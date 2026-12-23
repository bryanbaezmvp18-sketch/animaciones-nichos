import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde detrás de los guardias: disparan rayos rojos; el hermano se pone delante con los brazos abiertos y cae.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [120, 800], post: { bloom: 0.9, vineta: 0.5 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  const X = [-7, -3.5, 3.5, 7];
  const gs = X.map((x) => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); return g; });
  const f = v.frase(10), I = f.t("interpuso"), C = f.t("cayó");
  const golpe = I + 0.55;
  X.forEach((x, i) => m.rayo(E, { de: [x + 1.2, 5, 88], a: [0, 6.5, 98], t0: golpe - 0.28 + i * 0.12, dura: 0.3 }));
  k.rafaga(E, { en: golpe, centro: [0, 6.5, 98], color: "#ff4a2a", n: 220, fuerza: 9 });
  k.rafaga(E, { en: golpe + 0.3, centro: [0, 6, 98], color: "#ffb04a", n: 120, fuerza: 6 });
  const destello = k.luz(E, { pos: [0, 7, 94], color: "#ff4a2a", fuerza: 0, alcance: 30 });
  k.particulas(E, "polvo", { centro: [0, 1, 98], caja: [16, 2, 10], color: "#d0a080", n: 120, inicio: C });
  E.sombraEn([0, 0, 95], 20);
  return (t) => {
    gs.forEach((g, i) => g.poner({ pos: [X[i], 0, 87], rumbo: 0, pose: k.poseSenala(1), cara: "enojado" }));
    const va = k.entra(k.tramo(t, I - 0.15, golpe - 0.1));
    const cae = k.sale(k.tramo(t, C - 0.05, C + 0.6));
    h.poner({ pos: [9.5 - 9.5 * va, 0, 104 - 6 * va], rumbo: Math.PI, brazos: [0.25, 0.25], abre: [0.2 + 1.2 * va, 0.2 + 1.2 * va], cab: [0, t > golpe ? 0.3 : 0], ojos: t > golpe ? 0.6 : 1.3, boca: t > golpe ? 0.8 : 0.2, tumbado: cae, inclina: -0.3 * k.pulso(t, golpe, 0.5) });
    yo.poner({ pos: [-4, 0, 101], rumbo: Math.PI + 0.3, pose: t > golpe ? k.poseManosCabeza(1) : k.poseSostiene(0.3), cara: t > golpe ? "grita" : "susto" });
    destello.intensity = 400 * k.pulso(t, golpe - 0.05, 0.5);
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [0.6, 5.2 - 0.6 * u, 76 + 1.5 * u], mira: [-0.5, 6 - 2.5 * cae, 98], fov: 58 }, { t, golpes: [golpe, C + 0.5], fuerza: 0.5, mano: 0.6 });
  };
}
