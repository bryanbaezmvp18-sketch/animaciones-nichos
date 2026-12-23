// El hombre de negro sonríe: «Felicidades, terminaste el tutorial»; aparece el mensaje de juego con estrellas y confeti.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(17).inicio - 0.04;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => c.tutorial(g, t, v.frase(18).inicio) });
