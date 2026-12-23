// Frente al retrato del presidente, le dibuja un bigote con un marcador.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(11).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const p = c.presidente(g, t, 300, 250, 480, v.frase(11).t('dibujé'), v.frase(11).t('presidente')); if (p) { g.save(); g.translate(p[0], p[1]); g.rotate(0.6); g.fillStyle = '#1d1f26'; g.fillRect(-12, 0, 24, 150); g.fillStyle = '#e8473b'; g.fillRect(-12, 60, 24, 90); g.restore(); } } });
