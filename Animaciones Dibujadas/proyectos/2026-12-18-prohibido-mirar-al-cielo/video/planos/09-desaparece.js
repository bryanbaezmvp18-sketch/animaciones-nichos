// Vista aérea: las casas se deshacen en luz azul y se hunden, la gente se queda congelada a medio paso, y el protagonista echa a correr.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(14).inicio - 0.04;
export const entrada = "barrido-v";
export const dibuja = plano3d(import.meta.url);
