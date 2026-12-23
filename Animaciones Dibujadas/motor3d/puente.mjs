// El puente entre el motor 3D y el motor de siempre: un plano normal (video/planos/NN-algo.js) que muestra los
// fotogramas que preparar.mjs dibujó en 3D para él. Así el 3D usa todo lo del motor sin tocarlo: subtítulos,
// transiciones, voz, efectos, música, render, ver, revisar y portada.
//
//   // proyectos/<p>/video/planos/03-plaza.js
//   import { plano3d } from "../../../../motor3d/puente.mjs";
//   export const desde = "plaza";
//   export const entrada = "corte";
//   export const dibuja = plano3d(import.meta.url);
//
// Su escena 3D va en proyectos/<p>/video3d/03-plaza.js (mismo nombre). Opciones de plano3d:
//   encima(g, t)   dibuja algo en 2D por encima del 3D (letreros, flechas, textos), con el kit de siempre.
//   debajo(g, t)   dibuja algo antes (casi nunca hace falta: el 3D tapa todo).
//   escena         otro nombre de escena 3D, si no se llama como el plano (varios planos pueden compartir una).
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createCanvas } from "@napi-rs/canvas";
import { decodificar } from "./lib/decodificar.mjs";

export function plano3d(urlDelPlano, o = {}) {
  const archivo = fileURLToPath(urlDelPlano);
  const id = o.escena || basename(archivo).replace(/\.m?js$/, "");
  const proyecto = join(dirname(archivo), "..", "..");
  const carpeta = join(proyecto, "video3d", ".cache", id);
  let man = null, lienzo = null, ultimo = -1;
  const manifiesto = () => {
    if (man) return man;
    const f = join(carpeta, "manifiesto.json");
    if (!existsSync(f)) throw new Error(`El plano 3D «${id}» no está preparado. Antes del render: node motor3d/preparar.mjs ${basename(proyecto)}`);
    return (man = JSON.parse(readFileSync(f, "utf8")));
  };
  const ruta = (f) => join(carpeta, `${f}.jpg`);
  const dibuja = (g, t) => {
    const m = manifiesto();
    const f = Math.max(m.f0, Math.min(m.f1, Math.round(t * m.fps)));
    if (o.debajo) o.debajo(g, t);
    if (f !== ultimo || !lienzo) {
      if (!existsSync(ruta(f))) throw new Error(`Falta el fotograma ${f} del plano 3D «${id}». Vuelve a prepararlo: node motor3d/preparar.mjs ${basename(proyecto)} --solo ${id}`);
      const img = decodificar(ruta(f), f + 1 <= m.f1 ? ruta(f + 1) : null);
      if (!lienzo || lienzo.width !== img.width || lienzo.height !== img.height) lienzo = createCanvas(img.width, img.height);
      lienzo.getContext("2d").putImageData(img, 0, 0);
      lienzo.data(); // fuerza a dibujarlo ya: si no, el lienzo guarda cada fotograma en memoria hasta agotarla
      ultimo = f;
    }
    g.save();
    g.drawImage(lienzo, 0, 0, 1080, 1920);
    g.restore();
    if (o.encima) { g.save(); o.encima(g, t); g.restore(); }
  };
  dibuja.es3d = id;
  return dibuja;
}
