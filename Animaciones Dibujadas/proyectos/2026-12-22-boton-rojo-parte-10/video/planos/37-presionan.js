import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(17).t('mano');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.velo(g, Math.pow(c.tramo(t, v.frase(17).t('botón') + 0.12, v.frase(17).fin + 0.05), 1.6)); } });
