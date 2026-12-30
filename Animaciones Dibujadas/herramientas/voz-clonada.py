"""Voz clonada con Qwen3-TTS 1.7B Base, a partir de voz-referencia/mi-voz.wav (+ mi-voz.txt).

Uso (con el entorno ../../qwen-tts-env activado):
  python herramientas/voz-clonada.py <proyecto | archivo.txt> [salida.wav]
Con un proyecto, lee guion.json (usa «dicho» si está) y escribe <proyecto>/voz/toma.wav, lista para alinear.
Habla frase a frase (más estable en CPU) y las une con una pausa corta. En CPU tarda ~10 s por segundo de voz.
"""
import json, os, re, sys, time
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
MODELO = os.environ.get("QWEN_TTS_MODELO", os.path.join(RAIZ, "..", "..", "modelos", "Qwen3-TTS-12Hz-1.7B-Base"))
REF_WAV = os.path.join(RAIZ, "voz-referencia", "mi-voz.wav")
REF_TXT = open(os.path.join(RAIZ, "voz-referencia", "mi-voz.txt"), encoding="utf-8").read().strip()

def frases(src):
    if os.path.isdir(src):
        g = json.load(open(os.path.join(src, "guion.json"), encoding="utf-8"))
        return [f.get("dicho") or f["texto"] for f in g["frases"]]
    txt = open(src, encoding="utf-8").read()
    return [p.strip() for p in re.split(r"(?<=[.!?…»])\s+", txt) if p.strip()]

def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else (os.path.join(src, "voz", "toma.wav") if os.path.isdir(src) else "voz.wav")
    torch.set_num_threads(os.cpu_count() or 4)
    dev = "cuda:0" if torch.cuda.is_available() else "cpu"
    m = Qwen3TTSModel.from_pretrained(MODELO, device_map=dev, dtype=torch.bfloat16 if dev != "cpu" else torch.float32, attn_implementation="sdpa")
    prompt = m.create_voice_clone_prompt(ref_audio=REF_WAV, ref_text=REF_TXT, x_vector_only_mode=False)
    partes, sr = [], 24000
    for i, fr in enumerate(frases(src), 1):
        t = time.time()
        wavs, sr = m.generate_voice_clone(text=fr, language="Spanish", voice_clone_prompt=prompt)
        partes += [wavs[0], np.zeros(int(sr * 0.25), dtype=np.float32)]
        print(f"{i:2d} {len(wavs[0]) / sr:5.1f} s  ({time.time() - t:4.0f} s)  {fr}", flush=True)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    sf.write(out, np.concatenate(partes), sr)
    print("voz:", out)

if __name__ == "__main__":
    main()
