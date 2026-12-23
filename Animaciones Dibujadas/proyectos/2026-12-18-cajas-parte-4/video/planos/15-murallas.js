// Las murallas brillan doradas y se hunden; las cajas de la gente se deshacen en luz dorada.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(15).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
