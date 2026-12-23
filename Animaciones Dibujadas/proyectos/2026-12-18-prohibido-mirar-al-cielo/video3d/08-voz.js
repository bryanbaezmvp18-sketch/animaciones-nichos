import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Alarma: los ojos se vuelven rojos, todo se tiñe de rojo, un haz rojo cae sobre el protagonista con anillos de escaneo
// («Sujeto 247 detectado») y una onda azul de reinicio recorre la ciudad («Reiniciando simulación»).
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [200, 2000], lejos: 6000, post: { bloom: 0.8, umbral: 0.7, vineta: 0.5 } });
  const B = m.barrio(E, { noche: true, gente: 22 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 14 && z < 38);
  const R = m.cieloRoto(E, { centro: [0, -40], alto: 230 });
  const yo = k.personaje(E, m.ROPA.prota);
  const Su = v.frase(12).t("Sujeto"), De = v.frase(12).t("detectado"), Re = v.frase(13).t("Reiniciando"), Vo = v.frase(11).t("voz");
  const haz = k.haz(E, { centro: [5.4, 0, 26], radio: 2.2, alto: 230, color: "#ff3a2a", opacidad: 0 });
  const anillos = [0, 1, 2].map((i) => { const a = new k.THREE.Mesh(new k.THREE.TorusGeometry(2.6, 0.12, 8, 48), new k.THREE.MeshBasicMaterial({ color: "#ff4a3a", transparent: true, opacity: 0, blending: k.THREE.AdditiveBlending, depthWrite: false })); a.rotation.x = Math.PI / 2; a.position.set(5.4, 0, 26); E.pon(a); return a; });
  k.rafaga(E, { en: De, centro: [5.4, 3, 26], color: "#ff4a3a", n: 160, fuerza: 7 });
  const onda = new k.THREE.Mesh(new k.THREE.CylinderGeometry(1, 1, 1, 96, 1, true), new k.THREE.MeshBasicMaterial({ color: "#5fe0ff", transparent: true, opacity: 0.6, blending: k.THREE.AdditiveBlending, side: k.THREE.DoubleSide, depthWrite: false, fog: false }));
  E.pon(onda);
  const roja = k.luz(E, { pos: [5.4, 12, 28], color: "#ff2a1a", fuerza: 0, alcance: 60 });
  E.sombraEn([5, 0, 26], 40);
  return (t) => {
    if (t < Vo) B.gente.mover(t); // al oír la voz, todos se quedan quietos
    const rojo = k.suave(k.tramo(t, Vo - 0.2, Vo + 0.5));
    R.poner({ t, grietas: 1, abiertos: 1, mira: [0.15, 0.8], rojo });
    E.post.tinte = ["#ff2a1a", 0.1 * rojo];
    const h = k.entra(k.tramo(t, Su - 0.1, Su + 0.25));
    haz.material.opacity = 0.25 * h * (0.85 + 0.15 * Math.sin(t * 20));
    anillos.forEach((a, i) => { const ph = ((t - Su) * 1.2 + i / 3) % 1; a.position.y = 0.3 + ph * 5.5; a.material.opacity = h * Math.sin(Math.PI * ph) * (1 - k.tramo(t, Re, Re + 0.4)); });
    roja.intensity = 120 * Math.max(rojo * 0.3, h);
    const re = Math.max(0, t - Re + 0.05), Rr = re * 140; onda.visible = re > 0 && Rr < 900; onda.scale.set(Rr, 12, Rr); onda.position.set(5.4, 6, 26); onda.material.opacity = 0.6 * Math.max(0, 1 - Rr / 900);
    yo.poner({ pos: [5.4, 0, 26], rumbo: Math.PI, pose: { ...k.mezPose(k.poseManosCabeza(0.6), k.POSE_QUIETA, h), cab: [0, -0.9 + 0.5 * h, 0] }, cara: h > 0.3 ? "miedo" : "susto", mira: [0, 1] });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [5.4 + 14 - 8 * u, 26 - 10 * u, 40 - 6 * u], mira: [5.4, 2.5, 26], fov: 52 }, { t, golpes: [De, Re], fuerza: 0.4, mano: 0.4 });
  };
}
