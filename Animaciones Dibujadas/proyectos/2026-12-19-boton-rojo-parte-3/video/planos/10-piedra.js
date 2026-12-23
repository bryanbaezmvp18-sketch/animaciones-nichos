import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(9).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.repeticion(g, t, v.frase(9).inicio + 0.6, 1 + Math.max(0, Math.floor((t - v.frase(9).inicio - 0.6) / 1.05))); } });
