// El hilo que decodifica los JPEG (ver decodificar.mjs).
import { parentPort, workerData } from "node:worker_threads";
import { readFile } from "node:fs/promises";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const sab = workerData.sab;
const ctl = new Int32Array(sab, 0, 4), texto = new Uint8Array(sab, 16, 1024), datos = new Uint8ClampedArray(sab, 16 + 1024);
let adelantado = null; // { ruta, promesa }
let lienzo = null;

async function pixeles(ruta) {
  const img = await loadImage(await readFile(ruta));
  if (!lienzo || lienzo.width !== img.width || lienzo.height !== img.height) lienzo = createCanvas(img.width, img.height);
  const g = lienzo.getContext("2d");
  g.drawImage(img, 0, 0);
  // data() (y no getImageData) obliga a dibujar ya: si no, el lienzo guarda cada imagen en memoria hasta agotarla.
  return { w: img.width, h: img.height, px: new Uint8ClampedArray(lienzo.data()) };
}

let cola = Promise.resolve();
parentPort.on("message", ({ ruta, siguiente }) => {
  cola = cola.then(async () => {
    try {
      const r = adelantado && adelantado.ruta === ruta ? await adelantado.promesa : await pixeles(ruta);
      if (r.w * r.h * 4 > datos.length) throw new Error("imagen demasiado grande");
      datos.set(r.px); ctl[1] = r.w; ctl[2] = r.h;
      Atomics.store(ctl, 0, 1);
    } catch (e) {
      const b = new TextEncoder().encode(String(e?.message || e).slice(0, 1000)); texto.fill(0); texto.set(b);
      Atomics.store(ctl, 0, 2);
    }
    Atomics.notify(ctl, 0);
    adelantado = siguiente ? { ruta: siguiente, promesa: pixeles(siguiente).catch(() => null) } : null;
    if (adelantado) adelantado.promesa = adelantado.promesa.then((x) => x || pixeles(siguiente));
    adelantado?.promesa.catch(() => {}); // si el adelantado falla y no se pide, que no tumbe el hilo
  });
});
