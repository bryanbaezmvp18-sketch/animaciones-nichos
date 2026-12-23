// El protagonista, en la plaza, sonríe con picardía mientras la cámara gira a su alrededor.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(4).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
