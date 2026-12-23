// Busca un navegador (Chrome o Edge) y lo abre sin ventana, con la tarjeta gráfica.
import { existsSync } from "node:fs";
import { join } from "node:path";
import puppeteer from "puppeteer-core";

const CANDIDATOS = [
  process.env.MOTOR3D_NAVEGADOR,
  join(process.env.PROGRAMFILES || "C:/Program Files", "Google/Chrome/Application/chrome.exe"),
  join(process.env["PROGRAMFILES(X86)"] || "C:/Program Files (x86)", "Google/Chrome/Application/chrome.exe"),
  join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"),
  join(process.env["PROGRAMFILES(X86)"] || "C:/Program Files (x86)", "Microsoft/Edge/Application/msedge.exe"),
  join(process.env.PROGRAMFILES || "C:/Program Files", "Microsoft/Edge/Application/msedge.exe"),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge",
].filter(Boolean);

export function buscarNavegador() {
  const n = CANDIDATOS.find((r) => existsSync(r));
  if (!n) throw new Error("No encuentro Chrome ni Edge. Instala Google Chrome (o pon su ruta en MOTOR3D_NAVEGADOR).");
  return n;
}

export async function abrirNavegador({ ancho = 1080, alto = 1920 } = {}) {
  const exe = buscarNavegador();
  const args = ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--mute-audio",
    "--enable-gpu", "--ignore-gpu-blocklist", "--enable-webgl", "--disable-background-timer-throttling",
    "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", `--window-size=${ancho},${alto}`];
  if (process.platform === "win32") args.push("--use-angle=d3d11");
  const navegador = await puppeteer.launch({ executablePath: exe, headless: false, args, protocolTimeout: 0, defaultViewport: null });
  return navegador;
}
