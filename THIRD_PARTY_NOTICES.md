# Third-party notices

## pixelfx

The combat effects in `src/assets/fx/` (sword slash, critical hit, blunt hit recolored as `hurt-hit`, plasma explosion) are sprite sheets rendered from [pixelfx](https://github.com/patch-gg/pixelfx) (commit `5294518`) with `node tools/render.mjs <id> --sheet --no-actor`. The hurt effect was rendered with `--opts '{"palette":["#1a0a0e","#4a1418","#8a1f24","#c43a3a","#e86a5a","#ffb0a0","#ffffff"],"warm":"#ff4a4a","dust":"#7a4a52","clod":"#5a2a30"}'`. Some pixelfx effects adapt Sprite Fusion's open-source pixel art VFX by Hugo Duprez, also MIT.

```
MIT License

Copyright (c) 2026 Patch
Copyright (c) 2026 Hugo Duprez

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
