// Comprueba que el motor 3D funciona en esta computadora: el navegador, la tarjeta gráfica, el kit y la lectura de
// fotogramas desde el motor de siempre. Una línea por cosa, como motor/doctor.mjs.
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RAIZ, ayuda } from "../motor/lib/comun.mjs";

ayuda(`node motor3d/probar.mjs [--guardar archivo.jpg]

Comprueba el motor 3D: Chrome o Edge, la tarjeta gráfica, el kit 3D (dibuja una escena de prueba) y que el motor de
siempre lee sus fotogramas. Con --guardar, deja el fotograma de prueba en ese archivo para mirarlo.`);

const lineas = [], ok = (q, t) => lineas.push(`ok    ${q.padEnd(12)} ${t}`), mal = (q, t) => lineas.push(`falta ${q.padEnd(12)} ${t}`), aviso = (q, t) => lineas.push(`aviso ${q.padEnd(12)} ${t}`);
const fin = (c) => { console.log(lineas.join("\n")); process.exit(c); };
for (const [q, d] of [["three", "three"], ["puppeteer", "puppeteer-core"]]) {
  if (!existsSync(join(RAIZ, "node_modules", d, "package.json"))) { mal(q, "npm install (en esta carpeta)"); fin(1); }
  ok(q, JSON.parse(readFileSync(join(RAIZ, "node_modules", d, "package.json"), "utf8")).version);
}
const { buscarNavegador, abrirNavegador } = await import("./lib/navegador.mjs");
const { servidor } = await import("./lib/servidor.mjs");
try { ok("navegador", buscarNavegador()); } catch (e) { mal("navegador", e.message); fin(1); }

const tmp = mkdtempSync(join(tmpdir(), "motor3d-"));
const srv = await servidor(RAIZ, { destino: tmp });
let nav, codigo = 0;
try {
  nav = await abrirNavegador();
  const pag = await nav.newPage();
  let gpu = "", error = "";
  const lista = new Promise((r) => pag.on("console", (m) => { const s = m.text(); if (!s.startsWith("@@")) return; const d = JSON.parse(s.slice(2)); if (d.tipo === "lista") r(); if (d.tipo === "gpu") gpu = d.nombre; if (d.tipo === "error") error = d.mensaje + "\n" + d.pila; }));
  pag.on("pageerror", (e) => (error = e.stack || e.message));
  await pag.goto(`http://127.0.0.1:${srv.puerto}/motor3d/pagina/index.html`);
  await Promise.race([lista, new Promise((_, m) => setTimeout(() => m(new Error(error || "la página no arrancó")), 30000))]);
  const t0 = Date.now();
  await pag.evaluate((c) => window.__correr(c), { fps: 60, calidad: "final", jpeg: 0.92, tiempos: { duracion: 2, frases: [], palabras: [] }, planos: [{ id: "prueba", escena: "/motor3d/pagina/prueba.js", f0: 0, f1: 59, hash: String(Date.now()) }] });
  const seg = (Date.now() - t0) / 1000;
  /swiftshader|llvmpipe|software/i.test(gpu) ? aviso("tarjeta", `${gpu}: dibuja sin tarjeta gráfica (lento, pero funciona)`) : ok("tarjeta", gpu);
  ok("kit 3D", `60 fotogramas en ${seg.toFixed(1)} s (${(60 / seg).toFixed(1)} por segundo, contando el montaje)`);
  const { decodificar } = await import("./lib/decodificar.mjs");
  const img = decodificar(join(tmp, "prueba", "30.jpg"));
  let suma = 0; for (let i = 0; i < img.data.length; i += 4 * 997) suma += img.data[i] + img.data[i + 1] + img.data[i + 2];
  img.width === 1080 && img.height === 1920 && suma > 1000 ? ok("puente", "el motor de siempre lee los fotogramas 3D") : mal("puente", `el fotograma salió ${img.width}×${img.height} y ${suma ? "con imagen" : "negro"}`);
  if (process.argv.includes("--guardar")) { const { copyFileSync } = await import("node:fs"); const a = process.argv[process.argv.indexOf("--guardar") + 1] || "prueba-3d.jpg"; copyFileSync(join(tmp, "prueba", "30.jpg"), a); ok("guardado", a); }
} catch (e) {
  mal("kit 3D", (e.message || String(e)).split("\n").slice(0, 6).join("\n             "));
  codigo = 1;
} finally {
  try { await nav?.close(); } catch {}
  await srv.cerrar();
  rmSync(tmp, { recursive: true, force: true });
}
fin(codigo || (lineas.some((l) => l.startsWith("falta")) ? 1 : 0));
