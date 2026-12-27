---
name: blacklight
description: >-
  Builds blacklight theatre animations and videos in code with three.js: fluorescent puppets, gloves, props and painted
  words that float on a pure black stage under ultraviolet light, a UV torch that reveals things, and splashes of glowing
  paint, exported as MP4 (vertical 9:16 or any size). Use when something should look like black light theatre, UV or
  neon paint, glow in the dark or a fluorescent puppet show, or when the user asks for luz negra or teatro negro. Not
  for neon signs, cyberpunk cities, shadow puppets, or low light photography.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Blacklight

In this theatre **the dark is the actor that does the work**. Things fly because you do not see who carries them. `assets/glow.js` has the paint and the lamp, `assets/stage.js` the clock and the halo, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Pure black.** No walls, no floor, no fog. What is not painted is not there.
2. **Separate the pieces.** Hands without arms and heads without necks are the joke.
3. **One trick at a time:** something appears, floats, changes size, breaks or comes back wrong.
4. **Big shapes with a pattern.** Dots and stripes show that a thing turns.
5. **Four or five colours,** and each thing has one that is only its own.
6. **Things have no weight, but they act as if they had it.** A glove that catches a ball goes down a little.
7. **The face looks at what matters,** and the audience looks there too.

## Steps

1. **Choose the character and its pieces,** and three tricks.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Make each piece a group,** and write its home in a list.
4. **Write `act(t, studio)`:** the lamp first, then where each piece is, then the face.
5. **Hide things with `visible`,** and make them arrive from outside, from behind something, or with `show`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/octopus.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **It begins in the dark.** One second with a small light makes everybody look.
- **Pieces arrive one after another,** turning, and stop with a small knock.
- **Hands never stop completely.** People in black breathe.
- **When something breaks,** it is fast. When it comes back, it is slow, and a little wrong.
- **The lamp goes on with two short blinks,** not more.

## Before rendering

- [ ] The background is black, and there is no grey anywhere.
- [ ] You can see each thing by its colour against its neighbour.
- [ ] No piece crosses another by accident.
- [ ] There are no fast flashes of the whole picture.
- [ ] For vertical social video: the words are in the upper third, and nothing important touches the edges.

## Do not

- Add shadows, floors or a room.
- Use brown, grey or pastel. They do not glow.
- Give everything a halo so big that the shape is lost.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
