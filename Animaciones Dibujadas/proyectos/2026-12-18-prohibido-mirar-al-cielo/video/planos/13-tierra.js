// Por fuera: una estación espacial en forma de anillo flota sobre un planeta morado y naranja con anillos, que no es la Tierra; la cámara se aleja.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(18).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
