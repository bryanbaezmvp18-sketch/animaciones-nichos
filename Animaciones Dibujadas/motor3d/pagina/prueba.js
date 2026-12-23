// La escena de prueba de probar.mjs: un poco de todo (pueblo, gente, personaje, autos, sombras, brillo).
import * as k from "kit3d";
export default function () {
  const E = k.escena({ cielo: "tarde" });
  k.pueblo(E, { semilla: 1, gente: 8 });
  const p = k.personaje(E, k.ROPAS.protagonista);
  return (t) => {
    p.poner({ pos: [0, 0, 10], rumbo: 0, pose: k.poseSaluda(t * 8), cara: "feliz" });
    E.mira([6, 7, 26], [0, 3, 8]);
  };
}
