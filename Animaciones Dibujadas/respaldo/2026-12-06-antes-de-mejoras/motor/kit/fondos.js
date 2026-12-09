// Los fondos ilustrados de la carpeta fondos/ (PNG verticales, mismo estilo plano y cálido de los videos).
// Se cargan una vez, al primer uso. La cámara los recorre (x, y, z) y se les puede poner encima luz, noche o lluvia.
//
//   k.fondoFoto(g, "dormitorio-noche", { x: 540, y: 960, z: 1.1, oscuro: 0.3 });   // (x, y): el punto del fondo al centro
//   k.FONDOS                      // la lista de nombres disponibles
//   // Los personajes se dibujan encima con k.figura / k.persona, con el suelo cerca de y ≈ 1650-1800.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadImage } from "@napi-rs/canvas";

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../fondos");
export const FONDOS = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => /\.(png|jpe?g)$/i.test(f)).map((f) => f.replace(/\.(png|jpe?g)$/i, "")).sort() : [];
// se cargan todos al importar el kit (son pocos y ligeros), para poder dibujarlos sin esperar
const cache = new Map();
for (const n of FONDOS) {
  const f = ["png", "jpg", "jpeg"].map((e) => path.join(DIR, `${n}.${e}`)).find((q) => fs.existsSync(q));
  cache.set(n, await loadImage(fs.readFileSync(f)));
}
function imagen(nombre) {
  const img = cache.get(nombre);
  if (!img) throw new Error(`No hay fondo «${nombre}». Hay: ${FONDOS.join(", ")}.`);
  return img;
}

// Dibuja el fondo cubriendo el lienzo de 1080 × 1920. x, y: el punto del fondo (en coordenadas de 1080 × 1920) que queda
// en el centro de la pantalla; z: el zoom (1 = el fondo entero). oscuro 0..1 lo oscurece (noche, tristeza); tinte: un
// color "r,g,b" con su fuerza (tinteAl) para teñirlo (frío de lluvia, cálido de recuerdo); desenfoque en px.
export function fondoFoto(g, nombre, { x = 540, y = 960, z = 1, oscuro = 0, tinte = null, tinteAl = 0.3, desenfoque = 0 } = {}) {
  const img = imagen(nombre);
  const s = Math.max(1080 / img.width, 1920 / img.height); // a escala de 1080 × 1920
  g.save();
  g.translate(540, 960); g.scale(z, z); g.translate(-x, -y);
  if (desenfoque > 0) g.filter = `blur(${desenfoque}px)`;
  g.drawImage(img, 540 - (img.width * s) / 2, 960 - (img.height * s) / 2, img.width * s, img.height * s);
  g.filter = "none";
  g.restore();
  if (tinte) { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(${tinte},${tinteAl})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (oscuro > 0) { g.save(); g.fillStyle = `rgba(8,6,12,${oscuro})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
}
