import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = 0;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.onda(g, t, 0.5, 430, 640, '95,184,255'); c.destello(g, t, 0.55, 0.2, '170,220,255'); } });
