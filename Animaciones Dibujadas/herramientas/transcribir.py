import json, sys, wave
import numpy as np
from faster_whisper import WhisperModel

ruta, salida = sys.argv[1], sys.argv[2]
texto = " ".join(f["texto"] for f in json.load(open(sys.argv[3], encoding="utf-8"))["frases"])
with wave.open(ruta, "rb") as w:  # 16 kHz, mono, 16 bits
    audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = m.transcribe(audio, language="es", word_timestamps=True, initial_prompt=texto, vad_filter=False)
ws = []
for s in segs:
    for w in s.words:
        ws.append({"texto": w.word.strip(), "inicio": round(w.start, 3), "fin": round(w.end, 3)})
json.dump(ws, open(salida, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(ws), "palabras:", " ".join(w["texto"] for w in ws))
