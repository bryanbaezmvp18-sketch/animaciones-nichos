// La gente de la plaza se mira el botón sin entender; signos de pregunta sobre sus cabezas.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(2).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const t0 = v.frase(2).inicio; [[250, 420, 0], [560, 330, 0.15], [840, 450, 0.3]].forEach(([x, y, d]) => { const u = c.rebote(c.tramo(t, t0 + d, t0 + d + 0.35)); if (u <= 0) return; g.save(); g.translate(x, y + Math.sin((t + d) * 5) * 14); g.scale(u, u); g.font = '800 170px Figtree'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1d1f26'; g.strokeText('?', 0, 0); g.fillStyle = '#ffe14a'; g.fillText('?', 0, 0); g.restore(); }); } });
