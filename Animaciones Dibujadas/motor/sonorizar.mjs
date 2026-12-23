#!/usr/bin/env node
// sonorizar.mjs: el motor pone solo los efectos de sonido del vídeo, mirando el guion, la voz y los planos.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { argumentos, ayuda, carpetaProyecto } from "./lib/comun.mjs";
import { catalogo } from "./lib/mezcla.mjs";
import { abrir } from "./lib/proyecto.mjs";
import { norm, reglaDe, reglasDeTexto, tonoDe } from "./lib/tono.mjs";

ayuda(`
node motor/sonorizar.mjs <proyecto> [--mostrar]

Escribe <proyecto>/sonidos.js sin que nadie elija los sonidos. Decide:
  1. un sonido amable en cada transición, según su tipo (barrido, zoom, destello, fundido...); los cortes no suenan;
  2. el arranque del hook (un aire y un toque en el primer segundo);
  3. lo que pasa en cada escena: busca en lo que dice la voz (en su segundo exacto) y en la descripción del plano
     (el comentario // de arriba del archivo) cosas que suenan: pasos, puertas, coronas, estrellas, latidos...;
  4. la palabra clave de cada frase (guion.json "clave") lleva su golpe: un latido si la frase es tensa, un brillo si
     es cálida;
  5. rellena los huecos de más de 1,7 s con un sonido suave en la palabra más fuerte del hueco.
Nunca pone dos sonidos a menos de 0,4 s ni un sonido encima de un corte. Si ya había un sonidos.js, lo guarda como
sonidos.anterior.js. Luego: node motor/sonido.mjs <proyecto>.
--mostrar: solo lo enseña, sin escribir nada.
`);

const { sueltos, op } = argumentos();
const dir = carpetaProyecto(sueltos[0]);
const proy = await abrir(dir), v = proy.v, D = proy.duracion;
const hay = catalogo();

const eventos = [];
const cortesSecos = proy.planos.slice(1).filter((p) => ["corte", "fundido", "sigue"].includes(p.entrada)).map((p) => p.desde);
const libre = (t, sep = 0.4) => t > 0 && t < D - 0.15 && !cortesSecos.some((c) => Math.abs(t - c) < 0.1) && !eventos.some((e) => Math.abs(e.t - t) < (e.pegado ? 0.2 : sep));
const pon = (sonido, t, o = {}) => { if (!hay[sonido]) return false; eventos.push({ sonido, t: Math.round(t * 100) / 100, ...o }); return true; };

// --- el tono de cada frase (y de cada plano, por las frases que suenan en él)
const tonoFrase = new Map(v.frases.map((f) => [f.n, tonoDe(f.texto)]));
const tonoEn = (t) => { const w = v.palabras.find((p) => p.inicio <= t && p.fin >= t) || v.palabras.find((p) => p.inicio >= t); return w ? tonoFrase.get(w.frase) : "neutro"; };

// --- 1. las transiciones
const TRANS = {
  fundido: (t) => [["sube", t - 0.25, { db: -18, vel: 0.7, lp: 5000 }]],
  barrido: (t) => [["aire", t - 0.12, { ancla: "empieza", db: -15, vel: 1.0 }]],
  "barrido-v": (t) => [["aire", t - 0.12, { ancla: "empieza", db: -16, vel: 1.15 }]],
  "barrido-abajo": (t) => [["desliza", t - 0.1, { db: -18, vel: 0.9 }]],
  zoom: (t) => [["sube", t - 0.05, { db: -14, vel: 0.85 }]],
  destello: (t) => [["toque", t, { db: -13, vel: 0.85 }], ["sube", t + 0.05, { db: -19, vel: 0.7, pegado: true }]],
};
for (const p of proy.planos.slice(1)) {
  const f = TRANS[p.entrada];
  if (!f) continue;
  for (const [s, t, o] of f(p.desde)) pon(s, t, { ...o, pegado: true, que: `transición (${p.entrada}) a ${p.id}` });
}
// el fundido no debe sonar encima del corte: su «sube» va antes, así que se quita de la lista de cortes secos
// (ya está colocado); los demás sonidos se apartan igual de su segundo exacto.

// --- 2. el hook
pon("aire", 0.0, { ancla: "empieza", db: -15, vel: 1.2, pegado: true, que: "arranque del hook" });
pon("toque", 0.15, { db: -17, vel: 1.1, pegado: true, que: "arranque del hook" });

// --- 3. lo que pasa en cada escena
const comentario = (id) => {
  for (const ext of [".js", ".mjs"]) {
    const r = join(dir, "video", "planos", id + ext);
    if (existsSync(r)) return (readFileSync(r, "utf8").match(/^\/\/ (.+)$/m) || [, ""])[1];
  }
  return "";
};
const candidatos = [];
for (const p of proy.planos) {
  const palabras = v.palabras.filter((w) => w.inicio >= p.desde && w.inicio < p.hasta);
  const enVoz = new Set();
  for (const w of palabras) {
    const r = reglaDe(w.texto);
    if (r) { candidatos.push({ r, t: w.inicio, pri: r.pri + 1.5, que: `«${w.texto.replace(/[.,;:!?¿¡…]/g, "")}»: ${r.que}`, plano: p }); enVoz.add(r.s); }
  }
  // lo que se VE (la descripción del plano, quitando la frase citada entre «»): repartido por el plano
  const desc = comentario(p.id).replace(/«[^»]*»/g, " ");
  const vistas = reglasDeTexto(desc).filter((r) => !enVoz.has(r.s));
  vistas.slice(0, 3).forEach((r, k) => {
    const dura = p.hasta - p.desde, t = p.desde + Math.min(dura - 0.3, 0.35 + k * Math.max(0.5, dura / (vistas.length + 1)));
    candidatos.push({ r, t, pri: r.pri, que: `se ve: ${r.palabra} (${r.que})`, plano: p });
  });
}
// 4. la palabra clave de cada frase
for (const f of v.frases) {
  if (!f.clave) continue;
  const w = f.palabras.find((x) => norm(x.texto).trim() === norm(f.clave).trim());
  if (!w) continue;
  const tension = tonoFrase.get(f.n) === "tension" || tonoDe(f.clave) === "tension";
  candidatos.push({ r: tension ? { s: "late", db: -14 } : { s: "toque", db: -16, vel: 1.05 }, t: w.inicio, pri: 6, que: `clave de la frase ${f.n}: «${f.clave}»`, plano: proy.planos.find((p) => w.inicio >= p.desde && w.inicio < p.hasta) });
}
// los más importantes primero; cada plano admite más o menos uno por segundo
candidatos.sort((a, b) => b.pri - a.pri || a.t - b.t);
const cuenta = new Map(), series = new Map(); // una racha (pasos, fuego...) por plano como mucho
for (const c of candidatos) {
  const p = c.plano, max = Math.max(1, Math.ceil((p.hasta - p.desde) / 1.1));
  if ((cuenta.get(p) || 0) >= max) continue;
  const r = c.r; let [n, cada] = r.serie || [1, 0];
  if (n > 1 && series.get(p)) n = 1;
  if (n > 1) series.set(p, true);
  let t = c.t;
  if (eventos.some((e) => e.sonido === r.s && Math.abs(e.t - t) < 2.5)) continue; // el mismo sonido, no dos veces seguidas
  if (!libre(t)) { const alt = [t + 0.15, t - 0.15, t + 0.3].find((x) => x >= p.desde && x < p.hasta - 0.1 && libre(x)); if (alt === undefined) continue; t = alt; }
  for (let i = 0; i < n; i++) {
    const ti = t + i * cada;
    if (ti >= p.hasta - 0.1 || (i && !libre(ti, 0.18))) break;
    pon(r.s, ti, { db: (r.db ?? -18) - (i ? 2 : 0), ...(r.vel ? { vel: r.vel } : {}), ...(r.ancla ? { ancla: r.ancla } : {}), pegado: i > 0, que: c.que });
  }
  cuenta.set(p, (cuenta.get(p) || 0) + 1);
}

// --- 5. los huecos: un sonido suave en la palabra más fuerte (la más larga) del hueco
const SUAVE = { tension: ["late", { db: -19 }], calido: ["toque", { db: -21, vel: 0.95 }], calma: ["aire", { db: -22, vel: 0.6, ancla: "empieza" }], intimo: ["toque", { db: -22, vel: 0.85 }], neutro: ["aire", { db: -21, vel: 0.8, ancla: "empieza" }] };
for (let vuelta = 0; vuelta < 40; vuelta++) {
  const ts = [0, ...eventos.map((e) => e.t).sort((a, b) => a - b), D];
  let hueco = null;
  for (let i = 1; i < ts.length; i++) if (ts[i] - ts[i - 1] > 1.7) { hueco = [ts[i - 1], ts[i]]; break; }
  if (!hueco) break;
  const [a, b] = hueco, medio = (a + b) / 2;
  const ws = v.palabras.filter((w) => w.inicio > a + 0.5 && w.inicio < b - 0.5 && norm(w.texto).trim().length > 3 && libre(w.inicio));
  const w = ws.sort((x, y) => (y.fin - y.inicio) - (x.fin - x.inicio) || Math.abs(x.inicio - medio) - Math.abs(y.inicio - medio))[0];
  let t = w ? w.inicio : medio;
  if (!libre(t)) t = [medio + 0.2, medio - 0.2, medio + 0.45, medio - 0.45].find((x) => libre(x)) ?? medio + 0.12;
  const [s, o] = SUAVE[tonoEn(t)] || SUAVE.neutro;
  pon(s, t, { ...o, que: `relleno suave${w ? ` en «${w.texto.replace(/[.,;:!?¿¡…]/g, "")}»` : ""}` });
}

// --- escribir
eventos.sort((a, b) => a.t - b.t);
const lineas = eventos.map(({ pegado, ...e }) => "  " + JSON.stringify(e) + ",");
const texto = `// hecho por sonorizar.mjs (${new Date().toISOString().slice(0, 10)}): ${eventos.length} sonidos elegidos por el motor.
// Si cambias la voz o los planos, vuelve a pasar node motor/sonorizar.mjs. Puedes retocar a mano lo que quieras.
export default [
${lineas.join("\n")}
];
`;
const tonos = [...tonoFrase.entries()].map(([n, t]) => `${n}:${t}`).join(" ");
if (op.mostrar) { console.log(texto); process.exit(0); }
const ruta = join(dir, "sonidos.js");
if (existsSync(ruta) && !readFileSync(ruta, "utf8").startsWith("// hecho por sonorizar.mjs")) copyFileSync(ruta, join(dir, "sonidos.anterior.js"));
writeFileSync(ruta, texto);
const porTipo = {};
for (const e of eventos) porTipo[e.sonido] = (porTipo[e.sonido] || 0) + 1;
console.log(`tono de cada frase: ${tonos}`);
console.log(`${eventos.length} sonidos (${Object.entries(porTipo).map(([s, n]) => `${s} ${n}`).join(", ")}) → ${ruta}`);
