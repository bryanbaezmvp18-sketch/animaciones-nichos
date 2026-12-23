// La página que dibuja: recibe qué planos 3D hacer, los dibuja fotograma a fotograma en la GPU y manda cada uno al
// servidor como JPEG. preparar.mjs la abre en un navegador sin ventana y llama a window.__correr(cfg).
import * as THREE from "three";
import { motor, dibujar, soltar, escenaActual, ANCHO, ALTO } from "../kit3d/escena.js";
import { llenar } from "../kit3d/voz.js";
import { limpiarMateriales } from "../kit3d/materiales.js";
import { limpiarTexturas } from "../kit3d/texturas.js";
import { limpiarGeometrias } from "../kit3d/objetos.js";

const canvas = document.createElement("canvas");
canvas.width = ANCHO; canvas.height = ALTO;
document.body.appendChild(canvas);
const avisa = (tipo, datos) => console.log("@@" + JSON.stringify({ tipo, ...datos }));

window.addEventListener("error", (e) => avisa("error", { mensaje: e.message, pila: e.error?.stack || "" }));
window.addEventListener("unhandledrejection", (e) => avisa("error", { mensaje: String(e.reason?.message || e.reason), pila: e.reason?.stack || "" }));

function aBlob(calidad) { return new Promise((ok, mal) => canvas.toBlob((b) => (b ? ok(b) : mal(new Error("toBlob falló"))), "image/jpeg", calidad)); }

// cfg: { fps, calidad ("final" | "borrador"), tiempos, jpeg (0-1), planos: [{ id, escena (url), f0, f1, solo: [f...] }] }
window.__correr = async (cfg) => {
  const r = motor(canvas, { calidad: cfg.calidad });
  const gl = r.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  avisa("gpu", { nombre: info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "desconocida" });
  llenar(cfg.tiempos);
  for (const p of cfg.planos) {
    const t0 = performance.now();
    let mod;
    try { mod = await import(p.escena + "?v=" + p.hash); }
    catch (e) { throw new Error(`La escena ${p.id} no se puede cargar: ${e.message}\n${e.stack || ""}`); }
    if (typeof mod.default !== "function") throw new Error(`La escena ${p.id} no exporta una función por defecto (export default function () { ... }).`);
    if (typeof mod.antes === "function") await mod.antes();
    let paso;
    try { paso = await mod.default({ id: p.id, desde: p.desde, hasta: p.hasta, THREE }); }
    catch (e) { throw new Error(`La escena ${p.id} falló al montarse: ${e.message}\n${e.stack || ""}`); }
    const E = escenaActual();
    if (!E) throw new Error(`La escena ${p.id} no creó ninguna escena: empieza con const E = k.escena({...}).`);
    const marcos = p.solo || Array.from({ length: p.f1 - p.f0 + 1 }, (_, i) => p.f0 + i);
    const pendientes = new Set();
    for (let i = 0; i < marcos.length; i++) {
      const f = marcos[i], t = f / cfg.fps;
      try { if (typeof paso === "function") paso(t); }
      catch (e) { throw new Error(`La escena ${p.id} falló en t = ${t.toFixed(3)} s: ${e.message}\n${e.stack || ""}`); }
      dibujar(E, t);
      const blob = await aBlob(cfg.jpeg ?? 0.92);
      const envio = fetch(`/__guardar/${p.id}/${f}.jpg`, { method: "PUT", body: blob }).then((res) => { if (!res.ok) throw new Error("el servidor no guardó el fotograma " + f); });
      pendientes.add(envio); envio.finally(() => pendientes.delete(envio));
      if (pendientes.size > 8) await Promise.race(pendientes);
      if (i % 15 === 0 || i === marcos.length - 1) avisa("progreso", { id: p.id, hechos: i + 1, total: marcos.length });
    }
    await Promise.all(pendientes);
    soltar(E);
    limpiarMateriales(); limpiarTexturas(); limpiarGeometrias();
    avisa("plano", { id: p.id, fotogramas: marcos.length, segundos: (performance.now() - t0) / 1000 });
  }
  return true;
};
avisa("lista", {});
