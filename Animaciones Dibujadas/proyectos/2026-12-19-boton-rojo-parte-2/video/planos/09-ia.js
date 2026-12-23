import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(9).inicio;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.codigo(g, t, v.frase(9).inicio); c.rotulo(g, t, v.frase(9).t('inteligencia'), 'TODOS ERAN IA', '#5fd0ff'); } });
