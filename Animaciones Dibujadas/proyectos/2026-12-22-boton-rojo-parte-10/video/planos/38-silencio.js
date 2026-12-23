import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(18).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.velo(g, 1 - c.tramo(t, v.frase(18).inicio, v.frase(18).inicio + 0.25)); c.velo(g, c.tramo(t, v.frase(19).inicio - 0.12, v.frase(19).inicio), '5,3,8'); } });
