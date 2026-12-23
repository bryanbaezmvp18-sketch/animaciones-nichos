import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { RAIZ } from "./comun.mjs";
const SONIDOS = join(RAIZ, "sonidos");
// El oído del motor: lee el guion y decide el tono de cada frase (tensa, cálida, tranquila o íntima), qué música le
// va al vídeo entero y qué sonido le va a cada cosa que se dice o se ve. Lo usan sonorizar.mjs y musica.mjs.

export const norm = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]/g, " ");

// raíces de palabra → tono (se buscan al principio de cada palabra)
const TONOS = {
  tension: ["miedo", "peligr", "huir", "huy", "mat", "muert", "muri", "herodes", "angust", "ansied", "dolor", "grit", "amenaz", "temi", "temor", "enemig", "guerra", "sangr", "deud", "enferm", "cancer", "persig", "escap", "tormenta", "oscur", "sombra", "traici", "mentir", "mient", "odio", "rabia", "furia", "advert", "cambio", "golpe", "accident", "perdi", "crisis", "despid", "veneno", "ataque", "secreto", "nadie", "jamas"],
  calido: ["paz", "amor", "esperanz", "alegr", "graci", "bendic", "luz", "naci", "feliz", "abraz", "famil", "jesus", "dios", "senor", "ilumin", "celebr", "regal", "sonri", "milagr", "fe", "salv", "estrella", "navidad", "corazon", "gozo", "victoria", "nuevo", "fuerza", "cuida", "protege", "promesa"],
  calma: ["noche", "dorm", "descans", "silenci", "calma", "tranquil", "sueno", "suave", "despacio", "respir", "almohad", "termino", "reposo", "quiet"],
  intimo: ["perdon", "lagrim", "llor", "soled", "solo", "sola", "extran", "abuel", "mama", "papa", "madre", "padre", "hijo", "hija", "llamad", "recuerd", "ausenc", "cansad", "herid", "triste", "duele", "espera"],
};

const empieza = (palabra, raices) => raices.some((r) => palabra.startsWith(r));

// cuántas palabras de cada tono tiene un texto
export function puntuar(texto) {
  const p = { tension: 0, calido: 0, calma: 0, intimo: 0 };
  for (const w of norm(texto).split(/\s+/).filter(Boolean)) for (const k in TONOS) if (empieza(w, TONOS[k])) p[k]++;
  return p;
}

// el tono que manda en un texto (o "neutro")
export function tonoDe(texto) {
  const p = puntuar(texto), [k, n] = Object.entries(p).sort((a, b) => b[1] - a[1])[0];
  return n ? k : "neutro";
}

// la música del vídeo entero: el ánimo y una semilla distinta para cada proyecto (así no suenan todas igual)
export function elegirMusica(guion, nombre = "") {
  const p = { tension: 0, calido: 0, calma: 0, intimo: 0 };
  for (const f of guion.frases || []) { const q = puntuar(f.texto); for (const k in p) p[k] += q[k]; }
  const total = Object.values(p).reduce((a, b) => a + b, 0) || 1;
  let animo = "esperanza", porque = "el guion es de fe y esperanza";
  if (p.tension / total > 0.34) { animo = "misterio"; porque = `tiene mucha tensión (${p.tension} palabras como miedo, peligro, huir)`; }
  else if (p.calma / total > 0.3) { animo = "calma"; porque = `es tranquilo (${p.calma} palabras de noche, descanso, silencio)`; }
  else if (p.intimo / total > 0.3) { animo = "intima"; porque = `es íntimo (${p.intimo} palabras de familia, recuerdos, lágrimas)`; }
  let h = 7; for (const c of nombre) h = (h * 31 + c.charCodeAt(0)) % 9973;
  return { animo, semilla: 1 + (h % 40), porque, puntos: p };
}

// ---------------------------------------------------------------- qué sonido le va a cada cosa
// re: raíces (al principio de una palabra). s: el sonido (de sonidos/). serie: [n, cada cuánto] para pasos y rachas.
// pri: cuánto importa (gana el más alto si dos chocan). que: lo que suena, para leerlo luego.
export const REGLAS = [
  { re: ["corazon", "late", "latid", "miedo", "susto", "temi", "temor", "amor"], s: "late", db: -15, pri: 5, que: "latido" },
  { re: ["golpe", "cambio", "choc", "trueno", "cierra", "cerro", "derrumb", "cae", "cayo", "rey"], s: "golpe-hondo", db: -16, pri: 4, que: "golpe" },
  { re: ["puerta", "madera", "mesa", "cofre", "caja", "cruz", "establo", "pesebre"], s: "madera", db: -17, pri: 4, que: "madera" },
  { re: ["corona", "moneda", "oro", "metal", "espada", "llave", "cadena", "riquez", "dinero", "joya"], s: "metal", db: -19, pri: 4, que: "metal" },
  { re: ["libro", "pagina", "pergamino", "carta", "papel", "mapa", "biblia", "escrit", "palabra", "lista", "foto"], s: "papel", db: -18, pri: 3, que: "papel" },
  { re: ["cristal", "vela", "vaso", "copa", "frasco", "mirra", "lagrim", "ventana", "espejo"], s: "cristal", db: -18, pri: 3, que: "cristal" },
  { re: ["camin", "paso", "viaj", "huir", "huy", "corr", "camello", "burro", "caravana", "march", "volvi", "llegar", "llego"], s: "tierra", db: -22, vel: 1.1, serie: [4, 0.4], pri: 3, que: "pasos" },
  { re: ["estrell", "brill", "luz", "destell", "aureol", "chisp", "ilumin", "resplandec", "milagr", "salvador", "jesus", "navidad", "dios"], s: "toque", db: -18, pri: 2, que: "brillo" },
  { re: ["cielo", "angel", "alas", "vuel", "sube", "subi", "eleva", "pluma", "oracion", "ora", "alab", "espiritu"], s: "sube", db: -18, vel: 0.8, pri: 2, que: "sube" },
  { re: ["viento", "aire", "sopl", "susurr", "oido", "pregunt", "noticia", "anunci", "lejos", "oriente"], s: "aire", db: -19, ancla: "empieza", pri: 2, que: "aire" },
  { re: ["fuego", "fogata", "llama", "antorch", "incienso", "humo"], s: "cruje", db: -25, vel: 1.4, serie: [3, 0.5], pri: 2, que: "fuego" },
  { re: ["rompe", "parti", "deshac", "grieta", "piedra", "roca", "muro"], s: "roca", db: -20, pri: 3, que: "se rompe" },
  { re: ["celebr", "fiesta", "alegr", "canta", "musica", "nota", "risa", "rie", "feliz"], s: "toque", db: -20, vel: 1.15, serie: [3, 0.22], pri: 2, que: "alegría" },
  { re: ["celular", "telefon", "mensaje", "llamad", "notific"], s: "aviso", db: -18, pri: 4, que: "aviso" },
  { re: ["reloj", "hora", "minuto", "tiempo", "tarde", "dias", "anos"], s: "tic", db: -22, serie: [3, 0.25], pri: 2, que: "tic tac" },
  { re: ["regalo", "sorpres", "inesper", "aparec", "descubr", "encontr"], s: "clic", db: -17, pri: 3, que: "aparece" },
  { re: ["sueno", "dorm", "noche", "descans"], s: "aire", db: -22, vel: 0.6, ancla: "empieza", pri: 1, que: "noche" },
];

// --- Sonidos creados con ElevenLabs (node motor/sfx-ia.mjs). Cada uno se usa solo si ya está en sonidos/; si no, el
// motor sigue con los de siempre. pri un punto más alto que su pareja de siempre, para que ganen cuando existen.
export const BIBLIOTECA_IA = {
  "ia-alas": { seg: 1.5, texto: "soft angel wings flutter, gentle feathers, close, no music" },
  "ia-coro": { seg: 3, texto: "short heavenly angelic choir swell, ethereal ahh, warm reverb" },
  "ia-trueno": { seg: 3, texto: "distant rolling thunder rumble, cinematic, deep" },
  "ia-viento": { seg: 3, texto: "warm desert wind gust blowing over sand dunes" },
  "ia-camello": { seg: 2.5, texto: "camel hooves walking slowly on sand, soft grunts, caravan" },
  "ia-burro": { seg: 2.5, texto: "donkey hooves walking on dirt road, slow, gentle" },
  "ia-oveja": { seg: 1.5, texto: "single soft sheep bleat in a quiet field" },
  "ia-campana": { seg: 2.5, texto: "single soft church bell ring, warm, long decay" },
  "ia-espada": { seg: 1.2, texto: "sword unsheathed, metallic scrape, sharp" },
  "ia-soldados": { seg: 3, texto: "group of ancient soldiers marching, armor clinking, boots" },
  "ia-multitud": { seg: 3, texto: "ancient crowd murmuring in a town square, distant" },
  "ia-agua": { seg: 3, texto: "gentle flowing river water, calm stream" },
  "ia-fuego": { seg: 3, texto: "small campfire crackling at night, warm" },
  "ia-puerta": { seg: 1.5, texto: "old wooden door creaking open slowly" },
  "ia-pergamino": { seg: 1.5, texto: "old parchment scroll unrolling, paper rustle" },
  "ia-latido": { seg: 2, texto: "deep cinematic heartbeat, two slow beats, tense" },
  "ia-magia": { seg: 2, texto: "soft magical sparkle shimmer, divine light, gentle chime" },
  "ia-impacto": { seg: 2, texto: "cinematic deep boom impact with soft tail, dramatic" },
  "ia-lluvia": { seg: 3, texto: "light rain falling on roof, calm" },
  "ia-pajaros": { seg: 3, texto: "morning birds chirping softly in the countryside" },
  "ia-caballo": { seg: 2.5, texto: "horses galloping on dirt, approaching" },
  "ia-ola": { seg: 3, texto: "gentle ocean wave crashing on shore" },
};
REGLAS.push(
  { ia: 1, re: ["angel", "alas", "pluma", "gabriel"], s: "ia-alas", db: -17, pri: 3, que: "alas (IA)" },
  { ia: 1, re: ["cielo", "gloria", "alab", "coro", "celestial", "espiritu", "santo", "bendic"], s: "ia-coro", db: -21, pri: 3, que: "coro (IA)" },
  { ia: 1, re: ["trueno", "tormenta", "relamp", "furia", "ira", "juicio"], s: "ia-trueno", db: -17, pri: 5, que: "trueno (IA)" },
  { ia: 1, re: ["viento", "desierto", "sopl", "arena", "egipto"], s: "ia-viento", db: -21, ancla: "empieza", pri: 3, que: "viento (IA)" },
  { ia: 1, re: ["camello", "caravana", "sabios", "magos", "oriente"], s: "ia-camello", db: -20, pri: 4, que: "camellos (IA)" },
  { ia: 1, re: ["burro", "burrito", "asno", "viaj", "huir", "huy"], s: "ia-burro", db: -20, pri: 4, que: "burro (IA)" },
  { ia: 1, re: ["oveja", "cordero", "pastor", "rebano"], s: "ia-oveja", db: -19, pri: 4, que: "oveja (IA)" },
  { ia: 1, re: ["campana", "templo", "iglesia", "misa", "domingo"], s: "ia-campana", db: -20, pri: 4, que: "campana (IA)" },
  { ia: 1, re: ["espada", "matar", "mato", "muerte", "degoll", "arma"], s: "ia-espada", db: -18, pri: 5, que: "espada (IA)" },
  { ia: 1, re: ["soldado", "ejercito", "guardia", "tropa", "romano"], s: "ia-soldados", db: -20, pri: 5, que: "soldados (IA)" },
  { ia: 1, re: ["multitud", "pueblo", "gente", "ciudad", "jerusalen", "belen"], s: "ia-multitud", db: -24, pri: 3, que: "gente (IA)" },
  { ia: 1, re: ["agua", "rio", "jordan", "bautiz", "lago", "pozo"], s: "ia-agua", db: -22, pri: 4, que: "agua (IA)" },
  { ia: 1, re: ["fuego", "fogata", "hoguera", "antorch"], s: "ia-fuego", db: -23, pri: 3, que: "fuego (IA)" },
  { ia: 1, re: ["puerta", "abrio", "tocaron"], s: "ia-puerta", db: -18, pri: 5, que: "puerta (IA)" },
  { ia: 1, re: ["pergamino", "profec", "escrit", "biblia", "libro"], s: "ia-pergamino", db: -18, pri: 4, que: "pergamino (IA)" },
  { ia: 1, re: ["peligro", "miedo", "temor", "amenaz", "corazon", "latid"], s: "ia-latido", db: -15, pri: 6, que: "latido (IA)" },
  { ia: 1, re: ["milagr", "estrell", "luz", "brill", "resplandec", "aureol", "divin"], s: "ia-magia", db: -19, pri: 3, que: "brillo (IA)" },
  { ia: 1, re: ["poder", "golpe", "transform", "derrumb"], s: "ia-impacto", db: -17, pri: 4, que: "impacto (IA)" },
  { ia: 1, re: ["envejec", "crecemos", "crecio", "recuerd"], s: "ia-magia", db: -20, pri: 4, que: "el tiempo pasa (IA)" },
  { ia: 1, re: ["lluvia", "llover", "llora", "lagrim"], s: "ia-lluvia", db: -23, pri: 4, que: "lluvia (IA)" },
  { ia: 1, re: ["manana", "amanec", "campo", "nazaret", "jardin", "paz"], s: "ia-pajaros", db: -24, pri: 3, que: "pájaros (IA)" },
  { ia: 1, re: ["caballo", "galop", "jinete", "carro"], s: "ia-caballo", db: -20, pri: 4, que: "caballos (IA)" },
  { ia: 1, re: ["olas", "oleaje", "barca", "pescador", "oceano"], s: "ia-ola", db: -23, pri: 4, que: "mar (IA)" },
);
const HAY_IA = new Set(existsSync(SONIDOS) ? readdirSync(SONIDOS).map((f) => f.replace(/\.(mp3|wav)$/, "")).filter((n) => n.startsWith("ia-")) : []);

export function reglaDe(palabra) {
  const w = norm(palabra).trim();
  if (w.length < 3) return null;
  let mejor = null;
  for (const r of REGLAS) if ((!r.ia || HAY_IA.has(r.s)) && empieza(w, r.re) && (!mejor || r.pri > mejor.pri)) mejor = r;
  return mejor;
}

// lo que suena en un texto descriptivo (el comentario de un plano): todas las reglas que encajan, sin repetir
export function reglasDeTexto(texto) {
  const vistas = new Map();
  for (const w of norm(texto).split(/\s+/)) { const r = reglaDe(w); if (r && !vistas.has(r)) vistas.set(r, w); }
  return [...vistas.entries()].map(([r, w]) => ({ ...r, palabra: w }));
}
