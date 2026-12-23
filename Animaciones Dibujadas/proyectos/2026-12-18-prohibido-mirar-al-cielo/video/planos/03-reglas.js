// Entre la gente que camina mirando al suelo, el protagonista levanta la cabeza y sonríe desafiante; la cámara gira a su alrededor.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(4).inicio - 0.04;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url);
