// Recuerdo: el pueblo de día, sin muralla ni cajas; la gente baila y salta con los brazos arriba; confeti.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(4).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
