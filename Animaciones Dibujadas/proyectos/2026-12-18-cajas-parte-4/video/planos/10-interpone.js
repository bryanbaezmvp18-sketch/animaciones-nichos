// Los guardias disparan rayos rojos; el hermano se pone delante con los brazos abiertos, recibe los golpes y cae de espaldas.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(10).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
