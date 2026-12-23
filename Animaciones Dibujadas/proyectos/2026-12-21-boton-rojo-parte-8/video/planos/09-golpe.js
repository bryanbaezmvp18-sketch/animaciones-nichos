import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(5).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { for (const d of [0.12, 0.38, 0.62]) c.destello(g, t, v.frase(5).inicio + d, 0.12, '190,228,255'); } });
