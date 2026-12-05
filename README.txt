BIRTHDAY PREMIUM P1 — FILE STRUCTURE

birthday-premium-p1/
  index.html
  style.css
  script.js
  manifest.json
  service-worker.js
  offline.html
  vercel.json
  icons/
    icon-192.svg
    icon-512.svg

RUN LOCALLY
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Use the Live Server extension and open index.html through http://localhost.
   Do not use file:// for PWA/service-worker testing.
4. Allow microphone permission when recording a voice wish.
5. Add photos in the Memories screen; captions can be edited directly on each Polaroid.

DEPLOY
- GitHub Pages: upload the contents of the folder to the repository root. PWA scope is /.
  For a repository subpath, update start_url/scope and service-worker registration paths accordingly.
- Vercel: deploy the folder as the project root; vercel.json sets service-worker headers.
- Service workers and install prompts require HTTPS (localhost is allowed for development).

DATA SAFETY
- IndexedDB database name remains birthdayDB.
- Existing photos object store is preserved. Database version 2 adds photoMeta and voiceNotes stores.
- Existing photos remain available; old photos receive the default caption on first load.
- Voice note is stored as a single record named latest and replaces the previous note when saved.

P1 INCLUDED
- PWA manifest, service worker, offline fallback, install prompt, Vercel headers.
- Responsive mobile safe-area polish and touch-sized controls.
- Polaroid photo gallery, upload resize, drop upload, caption edit, desktop drag reorder and touch long-press reorder.
- Voice recorder, preview, save/reload playback, loop, volume, delete.
- Original birthday screens and static greeting-card note retained.


CELEBRATION SOUND UPDATE (v3)
- All music and sound effects use the supplied MP3 files in the assets folder. No browser text-to-speech voice or synthetic default instrumental is used.
- Welcome -> Birthday intro: recorded Happy Birthday song.
- Browser screen -> Hind Ke Sitara (loops while this screen is active).
- Gift screen -> short celebration track.
- Letter and Memories -> music pauses so the shayari and personal content stay calm.
- Cake -> short party beat; Garden -> short celebration track; Finale -> Hind Ke Sitara.
- Real applause/cheering plays on screen changes. Music, effects and recorded birthday audio have separate controls.
- Tap “अपना सरप्राइज़ खोलिए” once to unlock audio on mobile browsers. Browsers block autoplay before a user gesture.
- All audio files are stored in assets/ and are included in the service-worker cache for offline use after the first successful load.
- IMPORTANT FOR SHARING: upload/deploy the COMPLETE extracted project folder, including assets/*.mp3. The audio is not read from your laptop's local music folder. Once the folder is hosted on GitHub Pages/Vercel/your web host, visitors' phones download the MP3 files from that website and can play them. Do not share only index.html.
- A subtle decorative confetti/heart overlay is stored at assets/celebration-overlay.png.
