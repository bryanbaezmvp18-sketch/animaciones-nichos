// «…eran nuestra única protección.» Desde fuera de la muralla, de noche: las criaturas chocan contra la barrera azul
// que sube de la muralla y salen despedidas entre chispas. Dentro, la ciudad tranquila.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(1).t("eran", 2);
export const entrada = "barrido";
const T0 = m.f(1).t("eran", 2), Tp = m.f(1).t("proteccion"), Tfin = m.f(2).inicio;
export const choques = [T0 + 0.35, Tp + 0.1];
const MUR = []; m.muralla360(MUR, 0); m.barrera(MUR, 1);
const C = m.CIUDAD_NOCHE;
// punto de la muralla que vemos: ángulo 0 → (0, z = 270)
const BICHOS = [[-40, 360], [30, 375], [0, 400], [-80, 395], [70, 410]];
export function dibuja(g, t) {
  const l = C.cajas.concat(MUR);
  const empuje = (i) => { const tc = choques[i % 2]; const u = t - tc; return u < 0 ? -12 * (1 + u) : -12 + 14 * Math.min(1, u * 2) * Math.exp(-u); };
  BICHOS.forEach(([x, z], i) => m.monstruo(l, { pie: [x, 0, z + empuje(i)], esc: 1.4, t: t + i, anda: t * 4 + i, rumbo: Math.PI }));
  const c = k.ruta([[T0, { pos: [60, 30, 520], mira: [0, 70, 270] }], [Tfin, { pos: [30, 55, 480], mira: [0, 90, 270] }]])(t);
  k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, horizonte: "#14284a" }, suelo: { y: 0, color: "#2a2e26" }, niebla: [200, 1200], t });
  BICHOS.forEach(([x, z], i) => m.ojosMonstruo([x, 0, z + empuje(i)], 1.4, Math.PI, t * 4 + i).forEach((o) => m.brilloEn(g, c, o, 8, "255,40,20", 1)));
  for (const tc of choques) { const p = k.punto3d(c, [0, 80, 275]); if (p) k.fogonazo(g, p.x + 140 * Math.sin(tc), p.y, t - tc, 900, "130,210,255"); }
  const p = k.punto3d(c, [0, 150, 270]); if (p) k.brillo(g, p.x, p.y, 1400, "100,190,255", 0.35);
  k.atmosfera(g, t, 0, 0, { n: 40, color: "140,210,255", al: 0.6, sube: 40, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
