import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(2).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(2).t('siempre'), 'SALIR PARA SIEMPRE', '#f2c94c'); } });
