// Primer plano del hermano tendido hablando; sus ojos brillan y se apagan; la cámara gira sobre él.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(12).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
