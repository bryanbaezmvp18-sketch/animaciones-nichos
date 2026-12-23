#!/usr/bin/env node
// auto.mjs: con los planos hechos, el motor hace solo el resto, con las tareas en paralelo como los hilos de un
// procesador: la música por un lado y los efectos por otro a la vez; luego la revisión (con todos los núcleos) y, si
// se pide, el render.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { argumentos, ayuda, carpetaProyecto } from "./lib/comun.mjs";

ayuda(`
node motor/auto.mjs <proyecto> [--render] [--animo X] [--semilla N] [--sin-sonorizar]

  hilo 1: musica.mjs (el ánimo lo elige el motor leyendo el guion, salvo --animo)
  hilo 2: sfx-ia.mjs (crea con ElevenLabs los sonidos que falten) → sonorizar.mjs → sonido.mjs (los efectos los elige el motor; --sin-sonorizar respeta tu sonidos.js)
  luego:  revisar.mjs (las hojas y las medidas, con todos los núcleos)
  --render: si la revisión no avisa de nada, renderiza el vídeo al final.
`);

const { sueltos, op } = argumentos();
const dir = carpetaProyecto(sueltos[0]);
const t0 = Date.now();
const motor = (script, args = [], etiqueta = script) => new Promise((ok, mal) => {
  const h = spawn(process.execPath, [fileURLToPath(new URL(`./${script}.mjs`, import.meta.url)), dir, ...args], { stdio: ["ignore", "pipe", "pipe"] });
  let salida = "";
  h.stdout.on("data", (d) => (salida += d)); h.stderr.on("data", (d) => (salida += d));
  h.on("close", (c) => (c ? mal(new Error(`${etiqueta} falló:\n${salida}`)) : ok(salida)));
});
const seg = () => `${((Date.now() - t0) / 1000).toFixed(0)} s`;
const ultimas = (s, n) => s.trim().split("\n").slice(-n).map((l) => "    " + l).join("\n");

const argsMusica = [...(op.animo ? ["--animo", op.animo] : []), ...(op.semilla ? ["--semilla", op.semilla] : [])];
const [musica, efectos] = await Promise.all([
  motor("musica", argsMusica).then((s) => (console.log(`[${seg()}] música lista\n${ultimas(s, 2)}`), s)),
  (op["sin-sonorizar"] ? Promise.resolve("") : motor("sfx-ia").then((s) => console.log(`[${seg()}] ${s.trim().split("\n").pop()}`), (e) => console.log(`[${seg()}] ElevenLabs no creó sonidos (sigo con los que hay): ${String(e.message).split("\n").slice(-1)[0].slice(0, 160)}`)).then(() => motor("sonorizar")).then((s) => (console.log(`[${seg()}] sonidos elegidos\n${ultimas(s, 2)}`), s)))
    .then(() => motor("sonido")).then((s) => (console.log(`[${seg()}] pista de efectos lista\n${ultimas(s, 3)}`), s)),
]);
const rev = await motor("revisar");
const avisa = !rev.includes("Nada que avisar");
console.log(`[${seg()}] revisión hecha\n${ultimas(rev.slice(rev.indexOf("Segundo a segundo")), 14)}`);
if (op.render) {
  if (avisa) console.log("\nNo renderizo: la revisión avisa de algo. Arréglalo y vuelve a pasar auto.mjs --render.");
  else { const r = await motor("render"); console.log(`[${seg()}] render hecho\n${ultimas(r, 2)}`); }
}
console.log(`\nTodo en ${seg()}.`);
