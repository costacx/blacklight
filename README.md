# Blacklight

**A blacklight theatre skill for AI agents.** A black stage, fluorescent paint and an ultraviolet lamp. What has no paint does not exist, so puppets float, lose their head, juggle it and put it on again. A torch finds things in the dark, and a pot of paint makes the words appear. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="An ultraviolet torch finds the head of a robot in the dark. Its pieces fly in, it juggles, sneezes and falls apart, rides a wheel and throws paint that shows the signature"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A torch looks round a black theatre and finds a head. The lamp goes on, and the rest of the robot flies in, piece by piece. It juggles five balls while a fish goes by, and sneezes so hard that it falls apart. In the second row it puts itself together, rides a big wheel with ribbons, and throws a pot of paint at the wall that nobody had seen. The words were there.

## Install

```bash
npx skills add costacx/blacklight
```

Or copy `skills/blacklight/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the blacklight skill. Vertical 10-second blacklight video: a torch finds a pink ball, it rolls through the dark, and ten green pins jump, dance and make our name. No prices.

> Use the blacklight skill. Two gloves and a hat meet in the dark and become a character. They play hide and seek with a yellow moon.

More prompts, and a step-by-step guide, in the [mini manual](skills/blacklight/MANUAL.md).

## What it does

- **Fluorescent paint** in eight colours, with dots, stripes, rings, checks or your own pattern.
- **An ultraviolet lamp:** a torch that finds things, or the light of the whole theatre.
- **Pieces that float** by themselves, because nobody sees the people in black.
- **Gloves with fingers,** ropes, ribbons, balls, boxes and wheels.
- **Splashes of paint** with their drips, and words that were hidden.
- **Black velvet,** that hides what is behind it.
- **A halo** round everything that shines.
- **MP4 export** in any size, with plucked strings, a whistle and knocks.

## Frames

| | | |
|---|---|---|
| ![The robot juggles, and a fish goes by](media/frame-1.jpg) | ![It rides a wheel with three ribbons](media/frame-2.jpg) | ![The paint has shown the signature](media/frame-3.jpg) |

## A second example

![Five frames of a pink octopus that plays four drums in the dark](media/example-2.jpg)

An octopus plays four drums under the ultraviolet light: eight ropes, one ball and two eyes. The scene is in [`examples/octopus.js`](skills/blacklight/examples/octopus.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/blacklight/scripts/requirements.txt
python3 skills/blacklight/scripts/capture.py skills/blacklight/assets sheet   # contact sheet
python3 skills/blacklight/scripts/capture.py skills/blacklight/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/blacklight/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for three.js, the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
