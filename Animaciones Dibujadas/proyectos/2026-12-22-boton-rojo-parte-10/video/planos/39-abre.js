import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(19).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const q = t - v.frase(19).inicio; c.parpados(g, q < 0.32 ? 0.35 * Math.sin(Math.PI * q / 0.32) : c.suave(c.tramo(q, 0.34, 0.72))); } });
