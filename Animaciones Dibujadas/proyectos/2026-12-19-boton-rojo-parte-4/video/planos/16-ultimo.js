import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(16).inicio;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(16).t('último'), 'ÚLTIMO NIVEL', '#f2c94c'); c.pregunta(g, t, v.frase(16).fin - 0.2, '¿QUÉ HARÍAS TÚ?', 'Te leo en comentarios'); c.continuara(g, t, v.frase(16).fin); } });
