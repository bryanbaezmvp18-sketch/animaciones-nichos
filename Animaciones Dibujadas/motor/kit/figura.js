// La figura de frente (o de tres cuartos), con cara y expresiones: sonríe, llora, ora, habla, se sorprende... Es la
// compañera de `persona` (que va de perfil). Mismo estilo Cine Nocturno. Guía: guia/ritmo.md (sección 4b).
//
//   const s = k.figura(g, x, suelo, { tipo: "mujer", cara: "sonrie", pose: "orando", t, giro: 0.4 });
//   // (x, suelo) son los pies. tipo: hombre, mujer, nino, nina, abuelo, abuela.
//   // cara: un nombre de EXPRESIONES, una mezcla k.expresion("triste", "paz", u) o un objeto { sonrisa, triste, ... }.
//   // tipo también: jesus, maria, jose, angel, sacerdote, monja, rey, pastor-belen, adolescente, adolescente-chica, obrero, vendedora.
//   // tono: claro, medio, moreno, oscuro. Extras por figura: velo, manto, barba, aureola, alas, corona, casco, tunica, ruedas...
//   // pose: un nombre de POSES_FRENTE, una mezcla k.poseFrente("abajo", "orando", u) o { izq: [x, y], der: [x, y] }.
//   // giro: -1..1 (0 de frente; ±0,5 tres cuartos; positivo: se gira hacia la derecha de la pantalla).
//   // habla: 0..1, la boca se mueve sola con t. postura: "de pie", "sentada" o "arrodillada".
//   // s.cabeza, s.r, s.ojos, s.boca, s.manoIzq, s.manoDer, s.pecho, s.hombros: dónde queda todo.
import { mez, redondo as kRedondo } from "./base.js";
import { ROPA, parpadeo } from "./persona.js";

const TIPOS = {
  hombre: { pierna: 400, torso: 262, hombro: 96, cadera: 70, rx: 64, ry: 78, pelo: "corto", ropa: { ...ROPA, chaqueta: "#3a5a8c", chaqueta2: "#263d60", claro: "#5f84bb" } },
  mujer: { pierna: 385, torso: 240, hombro: 80, cadera: 80, rx: 60, ry: 74, pelo: "largo", ropa: { ...ROPA, chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690", pelo: "#2a1a12" } },
  nino: { pierna: 225, torso: 168, hombro: 58, cadera: 50, rx: 56, ry: 64, pelo: "nino", ropa: { ...ROPA, chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pantalon: "#3a4a6a", pantalon2: "#2a3650" } },
  nina: { pierna: 220, torso: 162, hombro: 55, cadera: 52, rx: 55, ry: 63, pelo: "coletas", vestido: true, ropa: { ...ROPA, chaqueta: "#d0507a", chaqueta2: "#8e3054", claro: "#f08aaa", pelo: "#3a2214" } },
  abuelo: { pierna: 380, torso: 250, hombro: 90, cadera: 74, rx: 62, ry: 76, pelo: "canas", bigote: true, lentes: true, ropa: { ...ROPA, chaqueta: "#7a6a52", chaqueta2: "#54483a", claro: "#a8967a", pantalon: "#3a3632", pantalon2: "#2a2724", pelo: "#d8d4ce", piel: "#b07a56" } },
  abuela: { pierna: 365, torso: 232, hombro: 78, cadera: 84, rx: 59, ry: 72, pelo: "moño", lentes: true, vestido: true, ropa: { ...ROPA, chaqueta: "#8a5a8c", chaqueta2: "#5e3c60", claro: "#b384b5", pelo: "#dcd6d0", piel: "#c08a66" } },
  joven: { pierna: 340, torso: 215, hombro: 76, cadera: 60, rx: 58, ry: 70, pelo: "nino", ropa: { ...ROPA, chaqueta: "#4a7ac8", chaqueta2: "#30508a", claro: "#7aa0e0", pantalon: "#2a3240" } },
  "joven-chica": { pierna: 330, torso: 205, hombro: 70, cadera: 66, rx: 56, ry: 68, pelo: "largo", ropa: { ...ROPA, chaqueta: "#b05aa0", chaqueta2: "#7a3a70", claro: "#d88ac8", pelo: "#3a2214" } },
  medico: { pierna: 400, torso: 262, hombro: 96, cadera: 70, rx: 64, ry: 78, pelo: "corto", lentes: true, bata: true, estetoscopio: true, corbata: "#3a5a8c", ropa: { ...ROPA, chaqueta: "#eef0f0", chaqueta2: "#c4ccd2", claro: "#ffffff", camisa: "#8ab0d8", pantalon: "#3a4050" } },
  enfermera: { pierna: 385, torso: 240, hombro: 80, cadera: 80, rx: 60, ry: 74, pelo: "moño", estetoscopio: true, ropa: { ...ROPA, chaqueta: "#4fa898", chaqueta2: "#2f7a6c", claro: "#7ac8b8", pantalon: "#3a8a7c", pantalon2: "#2a6a5e", pelo: "#2a1a12" } },
  pastor: { pierna: 400, torso: 262, hombro: 98, cadera: 72, rx: 64, ry: 78, pelo: "corto", corbata: "#7a2a2a", ropa: { ...ROPA, chaqueta: "#2e3240", chaqueta2: "#1c1f28", claro: "#4a5064", camisa: "#f2f2ee", pantalon: "#1c1f28", pantalon2: "#14161c", pelo: "#3a3430" } },
  // ---- de fe y de Navidad (túnica larga, manto, velo, barba, aureola, alas, corona)
  jesus: { pierna: 405, torso: 265, hombro: 96, cadera: 74, rx: 63, ry: 80, pelo: "melena", barba: true, tunica: true, manto: "#b8323a", aureola: true, ropa: { ...ROPA, chaqueta: "#f2ede2", chaqueta2: "#cfc6b4", claro: "#ffffff", pantalon: "#e6dfd0", pantalon2: "#cfc6b4", pelo: "#4a2a18", piel: "#c08a62", piel2: "#86563a", zapato: "#8a5a34" } },
  maria: { pierna: 380, torso: 238, hombro: 78, cadera: 80, rx: 59, ry: 73, pelo: "largo", velo: "#4a78c0", tunica: true, ropa: { ...ROPA, chaqueta: "#e8a0a8", chaqueta2: "#b87078", claro: "#f6c8cc", pantalon: "#e8a0a8", pantalon2: "#b87078", pelo: "#2a1a12", zapato: "#8a5a34" } },
  jose: { pierna: 400, torso: 260, hombro: 96, cadera: 72, rx: 64, ry: 78, pelo: "melena", barba: true, tunica: true, manto: "#c8a46a", ropa: { ...ROPA, chaqueta: "#8a6a4a", chaqueta2: "#5e4630", claro: "#a8896a", pantalon: "#8a6a4a", pantalon2: "#5e4630", pelo: "#3a2416", zapato: "#6a4428" } },
  angel: { pierna: 390, torso: 245, hombro: 84, cadera: 74, rx: 60, ry: 74, pelo: "rizos", tunica: true, alas: true, aureola: true, ropa: { ...ROPA, chaqueta: "#fbf8f0", chaqueta2: "#dcd6c8", claro: "#ffffff", pantalon: "#f2eee2", pantalon2: "#dcd6c8", pelo: "#e8c070", piel: "#d6a07a", piel2: "#9a6a4a", zapato: "#f2eee2" } },
  sacerdote: { pierna: 400, torso: 262, hombro: 96, cadera: 72, rx: 64, ry: 78, pelo: "corto", tunica: true, alzacuello: true, estola: "#3a8a5a", ropa: { ...ROPA, chaqueta: "#24262e", chaqueta2: "#15161c", claro: "#3c4050", pantalon: "#24262e", pantalon2: "#15161c", pelo: "#3a3430", zapato: "#15161c" } },
  monja: { pierna: 380, torso: 238, hombro: 78, cadera: 80, rx: 59, ry: 73, pelo: "ninguno", velo: "#1e2028", toca: true, tunica: true, ropa: { ...ROPA, chaqueta: "#2a2c34", chaqueta2: "#17181e", claro: "#40434e", pantalon: "#2a2c34", pantalon2: "#17181e", zapato: "#17181e" } },
  rey: { pierna: 400, torso: 262, hombro: 98, cadera: 74, rx: 64, ry: 78, pelo: "melena", barba: true, tunica: true, manto: "#6a2a8a", corona: "#e8b84a", ropa: { ...ROPA, chaqueta: "#c8902a", chaqueta2: "#8a5e18", claro: "#efc060", pantalon: "#c8902a", pantalon2: "#8a5e18", pelo: "#2a1a12", zapato: "#6a4428" } },
  "pastor-belen": { pierna: 395, torso: 255, hombro: 94, cadera: 72, rx: 63, ry: 77, pelo: "melena", barba: true, tunica: true, manto: "#9a7a52", pañuelo: "#c8b48a", ropa: { ...ROPA, chaqueta: "#7a8a5a", chaqueta2: "#55603e", claro: "#9aaa78", pantalon: "#7a8a5a", pantalon2: "#55603e", pelo: "#3a2416", zapato: "#6a4428" } },
  adolescente: { pierna: 360, torso: 228, hombro: 82, cadera: 62, rx: 59, ry: 72, pelo: "copete", sudadera: true, ropa: { ...ROPA, chaqueta: "#3a3e4a", chaqueta2: "#252830", claro: "#5a6070", pantalon: "#3a5a8a", pantalon2: "#283f62" } },
  "adolescente-chica": { pierna: 350, torso: 218, hombro: 72, cadera: 68, rx: 57, ry: 70, pelo: "cola", sudadera: true, ropa: { ...ROPA, chaqueta: "#e88a6a", chaqueta2: "#b0603e", claro: "#f6b090", pantalon: "#3a5a8a", pantalon2: "#283f62", pelo: "#3a2214" } },
  obrero: { pierna: 400, torso: 262, hombro: 100, cadera: 72, rx: 64, ry: 78, pelo: "corto", casco: "#f2c030", chaleco: "#f08a2a", bigote: true, ropa: { ...ROPA, chaqueta: "#5a7a9a", chaqueta2: "#3c566e", claro: "#7a9aba", pantalon: "#3a4a5e", pantalon2: "#2a3646", zapato: "#5a3a22" } },
  vendedora: { pierna: 380, torso: 245, hombro: 80, cadera: 86, rx: 61, ry: 74, pelo: "trenza", vestido: true, delantal: "#f2ece0", ropa: { ...ROPA, chaqueta: "#c8503a", chaqueta2: "#8a3424", claro: "#ec7a62", pelo: "#1c1512", piel: "#a87048", piel2: "#6a4028" } },
  // ---- más gente para las historias
  doctora: { pierna: 385, torso: 240, hombro: 80, cadera: 80, rx: 60, ry: 74, pelo: "cola", bata: true, estetoscopio: true, ropa: { ...ROPA, chaqueta: "#eef0f0", chaqueta2: "#c4ccd2", claro: "#ffffff", camisa: "#e88aa0", pantalon: "#3a4050", pelo: "#3a2214" } },
  embarazada: { pierna: 385, torso: 240, hombro: 80, cadera: 84, rx: 60, ry: 74, pelo: "largo", vestido: true, panza: 1, ropa: { ...ROPA, chaqueta: "#e8b04a", chaqueta2: "#b07e2a", claro: "#f6d080", pelo: "#2a1a12" } },
  indigente: { pierna: 395, torso: 255, hombro: 94, cadera: 72, rx: 63, ry: 77, pelo: "melena", barba: true, parches: true, ropa: { ...ROPA, chaqueta: "#6a6052", chaqueta2: "#4a4238", claro: "#8a7e6c", pantalon: "#4a4a50", pantalon2: "#36363c", pelo: "#5a4a3a", zapato: "#4a3a2a" } },
  campesino: { pierna: 400, torso: 260, hombro: 96, cadera: 72, rx: 64, ry: 78, pelo: "corto", bigote: true, sombrero: "#d8b66a", ropa: { ...ROPA, chaqueta: "#e8e2d0", chaqueta2: "#c2b89e", claro: "#ffffff", pantalon: "#5a6a8a", pantalon2: "#44526c", zapato: "#6a4428", piel: "#9a6440", piel2: "#5e3a22", piel3: "#c08a62" } },
  campesina: { pierna: 380, torso: 242, hombro: 80, cadera: 84, rx: 60, ry: 74, pelo: "trenza", vestido: true, rebozo: "#3a6a9a", ropa: { ...ROPA, chaqueta: "#c84a5a", chaqueta2: "#8a2e3a", claro: "#e87a88", pelo: "#1c1512", piel: "#9a6440", piel2: "#5e3a22", piel3: "#c08a62" } },
  migrante: { pierna: 390, torso: 250, hombro: 92, cadera: 70, rx: 62, ry: 76, pelo: "corto", gorra: "#3a5a3a", mochila: "#8a4a2a", ropa: { ...ROPA, chaqueta: "#7a8a9a", chaqueta2: "#56636e", claro: "#9aaaba", pantalon: "#3a4a5e", pantalon2: "#2a3646", zapato: "#5a3a22" } },
  estudiante: { pierna: 300, torso: 190, hombro: 66, cadera: 56, rx: 57, ry: 67, pelo: "nino", mochila: "#c8323a", corbata: "#2a3a6a", ropa: { ...ROPA, chaqueta: "#f4f4f0", chaqueta2: "#d0d0c8", claro: "#ffffff", camisa: "#f4f4f0", pantalon: "#2a3a6a", pantalon2: "#1e2a50" } },
  policia: { pierna: 400, torso: 262, hombro: 98, cadera: 72, rx: 64, ry: 78, pelo: "corto", gorra: "#1e2a4a", placa: true, ropa: { ...ROPA, chaqueta: "#2a3a5e", chaqueta2: "#1c2842", claro: "#44587e", pantalon: "#1e2a4a", pantalon2: "#151e36", zapato: "#15161c" } },
  bombero: { pierna: 400, torso: 262, hombro: 102, cadera: 74, rx: 64, ry: 78, pelo: "corto", casco: "#c8302a", chaleco: false, franjas: true, ropa: { ...ROPA, chaqueta: "#d8a43a", chaqueta2: "#9e7424", claro: "#f0c868", pantalon: "#d8a43a", pantalon2: "#9e7424", zapato: "#2a2420" } },
  cocinera: { pierna: 380, torso: 242, hombro: 80, cadera: 84, rx: 60, ry: 74, pelo: "moño", delantal: "#ffffff", gorro: true, ropa: { ...ROPA, chaqueta: "#e8e8e4", chaqueta2: "#c4c4bc", claro: "#ffffff", pantalon: "#3a3a40", pelo: "#3a2214" } },
  paciente: { pierna: 390, torso: 248, hombro: 86, cadera: 76, rx: 61, ry: 75, pelo: "corto", vestido: true, ropa: { ...ROPA, chaqueta: "#a8c8e0", chaqueta2: "#7a9ab4", claro: "#cce0f0", pantalon: "#a8c8e0", zapato: "#e9e1d8" } },
  novia: { pierna: 385, torso: 240, hombro: 80, cadera: 80, rx: 60, ry: 74, pelo: "largo", tunica: true, velo: "rgba(255,255,255,0.75)", ramo: true, ropa: { ...ROPA, chaqueta: "#fbf8f2", chaqueta2: "#e2dccf", claro: "#ffffff", pantalon: "#fbf8f2", pantalon2: "#e2dccf", pelo: "#2a1a12", zapato: "#fbf8f2" } },
  novio: { pierna: 400, torso: 262, hombro: 96, cadera: 70, rx: 64, ry: 78, pelo: "corto", corbata: "#1c1c22", flor: true, ropa: { ...ROPA, chaqueta: "#24262e", chaqueta2: "#15161c", claro: "#3c4050", camisa: "#ffffff", pantalon: "#24262e", pantalon2: "#15161c", zapato: "#15161c" } },
  "jesus-nino": { pierna: 230, torso: 170, hombro: 58, cadera: 50, rx: 56, ry: 64, pelo: "rizos", tunica: true, aureola: true, ropa: { ...ROPA, chaqueta: "#f2ede2", chaqueta2: "#cfc6b4", claro: "#ffffff", pantalon: "#e6dfd0", pantalon2: "#cfc6b4", pelo: "#4a2a18", piel: "#c08a62", piel2: "#86563a", zapato: "#8a5a34" } },
  querubin: { pierna: 220, torso: 162, hombro: 55, cadera: 52, rx: 55, ry: 63, pelo: "rizos", tunica: true, alas: true, aureola: true, ropa: { ...ROPA, chaqueta: "#fbf8f0", chaqueta2: "#dcd6c8", claro: "#ffffff", pantalon: "#f2eee2", pantalon2: "#dcd6c8", pelo: "#e8c070", piel: "#d6a07a", piel2: "#9a6a4a", zapato: "#f2eee2" } },
  discipulo: { pierna: 398, torso: 258, hombro: 94, cadera: 72, rx: 63, ry: 77, pelo: "corto", barba: true, tunica: true, manto: "#5a7aa0", ropa: { ...ROPA, chaqueta: "#c8b48a", chaqueta2: "#9a8660", claro: "#e0d0aa", pantalon: "#c8b48a", pantalon2: "#9a8660", pelo: "#2a1a12", zapato: "#6a4428" } },
  "abuela-rebozo": { pierna: 360, torso: 230, hombro: 78, cadera: 86, rx: 59, ry: 72, pelo: "trenza", vestido: true, rebozo: "#6a3a5a", lentes: false, ropa: { ...ROPA, chaqueta: "#4a6a8a", chaqueta2: "#33506a", claro: "#6a8aaa", pelo: "#dcd6d0", piel: "#a87048", piel2: "#6a4028" } },
};
// Los tonos de piel: o.tono = "claro", "medio" (el de siempre), "moreno" u "oscuro".
export const TONOS = { claro: ["#e6b896", "#b07a5a", "#f2cdb0"], medio: ["#b9805a", "#7a4a30", "#e0a77c"], moreno: ["#9a6440", "#5e3a22", "#c08a62"], oscuro: ["#6e4428", "#40261a", "#946042"] };
export const TIPOS_FIGURA = Object.keys(TIPOS);

// Las caras. sonrisa -1..1 · triste 0..1 (cejas) · cierra 0..1 (los ojos) · abre 0..1 (la boca) · sorpresa 0..1 ·
// llora 0..1 (lágrimas) · baja 0..1 (mira abajo) · alza 0..1 (mira arriba) · rubor 0..1
const C0 = { sonrisa: 0, triste: 0, cierra: 0, abre: 0, sorpresa: 0, llora: 0, baja: 0, alza: 0, rubor: 0, enojo: 0 };
export const EXPRESIONES = {
  neutra: {},
  sonrie: { sonrisa: 0.65, rubor: 0.4 },
  feliz: { sonrisa: 1, abre: 0.45, cierra: 0.85, rubor: 0.7 },
  ríe: { sonrisa: 1, abre: 0.8, cierra: 0.9, rubor: 0.8 },
  triste: { sonrisa: -0.55, triste: 1, baja: 0.35 },
  llora: { sonrisa: -0.75, triste: 1, llora: 1, abre: 0.3, cierra: 0.35, baja: 0.2, rubor: 0.5 },
  preocupada: { sonrisa: -0.25, triste: 0.7 },
  ora: { cierra: 1, sonrisa: 0.1, triste: 0.25, baja: 0.45 },
  "ora arriba": { cierra: 1, sonrisa: 0.15, triste: 0.3, alza: 0.8 },
  paz: { cierra: 1, sonrisa: 0.5, rubor: 0.35 },
  sorpresa: { sorpresa: 1, abre: 0.6 },
  esperanza: { sonrisa: 0.4, alza: 0.6, triste: 0.15 },
  cansada: { cierra: 0.55, sonrisa: -0.2, triste: 0.4, baja: 0.3 },
  enojada: { enojo: 1, sonrisa: -0.4 },
};
export function expresion(a, b = null, u = 0) {
  const A = { ...C0, ...(typeof a === "string" ? EXPRESIONES[a] : a) }, B = b ? { ...C0, ...(typeof b === "string" ? EXPRESIONES[b] : b) } : A;
  if ((typeof a === "string" && !EXPRESIONES[a]) || (typeof b === "string" && !EXPRESIONES[b])) throw new Error(`No hay expresión «${!EXPRESIONES[a] ? a : b}». Hay: ${Object.keys(EXPRESIONES).join(", ")}.`);
  const R = {}; for (const k of Object.keys(C0)) R[k] = mez(A[k], B[k], u); return R;
}

// Las poses de los brazos: dónde van las manos, desde el centro de los hombros, en unidades de un adulto (se escalan).
// izq / der: el brazo que queda a la izquierda / derecha de la pantalla.
export const POSES_FRENTE = {
  abajo: { izq: [-122, 272], der: [122, 272] },
  orando: { izq: [-6, 135], der: [6, 135], juntas: 1 },
  "orando alto": { izq: [-6, -20], der: [6, -20], juntas: 1 },
  "mano al pecho": { izq: [-122, 272], der: [34, 92] },
  "manos al pecho": { izq: [-30, 96], der: [34, 92] },
  "brazos abiertos": { izq: [-345, -95], der: [345, -95] },
  "manos al cielo": { izq: [-190, -250], der: [190, -250] },
  "cara en las manos": { izq: [-34, -118], der: [34, -118] },
  "seca lágrima": { izq: [-122, 272], der: [32, -112] },
  saluda: { izq: [-122, 272], der: [210, -200] },
  sostiene: { izq: [-62, 170], der: [62, 170] },
  "se abraza": { izq: [70, 70], der: [-70, 66] },
  "mano extendida": { izq: [-122, 272], der: [335, 30] },
  "en la cintura": { izq: [-130, 210], der: [130, 210] },
  come: { izq: [-60, 170], der: [22, -98] },
  carga: { izq: [-70, 135], der: [80, 150] },
  señala: { izq: [-122, 272], der: [330, -90] },
  "de la mano izq": { izq: [-215, 245], der: [122, 272] },
  "de la mano der": { izq: [-122, 272], der: [215, 245] },
  "con bastón": { izq: [-122, 272], der: [165, 250] },
  "lee biblia": { izq: [-55, 150], der: [55, 150] },
};
export function poseFrente(a, b = null, u = 0) {
  const A = typeof a === "string" ? POSES_FRENTE[a] : a, B = b ? (typeof b === "string" ? POSES_FRENTE[b] : b) : A;
  if (!A || !B) throw new Error(`No hay pose «${!A ? a : b}». Hay: ${Object.keys(POSES_FRENTE).join(", ")}.`);
  const m2 = (p, q) => [mez(p[0], q[0], u), mez(p[1], q[1], u)];
  return { izq: m2(A.izq, B.izq), der: m2(A.der, B.der), juntas: mez(A.juntas || 0, B.juntas || 0, u) };
}

function trazo(g, a, b, w, color, claro) {
  g.save(); g.lineCap = "round";
  g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  if (claro) { g.strokeStyle = claro; g.globalAlpha *= 0.45; g.lineWidth = w * 0.35; const o = -w * 0.2; g.beginPath(); g.moveTo(a[0] + o, a[1]); g.lineTo(b[0] + o, b[1]); g.stroke(); }
  g.restore();
}

// el codo (dos huesos): S hombro, M mano deseada; lado: -1 el codo sale a la izquierda, 1 a la derecha
function codo(S, M, a0, b0, lado) {
  let dx = M[0] - S[0], dy = M[1] - S[1], d = Math.hypot(dx, dy);
  const esc = Math.max(0.66, Math.min(1, Math.sqrt(d / (a0 + b0)) * 1.12)), a = a0 * esc, b = b0 * esc;
  const max = (a + b) * 0.995; if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  d = Math.max(d, Math.abs(a - b) + 1);
  const A = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const base = Math.atan2(dy, dx), s1 = base + A, s2 = base - A;
  const E1 = [S[0] + Math.cos(s1) * a, S[1] + Math.sin(s1) * a], E2 = [S[0] + Math.cos(s2) * a, S[1] + Math.sin(s2) * a];
  const arriba = M[1] < S[1] - 40;
  const E = arriba ? ((E1[0] - E2[0]) * lado > 0 ? E1 : E2) : (E1[1] + (E1[0] - S[0]) * lado * 0.3 > E2[1] + (E2[0] - S[0]) * lado * 0.3 ? E1 : E2);
  return { E, M: [S[0] + dx, S[1] + dy] };
}

// una mano abierta en M, con la dirección del antebrazo (ang) y el pulgar hacia `pulgar` (-1 / 1)
function mano(g, M, ang, r, pulgar, R) {
  g.save(); g.translate(M[0], M[1]); g.rotate(ang - Math.PI / 2);
  const gr = g.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, R.piel2); gr.addColorStop(0.55, R.piel); gr.addColorStop(1, R.piel);
  g.fillStyle = gr;
  g.beginPath(); g.ellipse(0, r * 0.25, r * 0.78, r * 0.9, 0, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 4; i++) { const fx = (-0.5 + i * 0.34) * r; g.beginPath(); g.ellipse(fx, r * (1.05 - Math.abs(i - 1.5) * 0.12), r * 0.19, r * 0.42, 0, 0, Math.PI * 2); g.fill(); }
  g.beginPath(); g.ellipse(pulgar * r * 0.78, r * 0.2, r * 0.2, r * 0.38, -pulgar * 0.7, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(90,50,30,0.35)"; g.lineWidth = r * 0.06;
  for (let i = 0; i < 3; i++) { const fx = (-0.33 + i * 0.34) * r; g.beginPath(); g.moveTo(fx, r * 0.7); g.lineTo(fx, r * 1.25); g.stroke(); }
  g.restore();
}

// las manos juntas para orar, en (x, y), los dedos hacia arriba
function manosOrando(g, x, y, r, R) {
  g.save(); g.translate(x, y);
  const gr = g.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, R.piel2); gr.addColorStop(0.5, R.piel); gr.addColorStop(1, "#d99a6e");
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(-r * 0.85, r * 0.9); g.quadraticCurveTo(-r * 1.0, -r * 0.9, -r * 0.05, -r * 2.0); g.quadraticCurveTo(r * 1.0, -r * 0.9, r * 0.85, r * 0.9); g.closePath(); g.fill();
  g.strokeStyle = "rgba(90,50,30,0.5)"; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(-r * 0.03, -r * 1.95); g.lineTo(0, r * 0.85); g.stroke();
  g.lineWidth = r * 0.045; g.strokeStyle = "rgba(90,50,30,0.3)";
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(s * r * (0.18 + i * 0.2), -r * (1.6 - i * 0.28)); g.quadraticCurveTo(s * r * (0.28 + i * 0.22), -r * (1.0 - i * 0.3), s * r * (0.3 + i * 0.2), -r * (0.5 - i * 0.25)); g.stroke(); }
  g.fillStyle = "#d99a6e"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * 0.62, r * 0.1, r * 0.2, r * 0.48, s * 0.25, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// el pelo de detrás (largo, coletas, moño)
function peloDetras(g, est, rx, ry, R, fx) {
  g.fillStyle = R.pelo;
  if (est === "largo") { g.beginPath(); g.moveTo(-rx * 1.12 - fx * 0.3, -ry * 0.2); g.quadraticCurveTo(-rx * 1.35, ry * 1.4, -rx * 1.05, ry * 1.95); g.lineTo(rx * 1.05, ry * 1.95); g.quadraticCurveTo(rx * 1.35, ry * 1.4, rx * 1.12 - fx * 0.3, -ry * 0.2); g.closePath(); g.fill(); }
  if (est === "coletas") for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 1.25 - fx * 0.2, ry * 0.35, rx * 0.32, ry * 0.62, s * 0.35, 0, Math.PI * 2); g.fill(); }
  if (est === "moño") { g.beginPath(); g.arc(-fx * 0.4, -ry * 1.05, rx * 0.42, 0, Math.PI * 2); g.fill(); }
  if (est === "melena") { g.beginPath(); g.moveTo(-rx * 1.1 - fx * 0.3, -ry * 0.3); g.quadraticCurveTo(-rx * 1.32, ry * 0.9, -rx * 1.0, ry * 1.3); g.lineTo(rx * 1.0, ry * 1.3); g.quadraticCurveTo(rx * 1.32, ry * 0.9, rx * 1.1 - fx * 0.3, -ry * 0.3); g.closePath(); g.fill(); }
  if (est === "rizos") for (let i = 0; i < 9; i++) { const a = Math.PI * (0.05 + i * 0.112); g.beginPath(); g.arc(Math.cos(a) * rx * 1.08 - fx * 0.3, -Math.sin(a) * ry * 0.95 + ry * 0.35, rx * 0.34, 0, Math.PI * 2); g.fill(); }
  if (est === "cola") { g.beginPath(); g.moveTo(rx * 0.3 - fx * 0.4, -ry * 0.7); g.quadraticCurveTo(rx * 1.5, -ry * 0.4, rx * 1.15, ry * 1.1); g.quadraticCurveTo(rx * 0.9, ry * 0.3, rx * 0.5, -ry * 0.4); g.closePath(); g.fill(); }
  if (est === "trenza") { for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rx * 0.95 - fx * 0.2 + (i % 2 ? 6 : -6), ry * (0.2 + i * 0.32), rx * 0.2, ry * 0.2, 0.4, 0, Math.PI * 2); g.fill(); } }
}

// el velo o el pañuelo por detrás de la cabeza: cae hasta los hombros (o la espalda)
function veloDetras(g, color, rx, ry, fx, t, largo = 1) {
  g.fillStyle = color; const ond = Math.sin(t * 1.3) * rx * 0.05;
  g.beginPath(); g.moveTo(-rx * 1.25 - fx * 0.3, -ry * 0.55); g.quadraticCurveTo(-rx * 1.6 + ond, ry * 1.4 * largo, -rx * 1.9 + ond, ry * 2.9 * largo);
  g.lineTo(rx * 1.9 + ond, ry * 2.9 * largo); g.quadraticCurveTo(rx * 1.6 + ond, ry * 1.4 * largo, rx * 1.25 - fx * 0.3, -ry * 0.55); g.closePath(); g.fill();
}
// el velo por delante: el borde que enmarca la cara
function veloDelante(g, color, rx, ry, fx, toca) {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(-fx * 0.25, -ry * 0.25, rx * 1.28, ry * 0.95, 0, Math.PI, Math.PI * 2); g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * rx * 1.28 - fx * 0.25, -ry * 0.25); g.quadraticCurveTo(s * rx * 1.32, ry * 0.6, s * rx * 1.18, ry * 1.25); g.lineTo(s * rx * 0.95, ry * 1.1); g.quadraticCurveTo(s * rx * 1.05, ry * 0.3, s * rx * 0.92 - fx * 0.2, -ry * 0.35); g.closePath(); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.ellipse(-rx * 0.4 - fx * 0.25, -ry * 0.75, rx * 0.5, ry * 0.14, -0.3, 0, Math.PI * 2); g.fill();
  if (toca) { g.fillStyle = "#f4f2ec"; g.beginPath(); g.ellipse(-fx * 0.25, -ry * 0.42, rx * 0.98, ry * 0.2, 0, Math.PI, Math.PI * 2); g.fill(); g.fillRect(-rx * 0.98 - fx * 0.25, -ry * 0.44, rx * 1.96, ry * 0.08); }
}
// la barba y el bigote (color del pelo), dejando ver la boca
function barba(g, rx, ry, fx, fy, color) {
  g.fillStyle = color;
  g.beginPath(); g.moveTo(-rx * 0.98 + fx * 0.3, -ry * 0.05); g.quadraticCurveTo(-rx * 0.95 + fx * 0.3, ry * 0.75, fx * 0.6, ry * 1.12 + fy * 0.3); g.quadraticCurveTo(rx * 0.95 + fx * 0.3, ry * 0.75, rx * 0.98 + fx * 0.3, -ry * 0.05);
  g.quadraticCurveTo(rx * 0.7 + fx, ry * 0.32 + fy, fx * 1.05, ry * 0.32 + fy); g.quadraticCurveTo(-rx * 0.7 + fx, ry * 0.32 + fy, -rx * 0.98 + fx * 0.3, -ry * 0.05); g.fill();
  g.beginPath(); g.ellipse(fx * 1.05 - rx * 0.15, ry * 0.36 + fy, rx * 0.2, ry * 0.07, 0.2, 0, Math.PI * 2); g.ellipse(fx * 1.05 + rx * 0.15, ry * 0.36 + fy, rx * 0.2, ry * 0.07, -0.2, 0, Math.PI * 2); g.fill();
}
// las alas del ángel, detrás del cuerpo; aleteo 0..1
function alas(g, yS, s, t, aleteo = 0.3) {
  const a = Math.sin(t * 2.2) * 0.08 * (0.3 + aleteo);
  for (const sd of [-1, 1]) {
    g.save(); g.translate(sd * 40 * s, yS + 60 * s); g.rotate(sd * (-0.15 + a)); g.scale(sd, 1);
    const gr = g.createLinearGradient(0, -260 * s, 300 * s, 200 * s); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#d8dcec");
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(140 * s, -320 * s, 330 * s, -300 * s); g.quadraticCurveTo(300 * s, -180 * s, 340 * s, -120 * s);
    for (let i = 0; i < 5; i++) g.quadraticCurveTo((300 - i * 50) * s, (-60 + i * 40) * s, (300 - i * 60) * s, (-40 + i * 55) * s);
    g.quadraticCurveTo(60 * s, 220 * s, 0, 120 * s); g.closePath(); g.fill();
    g.strokeStyle = "rgba(150,160,190,0.45)"; g.lineWidth = 4 * s; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(30 * s, (10 + i * 25) * s); g.quadraticCurveTo((150 + i * 10) * s, (-120 + i * 50) * s, (290 - i * 40) * s, (-150 + i * 70) * s); g.stroke(); }
    g.restore();
  }
}
// la aureola: un anillo de luz detrás de la cabeza
function aureola(g, C, ry, t, al = 1) {
  g.save(); g.globalCompositeOperation = "lighter";
  const r = ry * 1.45, gr = g.createRadialGradient(C[0], C[1] - ry * 0.2, r * 0.3, C[0], C[1] - ry * 0.2, r * 1.3);
  gr.addColorStop(0, `rgba(255,236,180,${0.45 * al})`); gr.addColorStop(1, "rgba(255,236,180,0)"); g.fillStyle = gr; g.beginPath(); g.arc(C[0], C[1] - ry * 0.2, r * 1.3, 0, Math.PI * 2); g.fill();
  g.strokeStyle = `rgba(255,220,130,${(0.7 + 0.15 * Math.sin(t * 2)) * al})`; g.lineWidth = ry * 0.09; g.beginPath(); g.arc(C[0], C[1] - ry * 0.2, r, 0, Math.PI * 2); g.stroke();
  g.restore();
}
// la corona de rey
function corona(g, rx, ry, fx, color) {
  g.save(); g.translate(-fx * 0.25, -ry * 0.82);
  g.fillStyle = color; g.beginPath(); g.moveTo(-rx * 0.75, 0); g.lineTo(-rx * 0.8, -ry * 0.55); g.lineTo(-rx * 0.4, -ry * 0.25); g.lineTo(0, -ry * 0.7); g.lineTo(rx * 0.4, -ry * 0.25); g.lineTo(rx * 0.8, -ry * 0.55); g.lineTo(rx * 0.75, 0); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(-rx * 0.75, -ry * 0.12, rx * 1.5, ry * 0.06);
  [["#c8323a", -rx * 0.45], ["#3a7ac8", 0], ["#3aa86a", rx * 0.45]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(x, -ry * 0.12, rx * 0.09, 0, Math.PI * 2); g.fill(); });
  g.restore();
}
// el casco de obra
function casco(g, rx, ry, fx, color) {
  g.save(); g.translate(-fx * 0.25, -ry * 0.45);
  g.fillStyle = color; g.beginPath(); g.ellipse(0, 0, rx * 1.12, ry * 0.75, 0, Math.PI, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(0, 0, rx * 1.35, ry * 0.13, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(-rx * 0.1, -ry * 0.72, rx * 0.2, ry * 0.7);
  g.restore();
}

// el pelo de delante
function peloDelante(g, est, rx, ry, R, fx, t) {
  g.fillStyle = R.pelo;
  const casquete = (alto = 1, ancho = 1.06) => { g.beginPath(); g.ellipse(-fx * 0.25, -ry * 0.42, rx * ancho, ry * 0.64 * alto, 0, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(-fx * 0.25, -ry * 0.42, rx * ancho * 0.98, ry * 0.1, 0, 0, Math.PI); g.fill(); };
  if (est === "corto") {
    casquete(1.02);
    g.beginPath(); g.moveTo(-rx * 1.0 - fx * 0.25, -ry * 0.3); g.quadraticCurveTo(-rx * 0.5, -ry * 0.62, rx * 0.2 - fx * 0.2, -ry * 0.5); g.quadraticCurveTo(rx * 0.7, -ry * 0.62, rx * 1.0 - fx * 0.25, -ry * 0.3); g.lineTo(rx * 0.9, -ry * 0.7); g.lineTo(-rx * 0.9, -ry * 0.7); g.closePath(); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 0.97 - fx * 0.3, -ry * 0.18, rx * 0.11, ry * 0.26, 0, 0, Math.PI * 2); g.fill(); }
  } else if (est === "largo") {
    casquete(1.05, 1.1);
    // el flequillo de lado y los mechones que enmarcan la cara
    g.beginPath(); g.moveTo(-rx * 1.08 - fx * 0.25, -ry * 0.1); g.quadraticCurveTo(-rx * 0.75, -ry * 0.5, -rx * 0.1 - fx * 0.2, -ry * 0.48); g.quadraticCurveTo(rx * 0.5, -ry * 0.5, rx * 0.95 - fx * 0.2, -ry * 0.25); g.lineTo(rx * 0.9, -ry * 0.8); g.lineTo(-rx * 0.9, -ry * 0.8); g.closePath(); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * rx * 1.1 - fx * 0.25, -ry * 0.4); g.quadraticCurveTo(s * rx * 1.2, ry * 0.6, s * rx * 1.08, ry * 1.25); g.lineTo(s * rx * 0.86 - fx * 0.1, ry * 1.15); g.quadraticCurveTo(s * rx * 0.97, ry * 0.4, s * rx * 0.9 - fx * 0.2, -ry * 0.3); g.closePath(); g.fill(); }
  } else if (est === "nino") {
    casquete(1.0, 1.08);
    for (let i = 0; i < 6; i++) { const a = Math.PI * (1.12 + i * 0.15), x = Math.cos(a) * rx * 0.95 - fx * 0.25, y = Math.sin(a) * ry * 0.82 - ry * 0.18; g.beginPath(); g.moveTo(x - rx * 0.14, y + ry * 0.1); g.lineTo(x + Math.cos(a) * rx * 0.22, y + Math.sin(a) * ry * 0.22 + Math.sin(t * 2 + i) * 2); g.lineTo(x + rx * 0.14, y + ry * 0.1); g.fill(); }
    g.beginPath(); g.moveTo(-rx * 0.95 - fx * 0.2, -ry * 0.35); g.quadraticCurveTo(-rx * 0.3, -ry * 0.48, rx * 0.5 - fx * 0.2, -ry * 0.55); g.lineTo(rx * 0.6, -ry * 0.8); g.lineTo(-rx * 0.8, -ry * 0.8); g.fill();
  } else if (est === "coletas") {
    casquete(1.02, 1.08);
    g.beginPath(); g.moveTo(-rx * 1.0 - fx * 0.25, -ry * 0.25); g.quadraticCurveTo(-fx * 0.2, -ry * 0.62, rx * 1.0 - fx * 0.25, -ry * 0.25); g.lineTo(rx * 0.8, -ry * 0.8); g.lineTo(-rx * 0.8, -ry * 0.8); g.fill();
    g.fillStyle = "#f2c878"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * rx * 1.1 - fx * 0.2, -ry * 0.25, rx * 0.12, 0, Math.PI * 2); g.fill(); }
  } else if (est === "moño") {
    casquete(1.0, 1.08);
    g.strokeStyle = "rgba(120,110,100,0.4)"; g.lineWidth = rx * 0.04; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * rx * 0.2 - fx * 0.25, -ry * 0.9); g.quadraticCurveTo(i * rx * 0.3, -ry * 0.55, i * rx * 0.48 - fx * 0.2, -ry * 0.25); g.stroke(); }
  } else if (est === "melena") {
    casquete(1.05, 1.1);
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(-fx * 0.25, -ry * 0.95); g.quadraticCurveTo(sd * rx * 0.7 - fx * 0.2, -ry * 0.75, sd * rx * 1.1 - fx * 0.2, -ry * 0.1); g.quadraticCurveTo(sd * rx * 1.2, ry * 0.5, sd * rx * 1.05, ry * 1.0); g.lineTo(sd * rx * 0.88, ry * 0.9); g.quadraticCurveTo(sd * rx * 0.98, ry * 0.2, sd * rx * 0.85 - fx * 0.2, -ry * 0.35); g.quadraticCurveTo(sd * rx * 0.4, -ry * 0.6, -fx * 0.25, -ry * 0.62); g.closePath(); g.fill(); }
  } else if (est === "rizos") {
    casquete(1.0, 1.08);
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.08 + i * 0.14); g.beginPath(); g.arc(Math.cos(a) * rx * 0.9 - fx * 0.25, Math.sin(a) * ry * 0.75 - ry * 0.25, rx * 0.24, 0, Math.PI * 2); g.fill(); }
  } else if (est === "copete") {
    casquete(1.0, 1.06);
    g.beginPath(); g.moveTo(-rx * 0.95 - fx * 0.25, -ry * 0.35); g.quadraticCurveTo(-rx * 0.4, -ry * 1.25, rx * 0.6 - fx * 0.2, -ry * 1.05); g.quadraticCurveTo(rx * 0.95, -ry * 0.75, rx * 0.95 - fx * 0.25, -ry * 0.3); g.lineTo(-rx * 0.6, -ry * 0.5); g.closePath(); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 0.97 - fx * 0.3, -ry * 0.18, rx * 0.1, ry * 0.22, 0, 0, Math.PI * 2); g.fill(); }
  } else if (est === "cola" || est === "trenza") {
    casquete(1.02, 1.08);
    g.beginPath(); g.moveTo(-rx * 1.02 - fx * 0.25, -ry * 0.2); g.quadraticCurveTo(-rx * 0.3, -ry * 0.75, rx * 1.02 - fx * 0.25, -ry * 0.3); g.lineTo(rx * 0.8, -ry * 0.85); g.lineTo(-rx * 0.8, -ry * 0.85); g.fill();
  } else if (est === "canas") {
    for (const s of [-1, 1]) { const vis = 1 - Math.max(0, s * fx / rx) * 3.2; if (vis > 0.1) { g.beginPath(); g.ellipse(s * rx * 0.97 - fx * 0.3, -ry * 0.2, rx * 0.13 * vis, ry * 0.3, s * 0.15, 0, Math.PI * 2); g.fill(); } }
    g.beginPath(); g.ellipse(-fx * 0.25, -ry * 0.78, rx * 0.5, ry * 0.12, 0, Math.PI, Math.PI * 2); g.fill();
  }
}

// la cara: ojos, cejas, nariz, boca, mejillas y lágrimas
function cara(g, rx, ry, E, fx, t, semilla, R, habla, extra) {
  const fy = (E.baja - E.alza) * ry * 0.14;
  const cierra = Math.max(E.cierra, parpadeo(t, semilla) * (1 - E.cierra));
  const oy = -ry * 0.02 + fy, ojoSep = rx * 0.38;
  const ojos = [];
  for (const s of [-1, 1]) {
    const lejos = Math.max(0, -s * Math.sign(fx || 0)) * Math.min(1, Math.abs(fx) / (rx * 0.3));
    const ox = s * ojoSep * (1 - 0.3 * lejos) + fx, w = rx * 0.11 * (1 - 0.35 * lejos), h = ry * 0.115 * (1 + 0.35 * E.sorpresa);
    ojos.push([ox, oy]);
    // la ceja
    const cy = oy - ry * (0.24 + 0.1 * E.sorpresa) + ry * 0.03 * E.baja, inn = s * -1;
    const yIn = cy - ry * 0.07 * E.triste + ry * 0.06 * E.enojo, yOut = cy + ry * 0.05 * E.triste - ry * 0.02 * E.enojo;
    g.strokeStyle = R.pelo === "#dcd6d0" || R.pelo === "#d8d4ce" ? "#9a928a" : R.pelo; g.lineCap = "round"; g.lineWidth = ry * 0.055;
    g.beginPath(); g.moveTo(ox + inn * w * 1.2, yIn); g.quadraticCurveTo(ox, Math.min(yIn, yOut) - ry * 0.03, ox - inn * w * 1.5, yOut); g.stroke();
    // el ojo
    g.fillStyle = "#1e130e"; g.strokeStyle = "#1e130e";
    if (cierra > 0.6) {
      g.lineWidth = ry * 0.035; g.beginPath();
      if (E.sonrisa > 0.3) { g.moveTo(ox - w * 1.2, oy + h * 0.25); g.quadraticCurveTo(ox, oy - h * 0.9, ox + w * 1.2, oy + h * 0.25); }
      else { g.moveTo(ox - w * 1.2, oy); g.quadraticCurveTo(ox, oy + h * 0.6, ox + w * 1.2, oy); }
      g.stroke();
    } else {
      const ah = h * (1 - cierra), mx = rx * 0.02 * Math.sign(fx || 0), my = -(E.alza - E.baja) * h * 0.25;
      g.beginPath(); g.ellipse(ox + mx, oy + my, w, ah, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.arc(ox + mx - w * 0.35, oy + my - ah * 0.4, w * 0.32, 0, Math.PI * 2); g.fill();
      if (E.llora > 0) { g.fillStyle = `rgba(200,225,255,${0.5 * E.llora})`; g.beginPath(); g.ellipse(ox + mx, oy + my + ah * 0.7, w * 0.9, ah * 0.3, 0, 0, Math.PI * 2); g.fill(); }
      // el párpado (cansada / triste)
      if (cierra > 0.05) { g.save(); g.fillStyle = R.piel2; g.globalAlpha *= 0.5 * cierra; g.beginPath(); g.ellipse(ox + mx, oy + my - ah * 0.1, w * 1.15, ah * 1.05, 0, Math.PI, Math.PI * 2); g.fill(); g.restore(); }
    }
  }
  // la nariz
  g.strokeStyle = "rgba(110,60,36,0.55)"; g.lineWidth = ry * 0.03; g.lineCap = "round";
  const nx = fx * 1.12, ny = ry * 0.22 + fy;
  g.beginPath(); g.moveTo(nx + rx * 0.02 * Math.sign(fx || 1), oy + ry * 0.08); g.quadraticCurveTo(nx + rx * 0.1 * (fx >= 0 ? 1 : -1), ny, nx, ny + ry * 0.04); g.stroke();
  g.fillStyle = "rgba(110,60,36,0.25)"; g.beginPath(); g.ellipse(nx - rx * 0.04, ny + ry * 0.04, rx * 0.08, ry * 0.03, 0, 0, Math.PI * 2); g.fill();
  // las mejillas
  if (E.rubor > 0) { g.fillStyle = `rgba(230,110,110,${0.28 * E.rubor})`; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * rx * 0.55 + fx * 0.9, ry * 0.25 + fy, rx * 0.17, ry * 0.08, 0, 0, Math.PI * 2); g.fill(); } }
  // el bigote
  if (extra.bigote) { g.fillStyle = R.pelo; g.beginPath(); g.ellipse(fx - rx * 0.13, ry * 0.36 + fy, rx * 0.17, ry * 0.06, 0.25, 0, Math.PI * 2); g.ellipse(fx + rx * 0.13, ry * 0.36 + fy, rx * 0.17, ry * 0.06, -0.25, 0, Math.PI * 2); g.fill(); }
  // la boca
  const bx = fx * 1.05, by = ry * 0.46 + fy, bw = rx * (0.24 + 0.08 * Math.max(0, E.sonrisa)) * (1 - 0.15 * E.sorpresa);
  const hablaU = habla > 0 ? habla * (0.35 + 0.65 * Math.abs(Math.sin(t * 13.1) * Math.sin(t * 7.7 + 1))) : 0;
  const abre = Math.min(1, E.abre + hablaU), curva = E.sonrisa * ry * 0.13;
  if (abre > 0.04) {
    const h = ry * 0.2 * abre;
    g.fillStyle = "#4a1a18"; g.beginPath();
    g.moveTo(bx - bw, by - curva * 0.5); g.quadraticCurveTo(bx, by + curva * 0.3 - h * 0.25, bx + bw, by - curva * 0.5);
    g.quadraticCurveTo(bx, by + curva + h * 1.3, bx - bw, by - curva * 0.5); g.fill();
    if (E.sonrisa > 0.5) { g.fillStyle = "#f4ece2"; g.beginPath(); g.moveTo(bx - bw * 0.8, by - curva * 0.42); g.quadraticCurveTo(bx, by + curva * 0.3 - h * 0.2, bx + bw * 0.8, by - curva * 0.42); g.quadraticCurveTo(bx, by + curva * 0.3 + h * 0.15, bx - bw * 0.8, by - curva * 0.42); g.fill(); }
    g.fillStyle = "#c0605a"; g.beginPath(); g.ellipse(bx, by + curva * 0.6 + h * 0.75, bw * 0.45, h * 0.22, 0, 0, Math.PI * 2); g.fill();
  } else {
    g.strokeStyle = "#5a2420"; g.lineWidth = ry * 0.035;
    g.beginPath(); g.moveTo(bx - bw, by - curva * 0.5); g.quadraticCurveTo(bx, by + curva, bx + bw, by - curva * 0.5); g.stroke();
  }
  // las lágrimas que caen por la mejilla
  if (E.llora > 0) {
    for (let i = 0; i < 2; i++) {
      const [ox, oy2] = ojos[i], ciclo = ((t * 0.7 + i * 0.47 + semilla * 0.13) % 1);
      const lx = ox + (i ? 1 : -1) * rx * 0.08, ly = oy2 + ry * 0.12 + ciclo * ry * 0.65;
      g.strokeStyle = `rgba(200,225,255,${0.35 * E.llora})`; g.lineWidth = rx * 0.05; g.beginPath(); g.moveTo(lx, oy2 + ry * 0.1); g.lineTo(lx, ly); g.stroke();
      g.fillStyle = `rgba(215,235,255,${0.8 * E.llora * (1 - ciclo * 0.6)})`; g.beginPath(); g.ellipse(lx, ly, rx * 0.06, ry * 0.07, 0, 0, Math.PI * 2); g.fill();
    }
  }
  // los lentes
  if (extra.lentes) { g.strokeStyle = "#3a2a20"; g.lineWidth = ry * 0.03; for (const [ox, oy2] of ojos) { g.beginPath(); g.ellipse(ox, oy2, rx * 0.23, ry * 0.17, 0, 0, Math.PI * 2); g.stroke(); } g.beginPath(); g.moveTo(ojos[0][0] + rx * 0.23, ojos[0][1]); g.quadraticCurveTo((ojos[0][0] + ojos[1][0]) / 2, ojos[0][1] - ry * 0.06, ojos[1][0] - rx * 0.23, ojos[1][1]); g.stroke(); }
  return { ojos, boca: [bx, by] };
}

// Dibuja la figura con los pies en (x, suelo).
export function figura(g, x, suelo, o = {}) {
  const { tipo = "mujer", cara: cara0 = "neutra", pose = "abajo", giro = 0, t = 0, semilla = 1, esc = 1, habla = 0, postura: postura0 = "de pie", inclina = 0, sombra = true, luz = 0 } = o;
  // postura también puede ser un número 0..1: de pie (0) → de rodillas (1), para animar que se arrodilla (k.arrodillarse)
  const pu = typeof postura0 === "number" ? Math.max(0, Math.min(1, postura0)) : null;
  const postura = pu === null ? postura0 : pu < 0.02 ? "de pie" : pu > 0.98 ? "arrodillada" : "bajando";
  const T = TIPOS[tipo]; if (!T) throw new Error(`No hay tipo «${tipo}». Hay: ${TIPOS_FIGURA.join(", ")}.`);
  const R = { ...T.ropa, ...(o.ropa || {}) };
  if (o.tono) { const tn = TONOS[o.tono]; if (!tn) throw new Error(`No hay tono «${o.tono}». Hay: ${Object.keys(TONOS).join(", ")}.`); [R.piel, R.piel2, R.piel3] = tn; }
  const X = (k) => o[k] ?? T[k]; // lo de cada tipo, que se puede cambiar por figura (velo: "#..." o false)
  const sombrero = X("sombrero"), gorra = X("gorra"), mochila = X("mochila"), panza = X("panza"), parches = X("parches"), placa = X("placa"), franjas = X("franjas"), gorro = X("gorro"), ramo = X("ramo"), florOjal = X("flor"), rebozo = X("rebozo");
  const tunica = X("tunica"), manto = X("manto"), velo = X("velo"), barbaC = X("barba"), alasOn = X("alas"), aureolaOn = X("aureola"), coronaC = X("corona"), cascoC = X("casco"), chaleco = X("chaleco"), sudadera = X("sudadera"), delantal = X("delantal"), estola = X("estola"), alzacuello = X("alzacuello"), panuelo = X("pañuelo"), toca = X("toca");
  const pelo = o.pelo ?? T.pelo, vestido = o.vestido ?? T.vestido, lentes = o.lentes ?? T.lentes, bigote = o.bigote ?? T.bigote ?? (o.barba ?? T.barba ? true : false);
  const bata = o.bata ?? T.bata, corbata = o.corbata ?? T.corbata, estetoscopio = o.estetoscopio ?? T.estetoscopio;
  const paso = o.paso ?? null, corre = o.corre ?? false; // paso: la fase al caminar de frente (radianes); corre: con más brío
  const E = typeof cara0 === "string" ? expresion(cara0) : { ...C0, ...cara0 };
  let PZ = typeof pose === "string" ? poseFrente(pose) : poseFrente(pose);
  if (paso !== null && (pose === "abajo" || o.braceo)) { const sw = Math.sin(paso); PZ = corre ? { izq: [-150 - 30 * sw, 150 + 70 * sw], der: [150 - 30 * sw, 150 - 70 * sw], juntas: 0 } : { izq: [-122 - 10 * sw, 272 - 40 * Math.max(0, sw)], der: [122 - 10 * sw, 272 - 40 * Math.max(0, -sw)], juntas: 0 }; }
  const s = T.torso / 262; // la escala del cuerpo (los niños, más pequeños)
  const ag = Math.abs(giro), sg = Math.sign(giro);
  const resp = Math.sin((t / 3.6) * Math.PI * 2 + semilla), vaiven = Math.sin((t / 5.3) * Math.PI * 2 + semilla * 2.1);
  const hw = T.hombro * (1 - 0.28 * ag), cw = T.cadera * (1 - 0.22 * ag);
  const rx = T.rx * (1 - 0.08 * ag), ry = T.ry, fx = giro * rx * 0.42;
  // alturas (desde los pies, hacia arriba es negativo)
  const piernaV = postura === "sentada" ? T.pierna * 0.62 : postura === "arrodillada" ? T.pierna * 0.42 : postura === "bajando" ? mez(T.pierna, T.pierna * 0.42, pu) : T.pierna;
  const yH = -piernaV, yS = yH - T.torso + resp * 3 * s, yC = yS - 26 * s - ry * 0.92;
  const S1 = [-hw, yS + 8 * s], S2 = [hw, yS + 8 * s];
  const rebote = paso !== null ? Math.abs(Math.sin(paso)) * (corre ? 26 : 10) * s : 0;
  g.save(); g.translate(x, suelo - rebote * esc); g.scale(esc, esc);
  if (sombra) { g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0, 6, (T.cadera + 70) * (postura === "de pie" ? 1 : 1.4), 16, 0, 0, Math.PI * 2); g.fill(); }
  // la cabeza se inclina un poco y se mueve con la respiración
  const inc = inclina + vaiven * 0.025;
  const C = [Math.sin(inc) * 40 + giro * 6, yC];
  if (aureolaOn) aureola(g, C, ry, t, typeof aureolaOn === "number" ? aureolaOn : 1);
  if (alasOn) alas(g, yS, s, t, typeof alasOn === "number" ? alasOn : 0.3);
  // el manto por detrás: cae de los hombros hasta casi el suelo, y ondea un poco
  if (manto) { const ond = Math.sin(t * 1.4 + semilla) * 8 * s, bajo = postura === "de pie" ? -30 : yH + 40 * s; g.fillStyle = manto; g.beginPath(); g.moveTo(-hw - 6 * s, yS + 10 * s); g.quadraticCurveTo(-hw - 50 * s + ond, (yS + bajo) / 2, -hw - 70 * s + ond, bajo); g.lineTo(hw + 70 * s + ond, bajo); g.quadraticCurveTo(hw + 50 * s + ond, (yS + bajo) / 2, hw + 6 * s, yS + 10 * s); g.closePath(); g.fill(); g.fillStyle = "rgba(0,0,0,0.18)"; g.fill(); }
  if (mochila) { g.fillStyle = mochila; kRedondo(g, -hw * 0.9, yS + 20 * s, hw * 1.8, T.torso * 0.75, 30 * s); g.fill(); g.fillStyle = "rgba(0,0,0,0.15)"; kRedondo(g, -hw * 0.9, yS + T.torso * 0.5, hw * 1.8, T.torso * 0.25, 20 * s); g.fill(); }
  if (rebozo) { g.fillStyle = rebozo; g.beginPath(); g.moveTo(-hw - 10 * s, yS); g.quadraticCurveTo(-hw - 40 * s, yS + T.torso * 0.6, -hw - 30 * s, yH + 20 * s); g.lineTo(hw + 30 * s, yH + 20 * s); g.quadraticCurveTo(hw + 40 * s, yS + T.torso * 0.6, hw + 10 * s, yS); g.closePath(); g.fill(); }
  g.save(); g.translate(C[0], C[1]); g.rotate(inc);
  if (velo) veloDetras(g, velo, rx, ry, fx, t, T.torso / 240);
  if (panuelo) veloDetras(g, panuelo, rx, ry, fx, t, 0.45);
  if (sudadera) { g.fillStyle = R.chaqueta2; g.beginPath(); g.ellipse(-fx * 0.3, ry * 0.9, rx * 1.15, ry * 0.55, 0, 0, Math.PI * 2); g.fill(); }
  peloDetras(g, pelo, rx, ry, R, fx); g.restore();
  // la silla (sentada; silla: false para no dibujarla)
  if (postura === "sentada" && o.silla !== false) {
    const sw = cw + 70 * s, ma = "#5a3a24", mc = "#7a5034";
    g.fillStyle = ma; g.fillRect(-sw, yH - T.torso * 0.75, 18 * s, T.torso * 0.75 + 30); g.fillRect(sw - 18 * s, yH - T.torso * 0.75, 18 * s, T.torso * 0.75 + 30);
    g.fillStyle = mc; g.fillRect(-sw, yH - T.torso * 0.72, sw * 2, 26 * s); g.fillRect(-sw, yH - T.torso * 0.45, sw * 2, 18 * s);
    g.fillStyle = ma; g.fillRect(-sw - 6, yH + 6, 20 * s, -yH - 6); g.fillRect(sw - 14 * s, yH + 6, 20 * s, -yH - 6);
    g.fillStyle = mc; g.fillRect(-sw - 10, yH - 4, sw * 2 + 20, 26 * s);
  }
  // la silla de ruedas (sentada, con o.ruedas)
  if (postura === "sentada" && o.ruedas) { for (const sd of [-1, 1]) { const wx = sd * (cw + 60 * s); g.strokeStyle = "#3a3e48"; g.lineWidth = 12 * s; g.beginPath(); g.arc(wx, yH + 30 * s, 150 * s, 0, Math.PI * 2); g.stroke(); g.lineWidth = 4 * s; g.strokeStyle = "#8a909c"; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + (o.rueda || 0); g.beginPath(); g.moveTo(wx, yH + 30 * s); g.lineTo(wx + Math.cos(a) * 145 * s, yH + 30 * s + Math.sin(a) * 145 * s); g.stroke(); } } g.fillStyle = "#4a4e5a"; g.fillRect(-cw - 60 * s, yH - 10 * s, (cw + 60 * s) * 2, 24 * s); }
  // las piernas
  const pw = 58 * s * (T.vestido ? 0.9 : 1);
  if (postura === "de pie") {
    for (const sd of [-1, 1]) { const px = sd * cw * 0.5, alza = paso !== null ? Math.max(0, Math.sin(paso + (sd > 0 ? 0 : Math.PI))) * (corre ? 90 : 45) * s : 0; trazo(g, [px, yH + 20], [px + sd * 6, -30 - alza + rebote], pw, sd === -sg ? R.pantalon2 : R.pantalon, "#55627a"); g.fillStyle = R.zapato; g.beginPath(); g.ellipse(px + sd * 10, -12 - alza + rebote, pw * 0.75, 20 * s, 0, 0, Math.PI * 2); g.fill(); }
  } else if (postura === "bajando") {
    // a medio arrodillarse: el muslo baja hacia la rodilla, que se acerca al suelo; la pantorrilla se esconde detrás
    for (const sd of [-1, 1]) { const px = sd * cw * mez(0.5, 0.55, pu), rod = [px + sd * mez(8, 10, pu), mez(yH * 0.45, -34 * s, pu)];
      g.save(); g.globalAlpha *= 1 - pu; trazo(g, rod, [px + sd * 6, -30], pw, R.pantalon2, "#55627a"); g.fillStyle = R.zapato; g.beginPath(); g.ellipse(px + sd * 10, -12, pw * 0.75, 20 * s, 0, 0, Math.PI * 2); g.fill(); g.restore();
      trazo(g, [px, yH + 20], rod, pw * mez(1, 1.1, pu), R.pantalon, "#55627a"); }
  } else if (postura === "sentada") {
    for (const sd of [-1, 1]) { const px = sd * cw * 0.55; trazo(g, [px, yH + 60 * s], [px + sd * 4, -30], pw * 0.95, R.pantalon2, "#55627a"); g.fillStyle = R.pantalon; g.beginPath(); g.ellipse(px, yH + 34 * s, pw * 0.62, 52 * s, 0, 0, Math.PI * 2); g.fill(); g.save(); g.fillStyle = "#55627a"; g.globalAlpha *= 0.4; g.beginPath(); g.ellipse(px - pw * 0.15, yH + 22 * s, pw * 0.3, 28 * s, 0, 0, Math.PI * 2); g.fill(); g.restore(); g.fillStyle = R.zapato; g.beginPath(); g.ellipse(px, -12, pw * 0.75, 20 * s, 0, 0, Math.PI * 2); g.fill(); }
  } else {
    for (const sd of [-1, 1]) { const px = sd * cw * 0.6; g.save(); g.fillStyle = R.zapato; g.globalAlpha *= 0.85; g.beginPath(); g.ellipse(px + sd * 34 * s, -26 * s, pw * 0.42, 18 * s, sd * 0.5, 0, Math.PI * 2); g.fill(); g.restore(); }
    for (const sd of [-1, 1]) { const px = sd * cw * 0.55; trazo(g, [px, yH + 20], [px + sd * 10, -34 * s], pw * 1.1, R.pantalon, "#55627a"); g.fillStyle = R.pantalon2; g.beginPath(); g.ellipse(px + sd * 10, -20 * s, pw * 0.72, 24 * s, 0, 0, Math.PI * 2); g.fill(); }
  }
  // la túnica larga: de la cadera a los tobillos (deja ver los pies)
  if (tunica) { const tg0 = g.createLinearGradient(-cw - 60 * s, 0, cw + 60 * s, 0); tg0.addColorStop(0, R.claro); tg0.addColorStop(0.35 - 0.2 * giro, R.chaqueta); tg0.addColorStop(1, R.chaqueta2); g.fillStyle = tg0; const bajo = postura === "de pie" ? -28 * s : postura === "sentada" ? -20 : -14 * s, ancho = postura === "de pie" ? 70 : 95; const ond = Math.sin(t * 1.6 + semilla) * 5 * s; g.beginPath(); g.moveTo(-cw - 8, yH - 10 * s); g.lineTo(cw + 8, yH - 10 * s); g.quadraticCurveTo(cw + ancho * 0.6 * s, (yH + bajo) / 2, cw + ancho * s + ond, bajo); g.quadraticCurveTo(0, bajo + 16 * s, -cw - ancho * s + ond, bajo); g.quadraticCurveTo(-cw - ancho * 0.6 * s, (yH + bajo) / 2, -cw - 8, yH - 10 * s); g.closePath(); g.fill(); g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 4 * s; for (const f of [-0.4, 0.1, 0.5]) { g.beginPath(); g.moveTo(f * cw, yH + 20 * s); g.lineTo(f * (cw + ancho * s) + ond, bajo - 6 * s); g.stroke(); } }
  // el torso: de los hombros a la cadera, con la luz por la izquierda
  const tg = g.createLinearGradient(-hw, 0, hw, 0); tg.addColorStop(0, R.claro); tg.addColorStop(0.35 - 0.2 * giro, R.chaqueta); tg.addColorStop(1, R.chaqueta2);
  g.fillStyle = tg; g.beginPath();
  g.moveTo(-hw, yS + 30 * s); g.quadraticCurveTo(-hw, yS, -hw + 30 * s, yS); g.lineTo(hw - 30 * s, yS); g.quadraticCurveTo(hw, yS, hw, yS + 30 * s);
  g.lineTo(cw + 6, yH + 30); g.quadraticCurveTo(0, yH + 46, -cw - 6, yH + 30); g.closePath(); g.fill();
  if (vestido) { g.fillStyle = tg; g.beginPath(); g.moveTo(-cw - 6, yH); g.lineTo(cw + 6, yH); g.lineTo(cw + 60 * s, yH + (postura === "de pie" ? T.pierna * 0.55 : 60 * s)); g.quadraticCurveTo(0, yH + (postura === "de pie" ? T.pierna * 0.6 : 75 * s), -cw - 60 * s, yH + (postura === "de pie" ? T.pierna * 0.55 : 60 * s)); g.closePath(); g.fill(); }
  // la camisa y la corbata (traje, médico) y la bata abierta
  if (R.camisa) { g.fillStyle = R.camisa; g.beginPath(); g.moveTo(-34 * s, yS); g.lineTo(34 * s, yS); g.lineTo(14 * s, yH + 30); g.lineTo(-14 * s, yH + 30); g.closePath(); g.fill(); }
  if (corbata) { g.fillStyle = corbata; g.beginPath(); g.moveTo(-9 * s + giro * 6, yS + 22 * s); g.lineTo(9 * s + giro * 6, yS + 22 * s); g.lineTo(14 * s + giro * 6, yS + 150 * s); g.lineTo(giro * 6, yS + 175 * s); g.lineTo(-14 * s + giro * 6, yS + 150 * s); g.closePath(); g.fill(); }
  if (bata) { const bl = yH + 140 * s; for (const sd of [-1, 1]) { g.fillStyle = sd < 0 ? "#f6f7f6" : "#d4dadd"; g.beginPath(); g.moveTo(sd * 30 * s, yS); g.lineTo(sd * (hw - 4), yS + 10 * s); g.lineTo(sd * (cw + 30 * s), bl); g.lineTo(sd * 22 * s, bl); g.closePath(); g.fill(); } g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(-cw - 20 * s, yH - 40 * s, 70 * s, 8 * s); }
  if (panza) { const pg = g.createRadialGradient(-20 * s, yH - 60 * s, 10 * s, 0, yH - 30 * s, 100 * s); pg.addColorStop(0, R.claro); pg.addColorStop(1, R.chaqueta); g.fillStyle = pg; g.beginPath(); g.ellipse(giro * 14 + 8 * s, yH - 30 * s, (cw + 4 * s) * (0.8 + 0.2 * panza), 82 * s * panza, 0, 0, Math.PI * 2); g.fill(); }
  if (parches) { g.fillStyle = "rgba(160,140,110,0.85)"; g.fillRect(-hw * 0.6, yS + 120 * s, 40 * s, 34 * s); g.fillRect(hw * 0.2, yH - 60 * s, 34 * s, 30 * s); g.strokeStyle = "rgba(60,50,40,0.6)"; g.lineWidth = 2 * s; g.setLineDash([5 * s, 4 * s]); g.strokeRect(-hw * 0.6, yS + 120 * s, 40 * s, 34 * s); g.strokeRect(hw * 0.2, yH - 60 * s, 34 * s, 30 * s); g.setLineDash([]); }
  if (placa) { g.fillStyle = "#e8b84a"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = (i % 2 ? 9 : 20) * s; g.lineTo(-hw * 0.45 + Math.cos(a) * r, yS + 80 * s + Math.sin(a) * r); } g.closePath(); g.fill(); }
  if (franjas) { g.fillStyle = "#e8eef2"; g.fillRect(-cw - 6, yH - 40 * s, (cw + 6) * 2, 16 * s); g.fillStyle = "#c8d0d4"; g.fillRect(-cw - 6, yH - 24 * s, (cw + 6) * 2, 6 * s); }
  if (rebozo) { g.fillStyle = rebozo; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 24 * s, yS - 6 * s); g.quadraticCurveTo(sd * (hw + 24 * s), yS, sd * (hw + 14 * s), yS + 70 * s); g.lineTo(sd * (cw + 10 * s), yH - 10 * s); g.lineTo(sd * 14 * s, yS + 110 * s); g.closePath(); g.fill(); } g.strokeStyle = "rgba(255,255,255,0.3)"; g.lineWidth = 3 * s; for (const sd of [-1, 1]) for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(sd * (24 + i * 14) * s, yS + i * 20 * s); g.lineTo(sd * (cw + i * 2 * s), yH - 10 * s - i * 14 * s); g.stroke(); } }
  if (mochila) { g.strokeStyle = mochila; g.lineWidth = 14 * s; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * (hw - 22 * s), yS + 4 * s); g.lineTo(sd * (hw - 30 * s), yS + T.torso * 0.6); g.stroke(); } }
  if (florOjal) { g.fillStyle = "#e84a6a"; g.beginPath(); g.arc(-hw * 0.5, yS + 50 * s, 12 * s, 0, Math.PI * 2); g.fill(); g.fillStyle = "#3a8a4a"; g.beginPath(); g.ellipse(-hw * 0.5 + 10 * s, yS + 62 * s, 8 * s, 4 * s, 0.6, 0, Math.PI * 2); g.fill(); }
  // chaleco de obra, sudadera, delantal, estola y el manto por delante
  if (chaleco) { for (const sd of [-1, 1]) { g.fillStyle = chaleco; g.beginPath(); g.moveTo(sd * 28 * s, yS); g.lineTo(sd * (hw - 8), yS + 6 * s); g.lineTo(sd * (cw + 4), yH + 20); g.lineTo(sd * 18 * s, yH + 20); g.closePath(); g.fill(); g.fillStyle = "#e8eef2"; g.fillRect(sd > 0 ? 22 * s : -(cw + 2), yS + 150 * s, cw - 20 * s, 14 * s); g.fillRect(sd > 0 ? 22 * s : -(cw + 2), yS + 190 * s, cw - 20 * s, 14 * s); } }
  if (sudadera) { g.fillStyle = "rgba(0,0,0,0.15)"; kRedondo(g, -cw * 0.75, yH - 90 * s, cw * 1.5, 70 * s, 14 * s); g.fill(); g.strokeStyle = "#e9e1d8"; g.lineWidth = 4 * s; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 16 * s, yS + 10 * s); g.lineTo(sd * 20 * s, yS + 90 * s); g.stroke(); } }
  if (delantal) { g.fillStyle = delantal; kRedondo(g, -cw * 0.85, yS + 90 * s, cw * 1.7, -yS - 90 * s + yH + 120 * s, 12 * s); g.fill(); g.fillStyle = "rgba(0,0,0,0.08)"; g.fillRect(-cw * 0.5, yH - 10 * s, cw, 40 * s); }
  if (estola) { g.fillStyle = estola; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 20 * s, yS); g.lineTo(sd * 52 * s, yS); g.lineTo(sd * 46 * s, yH + 140 * s); g.lineTo(sd * 18 * s, yH + 140 * s); g.closePath(); g.fill(); } g.fillStyle = "#e8b84a"; for (const sd of [-1, 1]) { g.fillRect(sd * 32 * s - 7 * s, yH + 60 * s, 14 * s, 40 * s); g.fillRect(sd * 32 * s - 18 * s, yH + 73 * s, 36 * s, 14 * s); } }
  if (manto) { g.fillStyle = manto; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * 30 * s, yS - 4 * s); g.quadraticCurveTo(sd * (hw + 30 * s), yS, sd * (hw + 20 * s), yS + 60 * s); g.lineTo(sd * (cw + 40 * s), yH + 60 * s); g.lineTo(sd * (cw - 10 * s), yH + 60 * s); g.quadraticCurveTo(sd * (hw - 30 * s), yS + 120 * s, sd * 30 * s, yS - 4 * s); g.closePath(); g.fill(); } g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.moveTo(-hw - 10 * s, yS + 40 * s); g.lineTo(-hw + 10 * s, yS + 40 * s); g.lineTo(-cw, yH + 50 * s); g.lineTo(-cw - 25 * s, yH + 50 * s); g.closePath(); g.fill(); }
  // el cuello de la ropa y el cuello
  g.fillStyle = R.piel2; g.fillRect(C[0] * 0.3 - 20 * s, yS - 30 * s, 40 * s, 44 * s);
  g.fillStyle = R.piel; g.beginPath(); g.moveTo(-26 * s + giro * 6, yS); g.lineTo(26 * s + giro * 6, yS); g.lineTo(giro * 8, yS + 44 * s); g.closePath(); g.fill();
  if (alzacuello) { g.fillStyle = R.chaqueta; g.beginPath(); g.moveTo(-30 * s + giro * 6, yS - 2 * s); g.lineTo(30 * s + giro * 6, yS - 2 * s); g.lineTo(giro * 8, yS + 50 * s); g.closePath(); g.fill(); g.fillStyle = "#f6f6f2"; g.fillRect(-10 * s + giro * 6, yS - 2 * s, 20 * s, 16 * s); }
  // la cabeza
  g.save(); g.translate(C[0], C[1]); g.rotate(inc);
  for (const sd of [-1, 1]) { const vis = 1 - Math.max(0, sd * giro) * 0.9; if (vis > 0.1) { g.fillStyle = R.piel2; g.beginPath(); g.ellipse(sd * rx * 0.98 - fx * 0.3, ry * 0.05, rx * 0.14 * vis, ry * 0.2, 0, 0, Math.PI * 2); g.fill(); } }
  const hg = g.createRadialGradient(-rx * 0.3 + fx * 0.5, -ry * 0.3, rx * 0.1, 0, 0, rx * 1.2); hg.addColorStop(0, R.piel3 || "#e0a77c"); hg.addColorStop(0.55, R.piel); hg.addColorStop(1, R.piel2);
  g.fillStyle = hg; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
  // la barbilla, que se va hacia donde gira
  g.beginPath(); g.ellipse(fx * 0.35, ry * 0.45, rx * 0.72, ry * 0.52, 0, 0, Math.PI * 2); g.fill();
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,214,150,${0.5 * luz})`; g.lineWidth = rx * 0.08; g.beginPath(); g.ellipse(0, 0, rx * 0.98, ry * 0.98, 0, Math.PI * 0.9, Math.PI * 1.6); g.stroke(); g.restore(); }
  if (barbaC) barba(g, rx, ry, fx, (E.baja - E.alza) * ry * 0.14, typeof barbaC === "string" ? barbaC : R.pelo);
  const F = cara(g, rx, ry, E, fx, t, semilla, R, habla, { lentes, bigote });
  peloDelante(g, pelo, rx, ry, R, fx, t);
  if (velo) veloDelante(g, velo, rx, ry, fx, toca);
  if (panuelo) { veloDelante(g, panuelo, rx, ry, fx, false); g.fillStyle = "rgba(90,60,40,0.8)"; g.fillRect(-rx * 1.05 - fx * 0.25, -ry * 0.62, rx * 2.1, ry * 0.1); }
  if (coronaC) corona(g, rx, ry, fx, coronaC);
  if (cascoC) casco(g, rx, ry, fx, cascoC);
  if (sombrero) { g.save(); g.translate(-fx * 0.25, -ry * 0.55); g.fillStyle = sombrero; g.beginPath(); g.ellipse(0, 0, rx * 1.9, ry * 0.2, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(0, -ry * 0.1, rx * 0.95, ry * 0.6, 0, Math.PI, Math.PI * 2); g.fill(); g.fillStyle = "rgba(120,70,30,0.6)"; g.fillRect(-rx * 0.95, -ry * 0.22, rx * 1.9, ry * 0.12); g.restore(); }
  if (gorra) { g.save(); g.translate(-fx * 0.25, -ry * 0.5); g.fillStyle = gorra; g.beginPath(); g.ellipse(0, 0, rx * 1.06, ry * 0.62, 0, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(fx * 0.8 + rx * 0.25, 0, rx * 0.95, ry * 0.12, 0, 0, Math.PI); g.fill(); if (placa) { g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(0, -ry * 0.3, rx * 0.14, 0, Math.PI * 2); g.fill(); } g.restore(); }
  if (gorro) { g.save(); g.translate(-fx * 0.25, -ry * 0.7); g.fillStyle = "#ffffff"; g.fillRect(-rx * 0.8, -ry * 0.3, rx * 1.6, ry * 0.35); for (const dx of [-0.5, 0, 0.5]) { g.beginPath(); g.arc(dx * rx, -ry * 0.45, rx * 0.45, 0, Math.PI * 2); g.fill(); } g.restore(); }
  g.restore();
  if (estetoscopio) { g.save(); g.strokeStyle = "#3a3e48"; g.lineWidth = 7 * s; g.lineCap = "round"; g.beginPath(); g.moveTo(-34 * s, yS + 6 * s); g.quadraticCurveTo(-46 * s, yS + 90 * s, -10 * s, yS + 120 * s); g.moveTo(34 * s, yS + 6 * s); g.quadraticCurveTo(46 * s, yS + 80 * s, 26 * s, yS + 140 * s); g.stroke(); g.fillStyle = "#c8ccd4"; g.beginPath(); g.arc(26 * s, yS + 150 * s, 12 * s, 0, Math.PI * 2); g.fill(); g.restore(); }
  // los brazos y las manos
  const ua = 150 * s, la = 135 * s, aw = 44 * s, hr = 27 * s;
  const cS = [0, yS];
  const P = (p) => [cS[0] + p[0] * s * (1 - 0.15 * ag) + giro * 10, cS[1] + p[1] * s];
  const manos = {};
  if (PZ.juntas > 0.7) {
    const M = P([(PZ.izq[0] + PZ.der[0]) / 2, (PZ.izq[1] + PZ.der[1]) / 2]);
    for (const [S0, sd] of [[S1, -1], [S2, 1]]) { const { E: El } = codo(S0, [M[0] + sd * hr * 0.6, M[1] + hr * 0.6], ua, la, sd); trazo(g, S0, El, aw, sd === -1 ? R.chaqueta : R.chaqueta2, R.claro); trazo(g, El, [M[0] + sd * hr * 0.55, M[1] + hr * 0.8], aw * 0.88, sd === -1 ? R.chaqueta : R.chaqueta2, R.claro); }
    manosOrando(g, M[0], M[1], hr * 1.15, R);
    manos.izq = manos.der = M;
  } else {
    for (const [S0, sd, key] of [[S1, -1, "izq"], [S2, 1, "der"]]) {
      const { E: El, M } = codo(S0, P(PZ[key]), ua, la, sd);
      const col = sd === sg ? R.chaqueta : sd === -1 ? R.chaqueta : R.chaqueta2;
      trazo(g, S0, El, aw, col, R.claro); trazo(g, El, M, aw * 0.88, col, R.claro);
      mano(g, M, Math.atan2(M[1] - El[1], M[0] - El[0]), hr, -sd, R);
      manos[key] = M;
    }
  }
  if (ramo) { const M = [(manos.izq[0] + manos.der[0]) / 2, (manos.izq[1] + manos.der[1]) / 2]; g.save(); g.translate(M[0], M[1] - 20 * s); g.fillStyle = "#3a8a4a"; g.beginPath(); g.moveTo(-14 * s, 0); g.lineTo(14 * s, 0); g.lineTo(4 * s, 60 * s); g.lineTo(-4 * s, 60 * s); g.closePath(); g.fill(); [["#f4f0f4", -22, -12], ["#f0a0b8", 0, -24], ["#f4f0f4", 22, -12], ["#f6c0d0", -12, -4], ["#f4f0f4", 12, -4]].forEach(([c, dx, dy]) => { g.fillStyle = c; g.beginPath(); g.arc(dx * s, dy * s, 16 * s, 0, Math.PI * 2); g.fill(); }); g.restore(); }
  if (o.baston) { const M = manos.der; g.save(); g.strokeStyle = "#5a3a22"; g.lineWidth = 12 * s; g.lineCap = "round"; g.beginPath(); g.moveTo(M[0] + 6 * s, M[1] - 10 * s); g.lineTo(M[0] + 20 * s, -6 + rebote); g.stroke(); g.beginPath(); g.arc(M[0] - 10 * s, M[1] - 12 * s, 16 * s, Math.PI, 0); g.stroke(); g.restore(); }
  if (o.biblia) { const M = [(manos.izq[0] + manos.der[0]) / 2, (manos.izq[1] + manos.der[1]) / 2]; g.save(); g.translate(M[0], M[1] - 30 * s); g.fillStyle = "#2a1a14"; kRedondo(g, -62 * s, -42 * s, 124 * s, 84 * s, 6 * s); g.fill(); g.fillStyle = "#f2e6c8"; g.fillRect(-56 * s, -36 * s, 112 * s, 8 * s); g.fillStyle = "#e8b84a"; g.fillRect(-4 * s, -24 * s, 8 * s, 44 * s); g.fillRect(-16 * s, -12 * s, 32 * s, 8 * s); g.restore(); }
  if (o.bebe) { const M = [(manos.izq[0] + manos.der[0]) / 2, (manos.izq[1] + manos.der[1]) / 2]; bebeLocal(g, t, M[0] - 6 * s, M[1] - 40 * s, s * 1.1, typeof o.bebe === "object" ? o.bebe : {}); }
  g.restore();
  const W = (p) => [x + p[0] * esc, suelo + p[1] * esc];
  return { cabeza: W(C), r: ry * esc, ojos: F.ojos.map((p) => W([C[0] + p[0], C[1] + p[1]])), boca: W([C[0] + F.boca[0], C[1] + F.boca[1]]), manoIzq: W(manos.izq), manoDer: W(manos.der), pecho: W([0, yS + 90 * s]), hombros: [W(S1), W(S2)], cadera: W([0, yH]), alto: -yC * esc + ry * esc };
}

// Dónde queda el centro de la cabeza sobre los pies (en píxeles, a esc 1), para encuadrar primeros planos:
//   const h = k.altoCabeza("mujer"); k.figura(g, x, yCara + h * esc, { tipo: "mujer", esc, ... });
export function altoCabeza(tipo = "mujer", postura = "de pie") {
  const T = TIPOS[tipo]; const pv = postura === "sentada" ? T.pierna * 0.62 : postura === "arrodillada" ? T.pierna * 0.42 : T.pierna;
  return pv + T.torso + 26 * (T.torso / 262) + T.ry * 0.92;
}


// ---------------------------------------------------------------- el bebé envuelto en su mantita (en brazos con o.bebe, o suelto)
function bebeLocal(g, t, x, y, s, { cara = "paz", manta = "#f2d0d8" } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.25);
  g.fillStyle = manta; g.beginPath(); g.ellipse(30, 10, 95, 52, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(40, -4, 70, 22, 0, 0, Math.PI * 2); g.fill();
  const gr = g.createRadialGradient(-50, -20, 4, -46, -10, 46); gr.addColorStop(0, "#e8b08a"); gr.addColorStop(1, "#b9805a"); g.fillStyle = gr; g.beginPath(); g.arc(-48, -6, 42, 0, Math.PI * 2); g.fill();
  g.fillStyle = manta; g.beginPath(); g.arc(-52, -18, 46, Math.PI * 0.95, Math.PI * 1.9); g.fill();
  g.strokeStyle = "#3a2218"; g.lineWidth = 3.5; g.lineCap = "round";
  const abierto = cara === "sonrie" || cara === "ríe";
  for (const ox of [-64, -36]) { g.beginPath(); if (abierto) g.arc(ox, -6, 5, Math.PI, 0); else g.arc(ox, -8, 6, 0.2, Math.PI - 0.2); g.stroke(); }
  g.beginPath(); g.arc(-50, 12, abierto ? 9 : 5, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = "rgba(230,110,110,0.3)"; g.beginPath(); g.arc(-74, 6, 8, 0, Math.PI * 2); g.arc(-26, 6, 8, 0, Math.PI * 2); g.fill();
  g.restore();
}
export function bebe(g, t, x, y, esc = 1, o = {}) { bebeLocal(g, t, x, y, esc, o); }

// ---------------------------------------------------------------- dos figuras de la mano (A a la izquierda, B a la derecha)
// o.paso: la fase si caminan de frente; o.A / o.B: opciones extra de cada una (cara, luz...).
export function deLaMano(g, t, A, B, x, suelo, esc = 1, o = {}) {
  const sep = (o.sep ?? 300) * esc;
  const a = figura(g, x - sep / 2, suelo, { ...A, pose: "de la mano der", giro: 0.25, t, esc: A.esc ?? esc, semilla: 3, paso: o.paso ?? null, ...(o.A || {}) });
  const b = figura(g, x + sep / 2, suelo, { ...B, pose: "de la mano izq", giro: -0.25, t, esc: B.esc ?? esc, semilla: 7, paso: o.paso != null ? o.paso + Math.PI : null, ...(o.B || {}) });
  const mx = (a.manoDer[0] + b.manoIzq[0]) / 2, my = (a.manoDer[1] + b.manoIzq[1]) / 2;
  g.fillStyle = "#b9805a"; g.beginPath(); g.ellipse(mx, my, 30 * esc, 24 * esc, 0, 0, Math.PI * 2); g.fill();
  return { a, b, manos: [mx, my] };
}

// ---------------------------------------------------------------- un abrazo de lado: cada uno con el brazo en la espalda del otro
export function abrazoLado(g, t, A, B, x, suelo, esc = 1, { caraA = "paz", caraB = "paz", juntos = 1, alB = 1, luz = 0 } = {}) {
  const sep = mez(330, 230, juntos) * esc;
  const pa = { izq: [-122, 272], der: [mez(122, 210, juntos), mez(272, 120, juntos)] }, pb = { izq: [mez(-122, -210, juntos), mez(272, 120, juntos)], der: [122, 272] };
  g.save(); g.globalAlpha *= alB; const b = figura(g, x + sep / 2, suelo, { ...B, cara: caraB, pose: pb, giro: -0.35, inclina: -0.12 * juntos, luz, t, esc, semilla: 7 }); g.restore();
  const a = figura(g, x - sep / 2, suelo, { ...A, cara: caraA, pose: pa, giro: 0.35, inclina: 0.12 * juntos, luz, t, esc, semilla: 3 });
  return { a, b };
}
