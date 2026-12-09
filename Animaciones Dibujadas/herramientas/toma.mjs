// Crea voz/toma.json a partir de la transcripción local de un audio que trae el creador.
// Las palabras son las del guion; cada una toma el segundo de la palabra oída que le corresponde.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [proyecto, fwhisper] = process.argv.slice(2);
const raiz = process.cwd();
const { clave } = await import(pathToFileURL(join(raiz, "motor/lib/voz-actual.js")).href);
const guion = JSON.parse(readFileSync(join(proyecto, "guion.json"), "utf8"));
const V = { id: "htFfPSZGJwjBv1CL0aMD", modelo: "eleven_v4", estabilidad: 0.35, similitud: 0.7, estilo: 0, velocidad: 1, ...(guion.voz || {}) };
const dichos = guion.frases.map((f) => String(f.dicho || f.texto).trim());
const firma = createHash("sha1").update(JSON.stringify([V, dichos])).digest("hex").slice(0, 12);
const palabrasDe = (s) => s.split(/\s+/).filter((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length);

const E = dichos.flatMap(palabrasDe);
const O = JSON.parse(readFileSync(fwhisper, "utf8")).filter((w) => w.texto.replace(/[^\p{L}\p{N}]/gu, "").length);
const e = E.map(clave), o = O.map((w) => clave(w.texto)), n = e.length, m = o.length;
const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = e[i] === o[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
const t = new Array(n).fill(null);
let iguales = 0;
for (let i = 0, j = 0; i < n && j < m;) {
  if (e[i] === o[j]) { t[i] = [O[j].inicio, O[j].fin]; iguales++; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
}
// las que no coinciden: repartidas entre sus vecinas
for (let i = 0; i < n; i++) if (!t[i]) {
  let a = i - 1; while (a >= 0 && !t[a]) a--;
  let b = i + 1; while (b < n && !t[b]) b++;
  const ini = a >= 0 ? t[a][1] : 0, fin = b < n ? t[b][0] : ini + 0.4, k = b - a - 1, d = (fin - ini) / k;
  for (let q = a + 1; q < b; q++) t[q] = [ini + d * (q - a - 1), ini + d * (q - a)];
}
const palabras = E.map((w, i) => ({ texto: w, inicio: +t[i][0].toFixed(3), fin: +t[i][1].toFixed(3) }));
writeFileSync(join(proyecto, "voz", "toma.json"), JSON.stringify({ firma, proveedor: "audio-del-creador", ajustes: V, palabras }, null, 2));
console.log(`toma.json: ${n} palabras del guion, ${iguales} coinciden con lo oído (${m}).`);
