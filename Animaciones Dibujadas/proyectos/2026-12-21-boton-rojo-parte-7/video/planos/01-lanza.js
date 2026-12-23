import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = 0;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.lineas(g, t, 0.7); c.destello(g, t, v.frase(1).t('lanzó') - 0.15, 0.2); } });
