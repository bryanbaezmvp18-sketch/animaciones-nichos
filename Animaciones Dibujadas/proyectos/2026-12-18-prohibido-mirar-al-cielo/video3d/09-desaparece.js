import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Vista aérea: las casas se deshacen en luz azul y se hunden una tras otra; la gente se queda congelada a medio paso;
// en «correr», el protagonista echa a correr por la calle que se vacía.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [200, 1600], post: { bloom: 0.8, umbral: 0.7, vineta: 0.45, tinte: ["#ff2a1a", 0.05] } });
  const B = m.barrio(E, { noche: true, gente: 30 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 14 && z < 38);
  const yo = k.personaje(E, m.ROPA.prota);
  const f = v.frase(14), De = f.t("desaparecer"), In = f.t("inmóviles"), Co = v.frase(15).t("correr");
  const azul = new k.THREE.MeshBasicMaterial({ color: "#5fe0ff", transparent: true, opacity: 0.5, blending: k.THREE.AdditiveBlending, depthWrite: false, wireframe: true });
  const casas = B.casas.map((c) => {
    const d = Math.hypot(c.position.x - 5, c.position.z - 26), t0 = De - 0.5 + d / 45;
    const caja = new k.THREE.Mesh(new k.THREE.BoxGeometry(11, 10, 9, 3, 3, 3), azul.clone()); caja.position.copy(c.position); caja.position.y = 5; caja.rotation.y = c.rotation.y; E.pon(caja);
    k.rafaga(E, { en: t0 + 0.2, centro: [c.position.x, 4, c.position.z], color: "#5fe0ff", n: 40, fuerza: 4, tam: 0.4 });
    return { c, caja, t0 };
  });
  B.gente.mover(desde - 0.5);
  E.sombraEn([5, 0, 26], 50);
  return (t) => {
    for (const q of casas) { const u = k.tramo(t, q.t0, q.t0 + 0.7); q.c.scale.y = Math.max(0.001, 1 - k.entra(u)); q.c.visible = u < 1; q.caja.visible = u > 0 && u < 1.0; q.caja.material.opacity = 0.6 * Math.sin(Math.PI * u); q.caja.scale.y = 1 - u; q.caja.position.y = 5 * (1 - u); }
    for (const c of B.cosas) { const d = Math.hypot(c.position.x - 5, c.position.z - 26); c.visible = t < De - 0.3 + d / 45 + 0.4; }
    const corre = Math.max(0, t - Co), z = 26 - corre * 9;
    yo.poner({ pos: [5.4, 0, z], rumbo: Math.PI, pose: corre > 0 ? k.poseCorre(t * 13) : { ...k.POSE_QUIETA, cab: [Math.sin(t * 2) * 0.6, 0.1, 0] }, cara: "miedo", parpadeo: k.parpadeo(t, 3) });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [26 + 18 * u, 34 + 26 * u, 50 + 14 * u], mira: [5, 2, 24 - 6 * u], fov: 54 }, { t, mano: 0.4 });
    void In;
  };
}
