# Noon

A first-person daylight horror game that runs in the browser.

Your grandmother needs help with the harvest. Something walks the yard, and all you can see is its shadow. Shade is safe. Sunlight isn't. Be inside before noon.

**Warning:** very loud jumpscares, strobing light, blood and bodies. Strobe and blood can be turned off in the settings.

## Controls

| Key | Action |
| --- | --- |
| WASD | Walk |
| Mouse or arrow keys | Look |
| E | Use |
| Shift | Run |
| Esc or P | Pause |

## Running it

There is nothing to build. The game has to be served by a web server, because opening `index.html` straight from a folder won't load it.

- **Online:** turn on GitHub Pages for the `main` branch, root folder.
- **On your computer:** run `python3 -m http.server` in this folder and open http://localhost:8000

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page, menus and text styles |
| `game.js` | The whole game |
| `snd.js`, `vo.js` | Sound effects and voice lines |
| `m/` | 3D models and surface textures |
| `lib/` | three.js |

## Credits

- 3D engine: [three.js](https://threejs.org) (MIT, see `lib/LICENSE-three.txt`)
- People: based on [MakeHuman](http://www.makehumancommunity.org) data (CC0)
- Furniture and surfaces: [Poly Haven](https://polyhaven.com) (CC0)
- Ground: [ambientCG](https://ambientcg.com) (CC0)
- Sounds: [Kenney](https://kenney.nl), [OpenGameArt](https://opengameart.org) and [Freesound](https://freesound.org) recordings (CC0), layered and edited
- Voice: made with [eSpeak NG](https://github.com/espeak-ng/espeak-ng)
