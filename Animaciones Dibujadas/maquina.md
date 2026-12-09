# Lo de esta máquina

- ffmpeg instalado con winget (Gyan.FFmpeg 9.1). En una terminal abierta antes de instalarlo no está en el PATH:
  recargar el PATH (Machine + User) antes de lanzar `motor/`.
- La voz no sale de la clave: el creador deja su audio de ElevenLabs en `audio elevenlabs/`. Para sacar los tiempos:
  1. `ffmpeg -i <audio.mp3> -ar 48000 -ac 1 <proyecto>/voz/toma.wav` y otra copia a 16 kHz, mono, pcm_s16le.
  2. `python -I herramientas/transcribir.py <audio16k.wav> <whisper.json> <proyecto>/guion.json` (faster-whisper
     1.2.1, modelo small). Se le pasa el audio decodificado porque su lector de archivos falla con el PyAV instalado.
  3. `node herramientas/toma.mjs <proyecto> <whisper.json>` escribe `voz/toma.json` con la firma de `voz.mjs`.
  4. `node motor/voz.mjs <proyecto>`: usa esa toma, no llama a ElevenLabs.
- Música: generarla con Magnific cuesta créditos (1200 por pista) y la cuenta es gratuita (0): se usa
  `motor/musica.mjs`, que la hace aquí. Si el creador consigue un plan de pago o trae su pista, `--archivo`.
- @napi-rs/canvas: un lienzo pequeño compartido entre dos lienzos (el del bloom) mezclaba un plano con otro en las
  transiciones; `k.bloom` usa uno por lienzo.
