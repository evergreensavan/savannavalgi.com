# Photos

All site photos live here. The site picks them up automatically — no rebuild
needed. Drop a new file with the same name and it replaces the old one.

If a file is missing, the component falls back to a tasteful gradient
placeholder, so the site never looks broken.

---

## Currently in place

| File                              | Used in                                                              |
| --------------------------------- | -------------------------------------------------------------------- |
| `savan-portrait.jpg`              | Hero portrait (right side, 4:5) **and** final story beat             |
| `savan-meditating.jpg`            | Story beat — *January 2019, Meditation*                              |
| `savan-stage.jpg`                 | Story beat — *Pre-2019, the engineer who looked fine* (HPE 2020)     |
| `savan-surf.jpg`                  | Story beat — *2017–2020, Solo trips* (1/3 — surfing Mahabalipuram)   |
| `savan-solo-travel.jpg`           | Story beat — *2017–2020, Solo trips* (2/3 — Gandikota canyon)        |
| `savan-kedarkanth.jpg`            | Story beat — *2017–2020, Solo trips* (3/3 — Kedarkanth peak)         |
| `savan-kungfu.jpg`                | Story beat — *2017–2021, Edges* (1/3 — yellow-belt grading)          |
| `savan-devils-circuit.jpg`        | Story beat — *2017–2021, Edges* (2/3 — Devil's Circuit obstacle)     |
| `savan-kayak.jpg`                 | Story beat — *2017–2021, Edges* (3/3 — whitewater kayaking)          |
| `savan-comedy-abhishek.jpg`       | Story beat — *2020–22, stand-up* (1/2 — with Abhishek Upamanyu)      |
| `savan-comedy-bassi.jpg`          | Story beat — *2020–22, stand-up* (2/2 — with Anubhav Singh Bassi)    |
| `spaces/open-mic.jpg`             | Spaces card — Open Mic & Meetup, **and** story beat *Open mics*      |
| `spaces/human-connections.jpg`    | Spaces card — Human Connections                                      |
| `spaces/trek-connect.jpg`         | Spaces card — Trek & Connect                                         |

---

## Inline videos

The story arc also embeds Instagram reels directly. Add new ones in
`src/lib/content.ts` under `VIDEO_EMBEDS`, then reference from the beat
with `video: { embedUrl, href, caption }`.

| Beat                              | Reel                                                       |
| --------------------------------- | ---------------------------------------------------------- |
| *After the breakup — 100 days of running* | `https://www.instagram.com/reel/DVSus4ik5Cl/`     |

---

## Aspect ratios

- `savan-portrait.jpg` → **4:5 portrait** (works best in the hero card)
- All `savan-*.jpg` story photos → ideally **4:5 portrait or square** (the
  story container is 4:5 portrait, `object-cover` center-crops the rest)
- `spaces/*.jpg` → any aspect; card's `object-cover` center-crops to 4:3

---

## How it works under the hood

All paths are configured once in `src/lib/content.ts` under the `IMAGES`
object. The `STORY.beats[].images` array references those keys. To add a new
image slot or change a path, edit `IMAGES` and reference the new key from the
relevant beat or component.

Each image has a built-in `onError` handler that hides the broken `<img>` so
the gradient placeholder underneath stays visible — meaning the site never
looks broken even with zero photos in place.

For 3-image story beats, `MyStory.tsx` renders a cascading Polaroid layout
(`StoryImages` → 3-image branch). For 2-image beats it uses a tilted 2-up
collage. For 1-image beats it uses a single full-bleed figure. For beats
with `video`, it embeds the IG reel inline (9:16 aspect).
