import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(12).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.onda(g, t, v.frase(12).t('presioné'), 540, 900); c.destello(g, t, v.frase(12).t('presioné') + 0.15, 0.6); } });
