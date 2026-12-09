#!/usr/bin/env node
// guion.mjs: convierte el texto del guion (tal cual lo pega el creador) en guion.json: lo parte en frases, marca el
// hook, elige la palabra clave de cada frase y deja la música y los subtítulos como siempre.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { argumentos, ayuda, carpetaProyecto, fallo } from "./lib/comun.mjs";
import { norm, puntuar, reglaDe, tonoDe } from "./lib/tono.mjs";

ayuda(`
node motor/guion.mjs <proyecto> <texto.txt> [--titulo "..."]

Lee el guion en texto (con o sin **negritas**) y escribe <proyecto>/guion.json:
  - una frase por oración (los párrafos muy largos se parten en su coma o «porque/pero/y mientras» más cercana al medio),
  - la primera frase es el hook,
  - la clave de cada frase: la palabra en negrita si la hay; si no, la que más suena o más pesa (miedo, estrella,
    corona...); si no, la más larga,
  - "subtitulos": "arriba" y la música a -15 dB.
Dice el tono de cada frase y la música que el motor le pondría.
`);

const { sueltos, op } = argumentos();
const dir = carpetaProyecto(sueltos[0]);
if (!sueltos[1] || !existsSync(sueltos[1])) fallo("Falta el texto del guion: node motor/guion.mjs <proyecto> <texto.txt>");
const crudo = readFileSync(sueltos[1], "utf8").replace(/\r/g, "");

const VACIAS = new Set("que de la el en y a los las un una por con para su sus se no lo le les del al mas pero como cuando donde porque este esta ese esa aquel aquella aquella todo toda muy ya hasta sin sobre entre tambien solo mientras".split(" "));

// las negritas se apuntan y se quitan; luego, oraciones: terminan en . ! ? (o en … si lo que sigue empieza en mayúscula)
const NEGRITAS = [...crudo.matchAll(/\*\*(.+?)\*\*/gs)].map((m) => m[1]);
const limpio = crudo.replace(/\*\*/g, "");
const oraciones = [];
for (const parrafo of limpio.split(/\n+/)) {
  let p = parrafo.trim();
  while (p) {
    const m = p.match(/^.*?(?:[.!?]+["»”)]*(?=\s|$)|…["»”)]*(?=\s+[¡¿"«A-ZÁÉÍÓÚÑ]|\s*$))/s);
    const o = m ? m[0] : p;
    if (o.trim()) oraciones.push(o.trim());
    p = p.slice(o.length).trim();
  }
}
// las muy largas (más de 26 palabras) se parten cerca del medio
const frases = [];
for (const o of oraciones) {
  const ws = o.replace(/\*\*/g, "").split(/\s+/);
  if (ws.length <= 26) { frases.push(o); continue; }
  const medio = o.length / 2, cortes = [...o.matchAll(/(,|…|;)\s+|\s+(?=(porque|pero|y mientras|sino)\s)/g)].map((m) => m.index + m[0].length);
  const c = cortes.sort((a, b) => Math.abs(a - medio) - Math.abs(b - medio))[0];
  if (!c) { frases.push(o); continue; }
  frases.push(o.slice(0, c).trim(), o.slice(c).trim());
}

const salida = frases.map((f, i) => {
  const negritas = NEGRITAS.filter((n) => norm(f).includes(norm(n).trim().slice(0, 25)) || norm(n).includes(norm(f).trim().slice(0, 25)));
  const texto = f.replace(/\*\*/g, "").trim();
  const palabras = texto.split(/\s+/).map((w) => w.replace(/^[¡¿"«(]+|[.,;:!?…"»)]+$/g, "")).filter(Boolean);
  const utiles = palabras.filter((w) => !VACIAS.has(norm(w).trim()) && norm(w).trim().length > 2);
  let clave = null;
  // 1) una palabra con peso dentro de la negrita; 2) la que más suena o pesa; 3) la más larga
  const peso = (w) => (reglaDe(w)?.pri || 0) * 2 + Object.values(puntuar(w)).reduce((a, b) => a + b, 0) * 3 + norm(w).trim().length * 0.1 + (/^[A-ZÁÉÍÓÚÑ]/.test(w) ? 0.6 : 0);
  const enNegrita = negritas.length ? utiles.filter((w) => negritas.some((n) => norm(n).includes(norm(w).trim()))) : [];
  const pool = enNegrita.length ? enNegrita : utiles;
  clave = [...pool].sort((a, b) => peso(b) - peso(a))[0] || palabras[palabras.length - 1];
  return { texto, clave, ...(i === 0 ? { hook: true } : {}) };
});

const ruta = join(dir, "guion.json");
const previo = existsSync(ruta) ? JSON.parse(readFileSync(ruta, "utf8")) : {};
const guion = { ...previo, titulo: op.titulo || previo.titulo || salida[0].texto.slice(0, 60), idioma: previo.idioma || "es", subtitulos: previo.subtitulos || "arriba", musica: previo.musica || { db: -15 }, frases: salida };
writeFileSync(ruta, JSON.stringify(guion, null, 2) + "\n");
salida.forEach((f, i) => console.log(`${String(i + 1).padStart(2)} [${tonoDe(f.texto).padEnd(7)}] clave «${f.clave}»  ${f.texto.slice(0, 80)}${f.texto.length > 80 ? "…" : ""}`));
console.log(`${salida.length} frases → ${ruta}`);
