#!/usr/bin/env node
// sfx-ia.mjs: crea con ElevenLabs (efectos de sonido) los sonidos «ia-…» de la biblioteca y los deja en sonidos/.
// Lo que ya existe no se vuelve a pedir: cada sonido se paga una sola vez y luego sirve para todos los vídeos.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { argumentos, ayuda, cargarClaves } from "./lib/comun.mjs";
import { CARPETA } from "./lib/mezcla.mjs";
import { BIBLIOTECA_IA } from "./lib/tono.mjs";

ayuda(`
node motor/sfx-ia.mjs [--lista] [--rehacer nombre] [--nuevo nombre "descripción en inglés" segundos]

Sin opciones: crea los sonidos de la biblioteca que falten (ia-alas, ia-trueno, ia-coro...). Usa la clave de
ElevenLabs del creador y gasta unos pocos créditos por sonido (unos 10 por segundo de audio).
--lista             enseña la biblioteca y cuáles faltan, sin gastar nada.
--rehacer nombre    vuelve a crear uno (por si no gustó).
--nuevo n "texto" s crea un sonido suelto sonidos/ia-n.mp3 con esa descripción (mejor en inglés) y duración.
`);

const { sueltos, op } = argumentos();
const ruta = (n) => join(CARPETA, `${n}.mp3`);

if (op.lista) {
  for (const [n, d] of Object.entries(BIBLIOTECA_IA)) console.log(`${existsSync(ruta(n)) ? "ok   " : "falta"} ${n.padEnd(18)} ${d.seg}s  ${d.texto}`);
  process.exit(0);
}

cargarClaves();
const KEY = process.env.ELEVENLABS_API_KEY;
if (!KEY) { console.log("sin clave de ElevenLabs: se usan solo los sonidos que ya hay."); process.exit(0); }

async function crear(nombre, texto, seg) {
  for (let intento = 1; intento <= 3; intento++) {
    const r = await fetch("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128", {
      method: "POST",
      headers: { "xi-api-key": KEY, "content-type": "application/json" },
      body: JSON.stringify({ text: texto, duration_seconds: seg, prompt_influence: 0.55 }),
    });
    if (r.ok) {
      writeFileSync(ruta(nombre), Buffer.from(await r.arrayBuffer()));
      return Number(r.headers.get("character-cost")) || 0;
    }
    const msg = (await r.text()).slice(0, 200);
    if (r.status === 401 || r.status === 403) throw new Error(`ElevenLabs no deja crear sonidos con esta clave (${r.status}): que la clave tenga el permiso «Efectos de sonido». ${msg}`);
    if (r.status === 402 || /quota|credits/i.test(msg)) throw new Error(`sin créditos en ElevenLabs: ${msg}`);
    if (intento === 3) throw new Error(`ElevenLabs falló con ${nombre} (${r.status}): ${msg}`);
    await new Promise((ok) => setTimeout(ok, 1500 * intento));
  }
}

let pedidos = [];
if (op.nuevo) {
  const n = String(op.nuevo).replace(/^ia-/, "");
  pedidos = [[`ia-${n}`, sueltos[0], Number(sueltos[1]) || 2]];
  if (!sueltos[0]) { console.log('falta la descripción: --nuevo nombre "texto" segundos'); process.exit(1); }
} else {
  const rehacer = op.rehacer ? String(op.rehacer) : null;
  pedidos = Object.entries(BIBLIOTECA_IA)
    .filter(([n]) => (rehacer ? n === rehacer || n === `ia-${rehacer}` : !existsSync(ruta(n))))
    .map(([n, d]) => [n, d.texto, d.seg]);
}
if (!pedidos.length) { console.log("sonidos de ElevenLabs: todos listos."); process.exit(0); }

// de 4 en 4 a la vez, para ir rápido sin saturar la cuenta
let gastado = 0, hechos = 0;
const cola = [...pedidos];
await Promise.all(Array.from({ length: Math.min(4, cola.length) }, async () => {
  while (cola.length) {
    const [n, t, s] = cola.shift();
    gastado += await crear(n, t, s);
    hechos++;
    console.log(`  creado ${n} (${s}s)`);
  }
}));
console.log(`sonidos de ElevenLabs: ${hechos} nuevos en sonidos/, ${gastado} créditos.`);
