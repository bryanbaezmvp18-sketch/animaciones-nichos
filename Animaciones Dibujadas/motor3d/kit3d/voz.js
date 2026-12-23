// La voz en el navegador: lo mismo que motor/lib/voz-actual.js (v.t("palabra"), v.frase(n).t("palabra"), v.duracion).
export const clave = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
export const v = {
  duracion: 0, palabras: [], frases: [],
  t(p, n) { return buscar(this.palabras, p, n, "la voz").inicio; },
  fin(p, n) { return buscar(this.palabras, p, n, "la voz").fin; },
  palabra(p, n) { return buscar(this.palabras, p, n, "la voz"); },
  frase(n) { const f = this.frases[n - 1]; if (!f) throw new Error(`No hay frase ${n}: la voz tiene ${this.frases.length}.`); return f; },
};
function buscar(lista, palabra, n, donde) {
  let p = String(palabra), k = n ?? 1;
  const m = p.match(/^(.*)#(\d+)$/); if (m) { p = m[1]; k = Number(m[2]); }
  const c = clave(p); let vistas = 0;
  for (const w of lista) if (clave(w.texto) === c && ++vistas === k) return w;
  throw new Error(`No encuentro «${palabra}»${k > 1 ? ` número ${k}` : ""} en ${donde} (sale ${vistas} veces).`);
}
export function llenar(d) {
  v.duracion = d.duracion; v.palabras = d.palabras;
  v.frases = d.frases.map((f) => { const palabras = d.palabras.filter((w) => w.frase === f.n); return { ...f, palabras, t: (p, n) => buscar(palabras, p, n, `la frase ${f.n}`).inicio, finDe: (p, n) => buscar(palabras, p, n, `la frase ${f.n}`).fin }; });
}
