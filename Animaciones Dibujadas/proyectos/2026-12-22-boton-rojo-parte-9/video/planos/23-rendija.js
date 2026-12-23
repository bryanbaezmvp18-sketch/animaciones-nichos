import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(11).t('justo');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.acecho(g, t, .45, '0,40,20'); } });
