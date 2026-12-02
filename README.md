# VGX Motion Studio

Alpha browser-based video scene editor.

## Features
- Scene editing, ordering by selection, duration and text controls.
- Image backgrounds and cached image preparation before recording.
- Per-scene experimental motion presets: zoom-in, zoom-out, pan-left, pan-right, float, static.
- Per-scene transition selection: fade and none (experimental).
- Experimental browser export using Canvas + MediaRecorder (WebM).
- AI scene editing API route (requires server-side API key).

## AI setup
Set `OPENAI_API_KEY` in your hosting environment. Never expose it in client-side code. Optional `OPENAI_MODEL` defaults to `gpt-4o-mini`.

## Run
Install dependencies and run `npm run dev`.

## Limitations / roadmap
- Build/runtime validation has not yet been performed in a real environment.
- Browser export is WebM only and experimental; MP4 encoding is not available.
- Audio tracks, audio mixing, precise keyframes, advanced text animation, full transition effects, and cloud rendering remain unimplemented.
- AI integration requires the API key configured on the host.
- Image assets are stored in scene state as data URLs and may increase browser memory use.


## Keyframe controls (experimental)

Scene inspector includes start/end scale and X/Y position values, plus image opacity. The experimental browser renderer interpolates these values over the scene duration. Fade and wipe are supported as experimental scene-out transitions. Rendering and playback remain browser-dependent and are not yet runtime-validated. MP4/cloud rendering, audio, and a full playback preview are still planned.
