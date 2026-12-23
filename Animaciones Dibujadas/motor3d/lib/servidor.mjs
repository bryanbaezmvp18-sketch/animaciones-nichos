// Un servidor local (solo 127.0.0.1) que sirve los archivos de la carpeta al navegador y recibe los fotogramas.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize, resolve, sep } from "node:path";

const TIPOS = { ".js": "text/javascript", ".mjs": "text/javascript", ".html": "text/html", ".json": "application/json", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".glb": "model/gltf-binary", ".gltf": "model/gltf+json", ".bin": "application/octet-stream",
  ".ktx2": "image/ktx2", ".hdr": "application/octet-stream", ".wasm": "application/wasm", ".ttf": "font/ttf", ".otf": "font/otf", ".woff2": "font/woff2" };

// raiz: la carpeta que se sirve. alRecibir(ruta, buffer): lo que se hace con cada PUT a /__guardar/<ruta>.
export function servidor(raiz, { destino }) {
  const base = resolve(raiz);
  const srv = createServer((req, res) => {
    try {
      const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (req.method === "PUT" && url.startsWith("/__guardar/")) {
        const rel = normalize(url.slice("/__guardar/".length));
        const ruta = resolve(destino, rel);
        if (!ruta.startsWith(resolve(destino) + sep)) { res.writeHead(403).end(); return; }
        const trozos = [];
        req.on("data", (c) => trozos.push(c));
        req.on("end", () => { mkdirSync(join(ruta, ".."), { recursive: true }); writeFileSync(ruta, Buffer.concat(trozos)); res.writeHead(204).end(); });
        return;
      }
      const ruta = resolve(base, "." + url);
      if (!ruta.startsWith(base) || !existsSync(ruta) || statSync(ruta).isDirectory()) { res.writeHead(404).end("no existe: " + url); return; }
      res.writeHead(200, { "Content-Type": TIPOS[extname(ruta).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
      res.end(readFileSync(ruta));
    } catch (e) { res.writeHead(500).end(String(e)); }
  });
  return new Promise((ok) => srv.listen(0, "127.0.0.1", () => ok({ srv, puerto: srv.address().port, cerrar: () => new Promise((r) => srv.close(r)) })));
}
