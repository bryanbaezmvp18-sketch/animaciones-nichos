// Primer plano del alcalde gritando desde la muralla, señalando con el dedo.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(8).inicio - 0.04;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url);
