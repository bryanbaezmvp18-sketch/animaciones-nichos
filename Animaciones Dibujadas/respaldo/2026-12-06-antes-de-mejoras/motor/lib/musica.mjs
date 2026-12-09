// La música de fondo: un archivo del proyecto (sonidos/musica.mp3 o .wav), por debajo de la voz y que se aparta
// cuando habla (ducking): más baja mientras suena la voz, un poco más alta en las pausas. Entra con un fundido corto y
// se va con uno largo al final. Si es más corta que el vídeo, se repite con un fundido cruzado.
// Ajustes en guion.json, "musica": { "db": -19, "pausa": 6, "desde": 0 }:
//   db     el nivel de la música frente a la voz típica mientras habla (más negativo, más baja)
//   pausa  cuántos dB sube en las pausas
//   desde  el segundo del archivo por el que empieza
import { existsSync } from "node:fs";
import { join } from "node:path";
import { leerAudio } from "./comun.mjs";

export function archivoMusica(dir) {
  for (const x of ["musica.wav", "musica.mp3", "musica.m4a"]) { const r = join(dir, "sonidos", x); if (existsSync(r)) return r; }
  return null;
}

const rms = (a, i0, n) => { let s = 0, c = 0; for (let i = Math.max(0, i0); i < Math.min(a.length, i0 + n); i++) { s += a[i] * a[i]; c++; } return Math.sqrt(s / Math.max(1, c)); };

export function pistaMusica(dir, voz, SR, ajustes = {}) {
  const ruta = archivoMusica(dir);
  if (!ruta) return null;
  const A = { db: -19, pausa: 6, desde: 0, ...ajustes };
  const src = leerAudio(ruta, SR), N = voz.length, out = new Float32Array(N);
  // repetir con fundido cruzado de 1 s si hace falta
  const ini = Math.floor(A.desde * SR), cruz = SR, largo = src.length - ini;
  for (let i = 0, p = ini; i < N; i++, p++) {
    if (p >= src.length) p = ini + cruz;
    let x = src[p];
    const resta = src.length - p;
    if (largo > 3 * cruz && resta < cruz) { const f = resta / cruz; x = x * f + src[ini + cruz - resta] * (1 - f); }
    out[i] = x;
  }
  // niveles: la voz típica (cuando habla) y la música típica
  const V = 2400;
  const nivVoz = [];
  for (let i = 0; i < N; i += V) nivVoz.push(rms(voz, i, V));
  const hablando = nivVoz.filter((x) => x > 1e-4).sort((a, b) => a - b);
  const vozTip = hablando.length ? hablando[Math.floor(hablando.length * 0.7)] : 0.1;
  const musTip = Math.max(1e-5, rms(out, 0, N));
  const base = (vozTip / musTip) * 10 ** (A.db / 20);
  // la envolvente de la voz: habla o no, suavizada (ataque rápido, suelta despacio)
  const umbral = vozTip * 10 ** (-22 / 20);
  let g = 0;
  const ataque = 1 - Math.exp(-V / (0.06 * SR)), suelta = 1 - Math.exp(-V / (0.45 * SR));
  const gan = new Float32Array(nivVoz.length);
  nivVoz.forEach((x, k) => { const obj = x > umbral ? 1 : 0; g += (obj - g) * (obj > g ? ataque : suelta); gan[k] = g; });
  const subePausa = 10 ** (A.pausa / 20), fin = N / SR;
  for (let i = 0; i < N; i++) {
    const k = i / V, k0 = Math.min(gan.length - 1, Math.floor(k)), k1 = Math.min(gan.length - 1, k0 + 1), f = k - k0;
    const habla = gan[k0] * (1 - f) + gan[k1] * f;
    const t = i / SR, fundido = Math.min(1, t / 0.6) * Math.min(1, (fin - t) / 1.8);
    out[i] *= base * (1 + (subePausa - 1) * (1 - habla)) * Math.max(0, fundido);
  }
  return out;
}
