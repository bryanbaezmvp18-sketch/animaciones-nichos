// Fuera de la muralla, la criatura (el hermano) se arrodilla ante el protagonista y le toca la frente; brillos dorados: los recuerdos.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(3).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
