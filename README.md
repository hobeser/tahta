# Tahta

Classroom tools for the interactive board, in one HTML file. It works offline and needs no account.

**[Open Tahta](https://hobeser.github.io/tahta/)** · [Türkçe](README.tr.md)

![Name picker showing one large name on a green board](docs/pick-en.png)

*Tahta* is Turkish for the classroom board. I'm a primary school teacher, and I wanted these tools on the board without signing pupils up to anything.

## What it does

| Tool | Detail |
| --- | --- |
| **Pick** | Draws a name. Everyone gets a turn before anyone is drawn twice. |
| **Groups** | Makes even groups and keeps the pairs you choose apart. |
| **Timer** | A ring that empties as time runs out, with a sound at the end. |
| **Score** | Points for two to six teams. |
| **Voice** | Shows the agreed voice level: silent, whisper, group talk or one speaker. |
| **Class** | Your class list. Tap a name to mark a pupil absent for the day. |

The tabs sit at the bottom of the screen, where children can reach them on a wall-mounted board.

Languages: English, Turkish, German, Spanish and French.

The board comes in five colours: green, blue, coral, purple and light. Choose one in the Class tab and it stays that way on that computer. A test checks that the text stays readable in each colour.

![The same board in blue, coral, purple, light and green](docs/colours.png)

![Five groups of pupils](docs/groups-en.png)

## Use it offline

1. Download [index.html](https://raw.githubusercontent.com/hobeser/tahta/main/index.html) (right-click, then Save as).
2. Copy it to the classroom computer, for example on a USB stick.
3. Double-click it.

## Pupil names

Names are saved only in the browser you type them into. The page's own security policy blocks every network request, and a test checks that it stays that way. On a shared computer, use **Delete everything on this computer** in the Class tab when you finish.

## Contribute

A corrected translation is the most useful thing you can send. The German, Spanish and French texts have not been checked by native speakers yet. All texts are in the `TEXT` object in `index.html`.

There is nothing to install or build. Run the tests with Node 20 or newer:

```bash
node --test tests/core.test.mjs
```

I build with AI coding tools and test each change before it goes out.

## Licence

[MIT](LICENSE)
