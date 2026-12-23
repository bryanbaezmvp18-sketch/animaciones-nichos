#!/usr/bin/env node
// musica.mjs: una música de fondo para el vídeo, hecha aquí (sin servicios ni licencias): cuerdas cálidas, un piano
// suave que va a más y un bajo que entra a la mitad, con reverberación. Dura lo que el vídeo.
import { existsSync, copyFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { elegirMusica } from "./lib/tono.mjs";
import { argumentos, ayuda, cargarClaves, carpetaProyecto, escribirWav, fallo, ffmpeg, leerJson } from "./lib/comun.mjs";

ayuda(`
node motor/musica.mjs <proyecto> [--animo auto|esperanza|calma|intima|misterio] [--semilla N] [--archivo pista.mp3]

Deja la música de fondo en <proyecto>/sonidos/musica.wav; render.mjs la mezcla por debajo de la voz y la aparta cuando
habla (lib/musica.mjs). Con --archivo, usa esa pista (una tuya, con su licencia) en vez de hacerla.
Con guion.json "musica": { "ia": "descripción en inglés" } la compone ElevenLabs (una vez; --ia la rehace).
  auto       (lo normal) el motor lee el guion y elige el ánimo y una semilla distinta para cada vídeo
  esperanza  re mayor, va creciendo (lo normal en los vídeos de fe)
  calma      más lenta y quieta, casi sin piano
  intima     piano solo y cuerdas muy bajas
  misterio   re menor, pulso grave y suspenso suave (historias con peligro, huidas, secretos)
`);

const { sueltos, op } = argumentos();
const dir = carpetaProyecto(sueltos[0]);
if (op.archivo) {
  if (!existsSync(op.archivo)) fallo(`No encuentro ${op.archivo}.`);
  const ext = op.archivo.toLowerCase().match(/\.(mp3|wav|m4a)$/)?.[1] || fallo("La pista tiene que ser mp3, wav o m4a.");
  copyFileSync(op.archivo, join(dir, "sonidos", `musica.${ext}`));
  console.log(`música: ${join(dir, "sonidos", `musica.${ext}`)}`);
  process.exit(0);
}
const ft = join(dir, "voz", "tiempos.json");
if (!existsSync(ft)) fallo(`Primero la voz: node motor/voz.mjs ${dir}`);
// Una pista de verdad: guion.json "musica": { "ia": "descripción" } la crea ElevenLabs (piano, cuerdas...; se guarda en
// sonidos/musica-ia.mp3 y no se vuelve a pedir), o { "archivo": "sonidos/x.mp3" } usa esa. Se deja en musica.wav,
// del largo del vídeo y con la salida suave.
{
  const gm = leerJson(join(dir, "guion.json")).musica || {};
  let pista = gm.archivo ? join(dir, gm.archivo) : null;
  if (!pista && (gm.ia || op.ia)) {
    pista = join(dir, "sonidos", "musica-ia.mp3");
    if (!existsSync(pista) || op.ia) {
      cargarClaves();
      if (!process.env.ELEVENLABS_API_KEY) fallo("Para la música de ElevenLabs hace falta la clave (node motor/doctor.mjs).");
      const largo = Math.ceil(leerJson(ft).duracion + 4) * 1000;
      const texto = `Instrumental only, no vocals. ${op.ia === true || !op.ia ? gm.ia : op.ia}`;
      console.log("ElevenLabs está componiendo la música...");
      const r = await fetch("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128", { method: "POST", headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "content-type": "application/json" }, body: JSON.stringify({ prompt: texto, music_length_ms: largo, force_instrumental: true }) });
      if (!r.ok) fallo(`ElevenLabs no hizo la música (${r.status}): ${(await r.text()).slice(0, 200)}`);
      writeFileSync(pista, Buffer.from(await r.arrayBuffer()));
    }
  }
  if (pista) {
    if (!existsSync(pista)) fallo(`No encuentro ${pista}.`);
    const D = leerJson(ft).duracion + 1.5;
    ffmpeg(["-y", "-i", pista, "-t", D.toFixed(2), "-af", `afade=t=in:d=0.6,afade=t=out:st=${(D - 2.5).toFixed(2)}:d=2.5`, "-ar", "48000", "-ac", "1", join(dir, "sonidos", "musica.wav")]);
    console.log(`música: ${join(dir, "sonidos", "musica.wav")} (${D.toFixed(1)} s, de ${basename(pista)})`);
    process.exit(0);
  }
}
const DUR = leerJson(ft).duracion + 1.5, SR = 48000, N = Math.ceil(DUR * SR);
let animo = op.animo || "auto";
if (animo === "auto") {
  const e = elegirMusica(leerJson(join(dir, "guion.json")), basename(dir));
  animo = e.animo; if (!op.semilla) op.semilla = e.semilla;
  console.log(`el motor elige: ${animo} (semilla ${op.semilla}), porque ${e.porque}`);
}
const A = { esperanza: { bpm: 70, piano: 1, cuerdas: 1, bajo: 1 }, calma: { bpm: 60, piano: 0.4, cuerdas: 1, bajo: 0.7 }, intima: { bpm: 64, piano: 1, cuerdas: 0.5, bajo: 0 }, misterio: { bpm: 66, piano: 0.8, cuerdas: 1, bajo: 1, menor: true } }[animo] || fallo(`No hay ánimo «${animo}».`);
let semilla = Number(op.semilla || 7);
const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);

// re mayor: D - A/C# - Bm - G (y a veces Em - A)
const nota = (m) => 440 * 2 ** ((m - 69) / 12);
// en misterio, re menor: Dm - Bb - Gm - A (la dominante deja la pregunta en el aire)
const ACORDES = A.menor
  ? [[50, 57, 62, 65], [46, 58, 62, 65], [43, 55, 58, 62], [45, 57, 61, 64], [50, 57, 62, 65], [46, 58, 62, 65], [43, 55, 58, 62], [43, 55, 58, 62], [45, 57, 61, 64]]
  : [[50, 57, 62, 66], [49, 57, 61, 64], [47, 54, 59, 62], [43, 55, 59, 62], [50, 57, 62, 66], [49, 57, 61, 64], [47, 54, 59, 62], [52, 55, 59, 64], [45, 57, 61, 64]];
const ORDEN = [0, 1, 2, 3, 4, 5, 2, 8];
const compas = (4 * 60) / A.bpm, pulso = 60 / A.bpm;
const crece = (t) => Math.min(1, Math.max(0, (t - 2) / (DUR * 0.6)));   // 0 al principio, 1 a los dos tercios
const sale = (t) => Math.min(1, (DUR - t) / 2.5);

const mix = new Float32Array(N);
// ---------------------------------------------------------------- las cuerdas: un colchón cálido
for (let c = 0; c * compas < DUR; c++) {
  const acorde = ACORDES[ORDEN[c % ORDEN.length]], t0 = c * compas, t1 = t0 + compas;
  const i0 = Math.floor(Math.max(0, t0 - 0.9) * SR), i1 = Math.min(N, Math.floor((t1 + 0.9) * SR));
  for (const m of acorde.slice(1)) {
    const f = nota(m + 12);
    for (const det of [-0.004, 0, 0.0045]) {
      const ff = f * (1 + det), fase0 = azar() * 6.28;
      for (let i = i0; i < i1; i++) {
        const t = i / SR, env = Math.min(1, (t - (t0 - 0.9)) / 0.9) * Math.min(1, ((t1 + 0.9) - t) / 0.9);
        let s = 0;
        for (let h = 1; h <= 6; h++) s += Math.sin(6.2832 * ff * h * t + fase0 * h) / h ** 1.6;
        const vib = 1 + 0.15 * Math.sin(6.2832 * 0.2 * t + fase0);
        mix[i] += s * env * 0.03 * A.cuerdas * vib * (0.55 + 0.45 * crece(t)) * sale(t);
      }
    }
  }
}
// ---------------------------------------------------------------- el piano: arpegios que van a más
function tecla(t0, m, vel) {
  const f = nota(m), i0 = Math.floor(t0 * SR), largo = Math.floor(3.2 * SR);
  for (let j = 0; j < largo && i0 + j < N; j++) {
    const t = j / SR, ataque = Math.min(1, t / 0.006);
    let s = 0;
    for (let h = 1; h <= 6; h++) s += Math.sin(6.2832 * f * h * (1 + 0.0004 * h * h) * t) * Math.exp(-t * (1.4 + h * 1.1)) / (h * h * 0.7 + 0.3);
    mix[i0 + j] += s * ataque * vel * 0.16 * A.piano;
  }
}
const ARPEGIO = [0, 2, 3, 2, 1, 3, 2, 3];
for (let c = 0; c * compas < DUR - 1; c++) {
  const acorde = ACORDES[ORDEN[c % ORDEN.length]], t0 = c * compas;
  const dens = crece(t0), pasos = dens < 0.25 ? 2 : dens < 0.6 ? 4 : 8;
  for (let p = 0; p < pasos; p++) {
    const t = t0 + (p * compas) / pasos + (azar() - 0.5) * 0.012;
    if (t > DUR - 2.5) break;
    const m = acorde[ARPEGIO[(p * 8) / pasos] ?? 0] + 24, vel = (0.55 + 0.25 * azar()) * (p === 0 ? 1.15 : 0.85) * (0.7 + 0.3 * dens);
    tecla(t, m, vel);
  }
  if (c > 0 && dens > 0.5) tecla(t0, acorde[0] + 12, 0.5); // la nota grave al empezar el compás
}
// el acorde final, largo
tecla(Math.max(0, DUR - 2.4), 62, 0.6); tecla(Math.max(0, DUR - 2.38), A.menor ? 65 : 66, 0.45); tecla(Math.max(0, DUR - 2.36), 69, 0.4);
// ---------------------------------------------------------------- el bajo: entra a la mitad
if (A.bajo) for (let c = 0; c * compas < DUR; c++) {
  const t0 = c * compas;
  if (crece(t0) < 0.45) continue;
  const f = nota(ACORDES[ORDEN[c % ORDEN.length]][0] - 12);
  for (let i = Math.floor(t0 * SR); i < Math.min(N, Math.floor((t0 + compas) * SR)); i++) {
    const t = i / SR, u = t - t0, env = Math.min(1, u / 0.3) * Math.min(1, (compas - u) / 0.4);
    mix[i] += Math.sin(6.2832 * f * t) * env * 0.055 * A.bajo * crece(t) * sale(t);
  }
}
// ---------------------------------------------------------------- reverberación (Schroeder) y paso bajo suave
const seco = Float32Array.from(mix), wet = new Float32Array(N);
for (const [d, fb] of [[1557, 0.84], [1617, 0.83], [1491, 0.85], [1422, 0.86], [1277, 0.87], [1356, 0.86]]) {
  const D = Math.round(d * SR / 44100), buf = new Float32Array(D); let k = 0, lp = 0;
  for (let i = 0; i < N; i++) { const y = buf[k]; lp = y * 0.6 + lp * 0.4; buf[k] = seco[i] + lp * fb; wet[i] += y / 6; k = (k + 1) % D; }
}
for (const d of [225, 556]) {
  const D = Math.round(d * SR / 44100), buf = new Float32Array(D); let k = 0;
  for (let i = 0; i < N; i++) { const b = buf[k], x = wet[i], y = -x + b; buf[k] = x + b * 0.5; wet[i] = y; k = (k + 1) % D; }
}
let lp = 0, pico = 0;
for (let i = 0; i < N; i++) { const x = seco[i] * 0.7 + wet[i] * 0.55; lp += (x - lp) * 0.35; mix[i] = lp * Math.min(1, i / SR / 1.2); pico = Math.max(pico, Math.abs(mix[i])); }
for (let i = 0; i < N; i++) mix[i] *= 0.7 / (pico || 1);
const salida = join(dir, "sonidos", "musica.wav");
escribirWav(salida, mix, SR);
console.log(`música: ${salida} (${DUR.toFixed(1)} s, ${animo})`);
