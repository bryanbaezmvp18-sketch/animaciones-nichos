// Amanecer en la plaza: el protagonista corre hacia su madre y la abraza; luego oye una voz y gira la cabeza.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(16).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
