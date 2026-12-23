import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(16).fin - 0.15;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pregunta(g, t, v.frase(16).fin, '¿SIGUE EN EL JUEGO?'); c.continuara(g, t, v.frase(16).fin); } });
