import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(13).t('uno');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.lineas(g, t, 0.8, '255,200,180'); c.cuentaF(g, t, v.frase(13).t('uno'), '1'); } });
