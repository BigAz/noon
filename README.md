# Specimen Six

A first-person psychological horror game that runs in the browser and looks like an old VHS tape.

**Play it:** https://bigaz.github.io/noon/

A computer asks you a few questions. Then you wake up in a concrete room, and the door has no handle on your side. The only way out is through the wall, and somebody can hear you digging.

Wear headphones. Turn off the lights.

**Warning:** for adults. Sudden loud noises, jumpscares, body horror and flashing pictures. Flashing lights can be turned off on the first screen.

## Controls

| Key | Action |
| --- | --- |
| WASD or arrow keys | Move |
| Mouse | Look |
| Click | Hit the wall |
| E | Use |
| F | Flashlight, once you have one |
| Hold Space | Close your eyes |
| Number keys | Answer a question |
| Esc | Pause |

On a phone or tablet, drag the left side of the screen to move, drag the right side to look, and use the buttons on the screen.

## Running it

There is nothing to build. The game has to be served by a web server, because opening `index.html` straight from a folder won't load it.

- **Online:** GitHub Pages serves the `main` branch at the link above. It updates a minute or two after every change.
- **On your computer:** run `python3 -m http.server` in this folder and open http://localhost:8000

The first load is about 22 MB. Progress is saved in your browser each time the tape changes. Nothing you type is sent anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page, start screen and pause menu |
| `main.js` | Starts the game and runs every frame |
| `intake.js` | The questions at the start |
| `tape1.js`, `tape2.js`, `tape3.js` | The story, one file for each tape |
| `jump.js` | The jumpscares |
| `game.js`, `fp.js`, `wall.js` | Controls, menus, hands and digging |
| `cell.js`, `places.js`, `world.js`, `mats.js`, `lm.js` | The rooms, tunnels and surfaces |
| `people.js`, `keeper.js`, `face.js`, `maw.js` | The people in it |
| `vhs.js`, `font.js` | The VHS picture and the lettering |
| `audio.js`, `snd.js`, `vo.js`, `names.js`, `sub.js` | Sounds, voices and subtitles |
| `m/` | 3D models and surface textures |
| `lib/` | three.js and licence texts |

The game that used to be here, Noon, is still in this repository's history.

## Credits

- 3D engine: [three.js](https://threejs.org) (MIT, see `lib/LICENSE-three.txt`)
- People: based on [MakeHuman](http://www.makehumancommunity.org) data (CC0)
- Surfaces: [Poly Haven](https://polyhaven.com) scans (CC0), reworked
- Sounds: [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org) and [Freesound](https://freesound.org) recordings (CC0), layered and edited
- Voices: made with [eSpeak NG](https://github.com/espeak-ng/espeak-ng) and [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), then run through tape effects
- Lettering: [VT323](https://fonts.google.com/specimen/VT323) (SIL Open Font License, see `lib/LICENSE-vt323.txt`)
