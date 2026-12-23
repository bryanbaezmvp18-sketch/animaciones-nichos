import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(12).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const u = c.tramo(t, v.frase(12).inicio + 0.3, v.frase(12).t('nuestro')); c.velo(g, 0.5 * Math.pow(Math.sin(Math.PI * u), 8), '215,245,255'); } });
