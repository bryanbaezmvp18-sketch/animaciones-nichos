#!/usr/bin/env node
// pausas.mjs: acorta los silencios largos del audio del creador (preferencias.md: «que el audio no tenga tantas
// pausas»), sin tocar ninguna palabra. Se usa después de toma.mjs y antes de motor/voz.mjs:
//   node herramientas/pausas.mjs <proyecto> [--max 0.42] [--deja 0.3]
// Busca los silencios en el propio sonido (tramos de 10 ms por debajo de la voz), no en los tiempos de las palabras
// (el transcriptor a veces alarga una palabra y se come el silencio de detrás). Cada silencio de más de --max segundos
// se deja en --deja: se quita su CENTRO, con un fundido de 10 ms. Guarda el audio de antes en voz/toma-original.wav (si
// ya existe, parte de él: se puede repetir con otros valores) y mueve los tiempos de las palabras.
import { existsSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { escribirWav, leerAudio } from "../motor/lib/comun.mjs";

const args = process.argv.slice(2), dir = resolve(args.find((a) => !a.startsWith("--")) || ".");
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? Number(args[i + 1]) : d; };
const MAX = opt("max", 0.42), DEJA = opt("deja", 0.3), SR = 48000, FUNDE = Math.round(0.01 * SR), V = SR / 100;
const wav = join(dir, "voz", "toma.wav"), orig = join(dir, "voz", "toma-original.wav"), fj = join(dir, "voz", "toma.json"), fjo = join(dir, "voz", "toma-original.json");
if (!existsSync(orig)) { copyFileSync(wav, orig); copyFileSync(fj, fjo); }
const a = leerAudio(orig, SR), toma = JSON.parse(readFileSync(fjo, "utf8")), ws = toma.palabras;

// el nivel de cada tramo de 10 ms y el de la voz
const niv = []; for (let i = 0; i + V <= a.length; i += V) { let s = 0; for (let j = i; j < i + V; j++) s += a[j] * a[j]; niv.push(Math.sqrt(s / V)); }
const ordenados = niv.filter((x) => x > 1e-4).sort((x, y) => x - y), voz = ordenados[Math.floor(ordenados.length * 0.7)] || 0.1;
const umbral = voz * 10 ** (-32 / 20);
// los silencios largos (sin contar el principio y el final)
const ini = ws[0].inicio * 100, fin = ws[ws.length - 1].fin * 100, cortes = [];
for (let k = 0; k < niv.length;) {
  if (niv[k] >= umbral) { k++; continue; }
  let e = k; while (e < niv.length && niv[e] < umbral) e++;
  const dura = (e - k) / 100;
  if (k > ini && e < fin && dura > MAX) {
    const quita = dura - DEJA, d = k / 100 + DEJA / 2;
    cortes.push([Math.floor(d * SR), Math.floor((d + quita) * SR)]);
  }
  k = e;
}
// el audio nuevo, con un fundido en cada corte
const partes = []; let desde = 0;
for (const [c0, c1] of cortes) { partes.push([desde, c0]); desde = c1; }
partes.push([desde, a.length]);
const total = partes.reduce((s, [x, y]) => s + (y - x), 0), out = new Float32Array(total);
let o = 0;
partes.forEach(([x, y], k) => {
  for (let i = x; i < y; i++, o++) {
    let v = a[i];
    if (k > 0 && i - x < FUNDE) v *= (i - x) / FUNDE;
    if (k < partes.length - 1 && y - i <= FUNDE) v *= (y - i) / FUNDE;
    out[o] = v;
  }
});
escribirWav(wav, out, SR);
// los tiempos: lo que cae dentro de un corte va a su principio; lo de después, se adelanta lo quitado
const mueve = (t) => { const m = t * SR; let q = 0; for (const [c0, c1] of cortes) { if (m >= c1) q += c1 - c0; else if (m > c0) q += m - c0; } return +((m - q) / SR).toFixed(3); };
const palabras = ws.map((w) => ({ ...w, inicio: mueve(w.inicio), fin: mueve(w.fin) }));
writeFileSync(fj, JSON.stringify({ ...toma, palabras }, null, 2));
console.log(`pausas: ${cortes.length} silencios acortados, ${((a.length - total) / SR).toFixed(2)} s menos (${(a.length / SR).toFixed(2)} → ${(total / SR).toFixed(2)} s)`);
