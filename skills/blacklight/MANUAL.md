# Mini manual

## 1. Make your first number

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/octopus.js`:

```js
import { run, ease, ramp, pop, sway, mix } from './stage.js';
import { paint, lamp, put, group, ball, stick, tube, cone, hoop, rope, letters, show, BLUE, PINK, ORANGE, GREEN, YELLOW, VIOLET, TEAL } from './glow.js';
const { sin, cos, PI, max } = Math;

// 1. an octopus made of a ball, two eyes and eight ropes
const octo = group(0, 0.6, 0), head = ball(1.35, paint(PINK, { pattern: 'dots', second: ORANGE, many: 7 }), 0, 0.6, 0, octo); head.scale.set(1, 1.15, 0.9);
const eyes = [-1, 1].map((s) => { const e = group(s * 0.48, 0.45, 1.12, octo); ball(0.32, paint(YELLOW, { bright: 1.3 }), 0, 0, 0, e).scale.z = 0.5; ball(0.13, '#08080e', 0, 0, 0.15, e); return e; }), arms = Array.from({ length: 8 }, (_, i) => rope(40, 0.17, paint(i % 2 ? PINK : VIOLET, { pattern: 'stripes', second: ORANGE, many: 4 }), octo));
// 2. what it plays: four drums, and a stick in each front arm
const drums = [[-1.8, TEAL], [-0.6, GREEN], [0.6, YELLOW], [1.8, ORANGE]].map(([x, c]) => { const g = group(x, -2.9, 1.4); tube(0.52, 0.42, 0.9, paint(BLUE, { pattern: 'check', second: c, many: 6 }), 0, 0, 0, g); tube(0.55, 0.55, 0.07, paint(c, { bright: 1.3 }), 0, 0.48, 0, g); return g; });
const bubbles = Array.from({ length: 12 }, (_, i) => hoop(0.1 + 0.05 * (i % 4), 0.025, TEAL)), sign = letters('BOOM', 1.1, [PINK, YELLOW, TEAL, ORANGE], 0, 3.9, -1), B = 0.25;

// 3. the lamp opens like a flower, and the band begins
function act(t, studio) {
  lamp(0, mix(-2.9, 0, ease(ramp(t, 0.3, 0.8))), mix(1.0, 99, ease(ramp(t, 0.75, 0.6)) ** 3), ramp(t, 0.1, 0.15)); const n = Math.floor(max(0, t - 1) / B), hit = (t - 1) % B / B, who = [0, 2, 1, 3, 0, 3, 2, 1][n % 8], on = t > 1;
  drums.forEach((d, i) => { const k = on && i === who ? (1 - hit) ** 2 : 0; d.scale.set(1 + 0.12 * k, 1 - 0.22 * k, 1 + 0.12 * k); }); octo.position.y = 0.6 + 0.16 * sin(t * PI / B); octo.rotation.z = 0.08 * sin(t * PI / B / 2); head.scale.y = 1.15 + 0.06 * sin(t * PI / B * 2); eyes.forEach((e) => { e.scale.y = t % 1.7 < 0.1 ? 0.1 : 1; e.position.x = Math.sign(e.position.x) * 0.48 + 0.1 * (who - 1.5); });
  arms.forEach((a, i) => { const s = i < 4 ? -1 : 1, j = i % 4, front = j === 0, w = i ? drums[who < 2 ? who : 1] : null, target = s < 0 ? (who < 2 ? who : 0) : (who > 1 ? who : 3), busy = on && (s < 0 ? who < 2 : who > 1), x1 = front ? drums[target].position.x : s * (1.2 + j * 0.75), y1 = front ? -2.55 - octo.position.y + (busy ? 1.4 * Math.abs(hit - 0.12) : 1.2) : -1.6 - 0.35 * j + 0.5 * sin(t * 4 + j * 1.3 + i); a.move([[s * 0.35 * (j + 1) * 0.6, -0.5, front ? 0.7 : 0], [s * (0.9 + j * 0.3), -1.1 + 0.2 * sin(t * 5 + i), front ? 1 : 0.2], [(s * (1.1 + j * 0.45) + x1) / 2, (y1 - 0.8) / 2 - 0.1, front ? 1.3 : 0.2], [x1, y1, front ? 1.4 : 0.3]]); });
  bubbles.forEach((b, i) => { const k = (t * 0.4 + i * 0.31) % 1; b.position.set((i * 1.7) % 5.6 - 2.8 + 0.2 * sin(t * 3 + i), -4.8 + 10 * k, -1); }); show(sign, pop(t, 2.9, 0.35) * 0.95 * (1 + 0.05 * (1 - hit))); studio.shot = { at: [1.2 * sway(t, 5), 0, 16], to: [0, 0, 0], lens: 34 };
}
run({ act, dur: 5, sounds: [[0.1, 'tick', 0.7], ...Array.from({ length: 16 }, (_, n) => [1 + n * B, ['drum', 'tap', 'pop', 'clap'][[0, 2, 1, 3, 0, 3, 2, 1][n % 8]], 0.8]), ...[45, 48, 52, 57, 55, 52, 48, 45].map((k, i) => [1 + i * 0.5, 'pluck', 0.6, k]), [2.9, 'bell', 0.5]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.35 0.9 1.6 2.6 4.5`. Render it: `python3 scripts/capture.py FOLDER video`.

**y goes up, x to the right and z comes to the camera.** From 17 units away, the picture is about 6 units wide and 10 tall, with (0, 0) in the middle. Angles are in radians, as in three.js.

## 2. The tools

| Tool | What it does |
|---|---|
| `paint(color, {pattern, second, many, bright})` | fluorescent paint. `pattern`: `'dots'` `'stripes'` `'rings'` `'check'` `'spiral'` or your own drawing |
| `lamp(x, y, wide, k)` | where the ultraviolet light is, how wide and how strong |
| `ball(r, paint, x, y, z, parent)` `stick(r, h, …)` `tube(top, foot, h, …)` `cone(r, h, …)` `hoop(r, thick, …)` | simple shapes, already in their place |
| `pillow(w, h, d, corner, paint, x, y, z, parent)` | a box with round edges |
| `glove(paint, side, x, y, z, parent)` | a hand. `.fist(k)` closes it |
| `rope(n, r, paint, parent)` | a rope. `.move([[x, y, z], …])` gives it its shape in each picture |
| `letters(text, h, colors, x, y, z, parent, {edge})` | painted words |
| `splat(color, r, seed, x, y, z)` | a splash. `.grow(k)` makes it arrive |
| `show(thing, k)` | from nothing, 0, to its size, 1 |
| `put(thing, x, y, z, parent)` `group(x, y, z, parent)` | places a thing, or an empty group |
| `VELVET` | black cloth: a material that hides what is behind |

**Colours:** `BLUE` `PINK` `ORANGE` `GREEN` `YELLOW` `WHITE` `VIOLET` `TEAL`

**Camera and halo:** `studio.shot = { at: [0, 0, 17], to: [0, 0, 0], lens: 34 }` and `studio.halo = 1`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A torch that finds something

```js
const x = mix(-3, 0, ease(ramp(t, 0.3, 1.2)));
if (t < 2) lamp(x, 1, 1.2, 1);          // a small circle that travels
else lamp(0, 0, 99, 1);                 // the lamp of the theatre
```

Things that wait in the dark are already in their place. The torch only lets us see them.

## 4. A piece that goes away and comes back wrong

```js
const gone = ease(ramp(t, 3, 0.25)) * (1 - ease(ramp(t, 4, 0.5)));   // 0, 1 and 0 again
head.position.y = 1.8 + 2.5 * gone;
head.rotation.z = 8 * gone + Math.PI * (t > 4 ? 1 - ease(ramp(t, 4.8, 0.25)) : 0);   // upside down, until somebody turns it
```

## 5. The sounds

Each sound is `[second, type, volume, more]`: `pluck` and `whistle` with their note, `tick` for the switch, `pop` when a piece arrives, `whoosh`, `clap`, `drum`, `splash` for the paint, `scratch`, `blip`, `bell`. Note 69 is an A. Leave silence before a trick.

## Prompts to copy

**A bowling alley**
> Use the blacklight skill. Vertical 10-second blacklight video: a torch finds a pink ball, it rolls through the dark, and ten green pins jump, dance and make our name. No prices.

**A children's theatre**
> Use the blacklight skill. Two gloves and a hat meet in the dark and become a character. They play hide and seek with a yellow moon.

**A dentist for children**
> Use the blacklight skill. A toothbrush and seven teeth do a dance in fluorescent colours. At the end the teeth are a smile.

**A party**
> Use the blacklight skill. Invisible hands paint the words "Friday, eleven" on a black wall, one colour for each letter, with splashes on the beat.

**A still**
> Use the blacklight skill. One vertical blacklight picture: a big orange fish with an umbrella, and small blue bubbles. No words.

To correct a result, name the piece and the change: "the hat in green", "slower when it comes back", "the torch smaller", "less halo".

## If it does not look right

| You see | Do this |
|---|---|
| A thing cannot be seen|The lamp does not reach it. For all the theatre use `lamp(0, 0, 99, 1)` |
| Two things look like one|Give them colours that are far away: pink and green, blue and orange |
| It looks flat|Less `bright`, and let it turn: the light is on the left |
| The black is grey|Something big and dark is painted. Use `VELVET` |
| The halo hides the face|`studio.halo = 0.5`, or a black screen behind the eyes |
| The words are lost in the splashes|Make the splashes paler when the words arrive: `splash.material.opacity = 0.2` |
