import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(12).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.movil(g, t, v.frase(10).t('vibró') - 0.1, [{ s: 'Si quieres saber la verdad, NO vuelvas a presionar el botón.', t0: v.frase(11).inicio }, { s: 'Si no lo presionas en 10 segundos, TODOS DESAPARECERÁN.', t0: v.frase(13).inicio, color: '#e8473b' }]); } });
