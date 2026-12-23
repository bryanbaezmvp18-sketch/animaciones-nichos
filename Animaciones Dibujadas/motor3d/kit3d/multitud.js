// Multitudes: mucha gente distinta en pocas líneas, siempre igual para la misma semilla.
import { personaje, ROPAS, ROPAS_GENTE, poseRespira, poseAnda, poseBrazosArriba, poseSaluda, poseHabla, poseSostiene, poseBaila, mezPose, POSE_QUIETA } from "./personaje.js";
import { azar, elige, parpadeo } from "./util.js";

const PIELES = ["#ffe0c2", "#f2c9a0", "#e8b88a", "#c8915e", "#a8744a", "#7a4f32"];
const CAMISAS = ["#d1453b", "#3f7fd6", "#4caf50", "#f2c94c", "#8e5bd6", "#e8853d", "#f4f4f4", "#2a2d33", "#f28db2", "#2fb5a8"];
const PELOS = ["#1a1a1a", "#3a2a1a", "#6b4226", "#a0522d", "#d9b25a", "#9a9a9a"];
const ESTILOS = ["corto", "largo", "cola", "coletas", "despeinado", "rapado", "chongo", "peinado", "calvo"];

// Una ropa al azar (variando piel, colores y pelo de las ropas listas).
export function ropaAlAzar(r) {
  const base = ROPAS[elige(r, ROPAS_GENTE)];
  return { ...base, piel: elige(r, PIELES), camisa: elige(r, CAMISAS), mangas: r() < 0.5 ? undefined : null, pantalon: elige(r, ["#23262d", "#3a5fa8", "#5a4a3a", "#5a5f6a", "#2e4a2e"]), pelo: { estilo: elige(r, ESTILOS), color: elige(r, PELOS) } };
}

// Gente en posiciones dadas o al azar dentro de una zona. o: { n, zona: [x0, z0, x1, z1] | puntos: [[x,z],...],
// mira: [x,z] (hacia dónde miran todos) | rumbo, semilla, ropas (lista), animo: "quieto" | "anima" | "habla" | "pasea" | "mezcla",
// separacion (distancia mínima), esc }
// Devuelve { gente: [{ p, pos, rumbo, fase, animo }], mover(t) }: llama mover(t) en cada fotograma.
export function multitud(E, o = {}) {
  const r = azar(o.semilla ?? 11), gente = [];
  const puntos = o.puntos ? o.puntos.slice() : [];
  if (!o.puntos) {
    const [x0, z0, x1, z1] = o.zona ?? [-10, -10, 10, 10], sep = o.separacion ?? 2.4;
    let intentos = 0;
    while (puntos.length < (o.n ?? 12) && intentos++ < 4000) {
      const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0);
      if (puntos.every(([a, b]) => Math.hypot(a - x, b - z) >= sep)) puntos.push([x, z]);
    }
  }
  const animos = ["quieto", "habla", "anima"];
  for (const [x, z] of puntos) {
    const ropa = o.ropas ? (typeof o.ropas[0] === "string" ? ROPAS[elige(r, o.ropas)] : elige(r, o.ropas)) : ropaAlAzar(r);
    const R = { ...ropa }; if (R.mangas === null) R.mangas = R.piel; else if (R.mangas === undefined) R.mangas = R.camisa;
    const p = personaje(E, R);
    const rumbo = o.mira ? Math.atan2(o.mira[0] - x, o.mira[1] - z) + (r() - 0.5) * 0.4 : (o.rumbo ?? r() * Math.PI * 2);
    const esc = (o.esc ?? 1) * (0.92 + r() * 0.14);
    const animo = o.animo === "mezcla" || !o.animo ? elige(r, animos) : o.animo;
    gente.push({ p, pos: [x, 0, z], rumbo, fase: r() * 10, animo, esc, cara: elige(r, o.caras ?? ["normal", "feliz", "sonrisa", "normal", "sorpresa"]) });
  }
  const mover = (t) => {
    for (const g of gente) {
      let pose = poseRespira(t + g.fase), pos = g.pos;
      if (g.animo === "anima") pose = poseBrazosArriba(0.85 + 0.15 * Math.sin(t * 3 + g.fase), t * 7 + g.fase);
      else if (g.animo === "habla") pose = poseHabla(t + g.fase, 0.8);
      else if (g.animo === "saluda") pose = poseSaluda(t * 8 + g.fase);
      else if (g.animo === "sostiene") pose = mezPose(poseRespira(t + g.fase), poseSostiene(1), 1);
      else if (g.animo === "baila") pose = poseBaila(t + g.fase);
      else if (g.animo === "pasea") { const d = ((t * 2.2 + g.fase * 3) % 16) - 8; pos = [g.pos[0] + Math.sin(g.rumbo) * d, 0, g.pos[2] + Math.cos(g.rumbo) * d]; pose = poseAnda(t * 8 + g.fase); }
      if (g.pose) pose = g.pose(t, g) || pose;
      g.p.poner({ pos, rumbo: g.rumbo, esc: g.esc, pose, cara: g.cara, parpadeo: parpadeo(t, g.fase * 7) });
    }
  };
  mover(0);
  return { gente, mover };
}
