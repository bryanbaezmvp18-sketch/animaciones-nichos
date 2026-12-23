import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Vista aérea altísima: la onda de luz dorada sale de la llave y cruza todas las ciudades; el cielo rojo se vuelve amanecer.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [600, 2600], lejos: 6000, post: { bloom: 0.9, umbral: 0.7, vineta: 0.4 } });
  const C = m.ciudad(E, { noche: true, gente: 0 });
  E.sombraEn([0, 0, 0], 120);
  const lejanas = [[-560, -420, 1.3], [600, -330, 1.1], [-680, 240, 1.2], [460, 520, 1.0], [40, -760, 1.4], [-180, 700, 0.9], [820, 160, 1.0]].map(([x, z, e], i) => ({ c: m.ciudadLejana(E, { pos: [x, 0, z], esc: e, semilla: i + 2 }), d: Math.hypot(x, z - 100) }));
  const O = v.frase(14).t("onda"), Lz = v.frase(14).t("luz");
  const ond = m.onda(E, { centro: [-4.6, 0, 104], t0: O - 0.15, vel: 420, alto: 40 });
  k.haz(E, { centro: [-4.6, 0, 104], radio: 2.5, alto: 900, color: "#ffe39a", opacidad: 0.45 });
  const luz = k.luz(E, { pos: [-4.6, 20, 104], color: "#ffd36a", fuerza: 3000, alcance: 300 });
  return (t) => {
    const R = ond.radio(t);
    E.cieloA("amanecer", k.suave(k.tramo(t, Lz, hasta + 0.2)));
    E.post.tinte = ["#ffd36a", 0.15 * k.pulso(t, O - 0.1, 1.2)];
    for (const L of lejanas) L.c.piedra.emissiveIntensity = 0.8 * k.pulso(t, (L.d - 60) / 420 + O - 0.15, 1.2);
    for (const s of C.muralla.tramos) { /* la muralla grande brilla cuando la cruza la onda */ }
    C.muralla.piedra.emissiveIntensity = C.muralla.oscura.emissiveIntensity = 0.5 * k.pulso(t, O - 0.15 + 0.02, 0.9);
    luz.intensity = 3000 * (1 - 0.6 * k.tramo(t, O, hasta));
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [0, 260 + 260 * u, 420 + 340 * u], mira: [0, 0, -40 - 60 * u], fov: 58 }, { t, golpes: [O], fuerza: 2, mano: 0.4 });
    void R;
  };
}
