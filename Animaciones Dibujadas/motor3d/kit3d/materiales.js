// Materiales compartidos: el mismo color con las mismas opciones es el mismo material (menos memoria, más rápido).
import * as THREE from "three";
const cache = new Map();
// o: { rugoso (0-1), metal (0-1), emite (0-1, brilla con su color), colorEmite, opacidad, plano (facetas), doble, mapa,
//      mapaEmite, repetir:[x,y], niebla (false: no le afecta la niebla), sinSombra }
export function mat(color = "#cccccc", o = {}) {
  const k = JSON.stringify([color, o.rugoso, o.metal, o.emite, o.colorEmite, o.opacidad, o.plano, o.doble, o.mapa?.uuid, o.mapaEmite?.uuid, o.niebla, o.basico]);
  let m = cache.get(k);
  if (m) return m;
  const Clase = o.basico ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial;
  const p = { color: new THREE.Color(color) };
  if (!o.basico) { p.roughness = o.rugoso ?? 0.78; p.metalness = o.metal ?? 0; p.flatShading = !!o.plano; }
  if (o.mapa) p.map = o.mapa;
  if (!o.basico && (o.emite || o.mapaEmite)) { p.emissive = new THREE.Color(o.colorEmite || color); p.emissiveIntensity = o.emite ?? 1; if (o.mapaEmite) p.emissiveMap = o.mapaEmite; }
  if (o.opacidad != null && o.opacidad < 1) { p.transparent = true; p.opacity = o.opacidad; p.depthWrite = false; }
  if (o.doble) p.side = THREE.DoubleSide;
  if (o.niebla === false) p.fog = false;
  m = new Clase(p);
  cache.set(k, m);
  return m;
}
// Un material propio (que no se comparte), para animar su color o su opacidad sin tocar a los demás.
export function matPropio(color, o = {}) { const m = mat(color, o).clone(); return m; }
export function limpiarMateriales() { for (const m of cache.values()) m.dispose(); cache.clear(); }

// Paleta Roblox: colores limpios y saturados, como los bloques del juego.
export const PALETA = {
  rojo: "#d1453b", rojoOscuro: "#9b2b26", naranja: "#e8853d", amarillo: "#f2c94c", crema: "#f2e6c9", verde: "#4caf50",
  verdeOscuro: "#2e7d32", verdeClaro: "#8bc34a", azul: "#3f7fd6", azulClaro: "#7cc4f2", azulOscuro: "#1f3f7a", morado: "#8e5bd6",
  rosa: "#f28db2", blanco: "#f4f4f2", gris: "#9aa0a8", grisOscuro: "#4a4f58", negro: "#1d1f24", cafe: "#8a5a3c",
  cafeClaro: "#b98a5e", madera: "#a66f43", piel: "#f2c9a0", pielMorena: "#c8915e", pielOscura: "#7a4f32", pielClara: "#ffe0c2",
  ladrillo: "#b5523b", teja: "#c2452d", tejaAzul: "#3c4a6b", piedra: "#a8a29a", pasto: "#6abf4b", asfalto: "#3b3e45",
};
