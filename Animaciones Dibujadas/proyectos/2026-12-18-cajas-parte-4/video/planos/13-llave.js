// Desde abajo, el protagonista con lágrimas levanta la llave dorada, que se enciende con un brillo enorme y partículas doradas.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(13).inicio - 0.04;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url);
