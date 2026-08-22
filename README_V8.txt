STUHLGANG V8 – PWA

Neu in V8:
- 💊 als PWA-/Home-Screen-Icon
- Desktop-PWA startet über das Manifest mit display: fullscreen
- Falls der Browser echtes Fullscreen nicht direkt beim Start zulässt,
  aktiviert der erste Klick automatisch requestFullscreen()
- Supabase-Synchronisierung aus V7 bleibt erhalten

Diese Dateien zusammen in denselben Homepage-/GitHub-Pages-Ordner hochladen:
1. stuhlgang_v8.html
2. manifest.webmanifest
3. service-worker.js
4. pill-180.png
5. pill-192.png
6. pill-512.png
7. pill-1024.png

Nach dem Upload:
- Browser-Seite einmal neu laden.
- Bereits installierte ältere PWA ggf. entfernen und neu installieren,
  damit das neue 💊-Icon und display: fullscreen sicher übernommen werden.
