import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(16).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.acecho(g, t, .6, t > v.frase(16).t('rojos') ? '90,0,0' : '0,0,0'); c.pregunta(g, t, v.frase(16).fin - 0.1, '¿CUÁL ES EL REAL?', 'Te leo en comentarios'); c.continuara(g, t, v.frase(16).fin - 0.1); } });
