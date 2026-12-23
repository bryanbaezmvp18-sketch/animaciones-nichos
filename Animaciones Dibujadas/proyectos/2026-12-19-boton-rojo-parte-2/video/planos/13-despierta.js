import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(12).t('desperté') - 0.05;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(12).t('gafas'), 'SESIÓN TERMINADA', '#5fd0ff'); } });
