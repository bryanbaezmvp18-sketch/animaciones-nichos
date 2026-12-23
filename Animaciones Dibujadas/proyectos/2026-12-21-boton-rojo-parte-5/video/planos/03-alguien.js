import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(3).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(3).t('quedarse'), 'ALGUIEN SE QUEDA', '#ff5a5a'); } });
