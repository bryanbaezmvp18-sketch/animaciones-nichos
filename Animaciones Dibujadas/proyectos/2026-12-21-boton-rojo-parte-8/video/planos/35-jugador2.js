import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(19).t('se');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pregunta(g, t, v.frase(19).fin - 0.35, '¿QUIÉN ES JUGADOR 2?', 'Te leo en comentarios'); c.continuara(g, t, v.frase(19).fin - 0.2); } });
