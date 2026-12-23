// Leer un JPEG de forma síncrona (dibuja(g, t) no puede esperar): un hilo aparte lo decodifica con el decodificador
// nativo y este hilo espera con Atomics.wait. Mientras se dibuja un fotograma, el hilo ya prepara el siguiente.
import { Worker } from "node:worker_threads";
import { ImageData } from "@napi-rs/canvas";

const MAX = 2160 * 3840 * 4; // hasta 4K vertical
let hilo = null, ctl = null, datos = null, texto = null;

function iniciar() {
  const sab = new SharedArrayBuffer(16 + 1024 + MAX);
  ctl = new Int32Array(sab, 0, 4); texto = new Uint8Array(sab, 16, 1024); datos = new Uint8ClampedArray(sab, 16 + 1024);
  hilo = new Worker(new URL("./hilo-decodificar.mjs", import.meta.url), { workerData: { sab } });
  hilo.unref();
  hilo.on("error", (e) => { console.error("decodificador:", e); });
}

// Devuelve un ImageData con el fotograma. siguiente: la ruta que probablemente se pida después (se adelanta).
let reuso = null;
export function decodificar(ruta, siguiente = null) {
  if (!hilo) iniciar();
  Atomics.store(ctl, 0, 0);
  hilo.postMessage({ ruta, siguiente });
  const r = Atomics.wait(ctl, 0, 0, 60000);
  if (r === "timed-out") throw new Error(`No se pudo leer ${ruta} (el decodificador no responde).`);
  if (ctl[0] !== 1) { const n = texto.indexOf(0); throw new Error(`No se pudo leer ${ruta}: ${new TextDecoder().decode(texto.slice(0, n < 0 ? 1024 : n))}`); }
  const w = ctl[1], h = ctl[2];
  // Un solo ImageData por tamaño, reutilizado: crear 8 MB por fotograma agota la memoria en vídeos largos.
  if (!reuso || reuso.width !== w || reuso.height !== h) reuso = new ImageData(new Uint8ClampedArray(w * h * 4), w, h);
  reuso.data.set(datos.subarray(0, w * h * 4));
  return reuso;
}
