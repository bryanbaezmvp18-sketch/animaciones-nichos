// Dibuja en 3D (con la tarjeta gráfica) los planos de un proyecto que lo piden, antes del render de siempre.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { abrir } from "../motor/lib/proyecto.mjs";
import { argumentos, ayuda, carpetaProyecto, fallo, RAIZ } from "../motor/lib/comun.mjs";
import { abrirNavegador } from "./lib/navegador.mjs";
import { servidor } from "./lib/servidor.mjs";

ayuda(`
node motor3d/preparar.mjs <proyecto> [--solo 03-plaza,05-calle] [--forzar] [--borrador] [--fps 60] [--fotogramas 120,240]

Dibuja los planos 3D del proyecto: los de video/planos/ que usan plano3d(...), con su escena en video3d/<plano>.js.
Guarda los fotogramas en video3d/.cache/ y solo vuelve a dibujar lo que cambió (la escena, el kit 3D, la voz).
Después, el render de siempre: node motor/render.mjs <proyecto>

--solo       solo esos planos 3D (sus nombres, separados por comas).
--forzar     vuelve a dibujarlos aunque no hayan cambiado.
--borrador   sombras y suavizado más baratos (más rápido, para probar). Se nota: no lo uses para el final.
--fps        fotogramas por segundo del 3D (30 por defecto, como el render de los vídeos 3D; --fps 60 si lo quieres más fluido).
--fotogramas solo esos fotogramas, para mirar una escena sin dibujarla entera (no cuenta como preparada).
`);

const { sueltos, op } = argumentos();
const dir = carpetaProyecto(sueltos[0]);
const fps = Number(op.fps || 30), calidad = op.borrador ? "borrador" : "final";
const solo = op.solo ? String(op.solo).split(",").map((s) => s.trim()).filter(Boolean) : null;
const MARGEN = 0.4; // segundos de más a cada lado: las transiciones del motor muestran un poco antes y después del plano

if (!(dir + sep).startsWith(RAIZ + sep)) fallo("El proyecto tiene que estar dentro de esta carpeta para el 3D.");
const proy = await abrir(dir);
const carpeta3d = join(dir, "video3d"), cache = join(carpeta3d, ".cache");

// Qué escenas hacen falta y en qué tramo (si varios planos comparten escena, el tramo de todos).
const escenas = new Map();
for (const p of proy.planos) {
  const id = p.dibuja.es3d;
  if (!id) continue;
  const archivo = [".js", ".mjs"].map((x) => join(carpeta3d, id + x)).find((r) => existsSync(r));
  if (!archivo) { if (solo && !solo.includes(id)) continue; fallo(`El plano ${p.id} es 3D pero no existe su escena: ${join(carpeta3d, id + ".js")}`); }
  const e = escenas.get(id) || { id, archivo, desde: Infinity, hasta: -Infinity, planos: [] };
  e.desde = Math.min(e.desde, p.desde); e.hasta = Math.max(e.hasta, p.hasta); e.planos.push(p.id);
  escenas.set(id, e);
}
if (!escenas.size) { console.log("Este proyecto no tiene planos 3D (ninguno usa plano3d)."); process.exit(0); }
if (solo) for (const s of solo) if (!escenas.has(s)) fallo(`No hay ninguna escena 3D «${s}». Hay: ${[...escenas.keys()].join(", ")}`);

// La huella de lo que influye en los fotogramas: si no cambia, no se vuelve a dibujar.
const leer = (f) => readFileSync(f);
const todos = (d) => (existsSync(d) ? readdirSync(d).flatMap((n) => { const r = join(d, n); return statSync(r).isDirectory() ? (n.startsWith(".") ? [] : todos(r)) : [r]; }) : []);
const baseComun = createHash("sha1");
for (const f of [...todos(join(RAIZ, "motor3d", "kit3d")), join(RAIZ, "motor3d", "pagina", "correr.js"), join(RAIZ, "node_modules", "three", "package.json")].sort()) baseComun.update(f.slice(RAIZ.length)).update(leer(f));
// los archivos compartidos de video3d/ (mundos propios, modelos...): todo lo que no es la escena de un plano
const deEscena = new Set([...escenas.values()].map((e) => e.archivo));
for (const f of todos(carpeta3d).filter((f) => !deEscena.has(f) && /\.(m?js|json|glb|gltf|png|jpg)$/i.test(f)).sort()) baseComun.update(relative(carpeta3d, f)).update(leer(f));
baseComun.update(leer(join(dir, "voz", "tiempos.json")));
const comun = baseComun.digest("hex");

const fotogramasPedidos = op.fotogramas ? String(op.fotogramas).split(",").map(Number) : null;
const trabajo = [];
for (const e of escenas.values()) {
  if (solo && !solo.includes(e.id)) continue;
  const f0 = Math.max(0, Math.floor((e.desde - MARGEN) * fps)), f1 = Math.ceil(Math.min(proy.duracion + MARGEN, e.hasta + MARGEN) * fps);
  const hash = createHash("sha1").update(comun).update(e.id).update(leer(e.archivo)).update(`${fps}|${f0}|${f1}|${calidad}`).digest("hex").slice(0, 16);
  const d = join(cache, e.id), mf = join(d, "manifiesto.json");
  if (fotogramasPedidos) { trabajo.push({ ...e, f0, f1, hash, solo: fotogramasPedidos.filter((f) => f >= f0 && f <= f1), d, mf, prueba: true }); continue; }
  if (!op.forzar && existsSync(mf)) {
    try {
      const m = JSON.parse(readFileSync(mf, "utf8"));
      if (m.hash === hash && m.completo) { let ok = true; for (let f = f0; f <= f1 && ok; f += 1) ok = existsSync(join(d, f + ".jpg")); if (ok) { console.log(`✓ ${e.id}: ya estaba preparado`); continue; } }
    } catch {}
  }
  trabajo.push({ ...e, f0, f1, hash, d, mf });
}
if (!trabajo.length) { console.log("Todo el 3D está preparado."); process.exit(0); }
for (const w of trabajo) if (!w.prueba) { rmSync(w.d, { recursive: true, force: true }); mkdirSync(w.d, { recursive: true }); }

const total = trabajo.reduce((s, w) => s + (w.solo ? w.solo.length : w.f1 - w.f0 + 1), 0);
console.log(`3D: ${trabajo.length} escena(s), ${total} fotogramas a ${fps} fps (${calidad})`);
const t0 = Date.now();
const srv = await servidor(RAIZ, { destino: cache });
let navegador;
const salir = async (codigo) => { try { await navegador?.close(); } catch {} await srv.cerrar(); process.exit(codigo); };
process.on("SIGINT", () => salir(130));
try {
  navegador = await abrirNavegador();
  const pagina = await navegador.newPage();
  let hechosPrevios = 0, errorPagina = null;
  const lista = new Promise((ok) => {
    pagina.on("console", (m) => {
      const s = m.text();
      if (!s.startsWith("@@")) { if (m.type() === "error" || m.type() === "warning") console.log("  [navegador]", s.slice(0, 300)); return; }
      const d = JSON.parse(s.slice(2));
      if (d.tipo === "lista") ok();
      else if (d.tipo === "gpu") { console.log(`  GPU: ${d.nombre}`); if (/swiftshader|llvmpipe|software/i.test(d.nombre)) console.log("  ⚠ El navegador está dibujando sin tarjeta gráfica: irá muy lento."); }
      else if (d.tipo === "progreso") {
        const hechos = hechosPrevios + d.hechos, seg = (Date.now() - t0) / 1000, quedan = (seg / hechos) * (total - hechos);
        process.stdout.write(`\r  ${d.id}: ${d.hechos}/${d.total}  ·  ${(hechos / seg).toFixed(1)} fps  ·  quedan ${Math.ceil(quedan)} s     `);
      } else if (d.tipo === "plano") { hechosPrevios += d.fotogramas; process.stdout.write(`\n  ✓ ${d.id}: ${d.fotogramas} fotogramas en ${d.segundos.toFixed(1)} s\n`); }
      else if (d.tipo === "error") errorPagina = `${d.mensaje}\n${d.pila}`;
    });
    pagina.on("pageerror", (e) => { errorPagina = e.stack || e.message; });
  });
  await pagina.goto(`http://127.0.0.1:${srv.puerto}/motor3d/pagina/index.html`);
  await Promise.race([lista, new Promise((_, mal) => setTimeout(() => mal(new Error(errorPagina || "La página 3D no arrancó en 30 s.")), 30000))]);
  const tiempos = JSON.parse(readFileSync(join(dir, "voz", "tiempos.json"), "utf8"));
  const url = (f) => "/" + relative(RAIZ, f).split(sep).join("/");
  const cfg = { fps, calidad, tiempos, jpeg: 0.93, planos: trabajo.map((w) => ({ id: w.id, escena: url(w.archivo), f0: w.f0, f1: w.f1, solo: w.solo || null, desde: w.desde, hasta: w.hasta, hash: w.hash })) };
  try { await pagina.evaluate((c) => window.__correr(c), cfg); }
  catch (e) { throw new Error((e.message || String(e)).replace(/^Error: /, "") + (errorPagina ? `\n${errorPagina}` : "")); }
  for (const w of trabajo) {
    const m = { hash: w.hash, fps, f0: w.f0, f1: w.f1, calidad, planos: w.planos, completo: !w.prueba, fecha: new Date().toISOString() };
    if (w.prueba) { const ant = existsSync(w.mf) ? JSON.parse(readFileSync(w.mf, "utf8")) : null; if (ant?.completo && ant.hash === w.hash) continue; m.completo = false; }
    writeFileSync(w.mf, JSON.stringify(m, null, 2));
  }
  const seg = (Date.now() - t0) / 1000;
  console.log(`\n3D listo: ${total} fotogramas en ${seg.toFixed(0)} s (${(total / seg).toFixed(1)} por segundo).`);
  if (fotogramasPedidos) console.log(`Fotogramas en ${relative(RAIZ, cache)}`);
  await salir(0);
} catch (e) {
  console.error(`\n✗ 3D: ${e.message || e}\n`);
  await salir(1);
}
