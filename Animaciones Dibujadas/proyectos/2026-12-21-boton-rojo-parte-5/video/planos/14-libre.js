import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(14).inicio;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(14).t('libre'), '¡LIBRE!', '#4cff9a'); } });
