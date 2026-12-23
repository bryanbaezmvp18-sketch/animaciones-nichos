// El alcalde en lo alto de su tribuna en la plaza, desde abajo; la gente con sus cajas lo mira; levanta los brazos con una sonrisa malvada.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(2).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
