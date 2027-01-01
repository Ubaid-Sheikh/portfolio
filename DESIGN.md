# DESIGN.md

> A fine watch, opened. Most of the work is where you don't see it, and it never stops.

Reference: aerukart.com. Taken from it: dark immersive ground, a 3D object that reacts to scroll, large light falling across the page. Changed on purpose: palette, typefaces, subject of the 3D scene, project layout, engraved patterns, light sections.

## 1. Visual Theme & Atmosphere

**Style**: watchmaking. A skeleton watch stands for the software: dial, hands, gears, escapement and springs are the interface, live updates, services, queue and data.
**Keywords**: precise, quiet, engraved, polished, midnight
**Tone**: confident and plain. Simple English, short sentences.
**Second idea**: guilloché, the line engraving on watch dials and banknotes. It was invented to stop copying, which fits a cyber security degree.

**Interaction tier**: L3 for the home watch, L1 everywhere else
**Dependencies**: three.js (one scene, lazy loaded), framer-motion (intro only), Canvas 2D, CSS

## 2. Color Palette & Roles

Tokens are RGB triplets in `src/index.css`, exposed in Tailwind under the same names.

| Token | Hex | Role |
|---|---|---|
| `--midnight` | #0B1128 | Main ground, text on gold |
| `--navy` | #141D42 | Raised ground, text on light |
| `--sapphire` | #2E448C | Light on dark grounds, the watch dial |
| `--gold` | #DEC090 | Actions, engraving, small labels on dark |
| `--gilt` | #F6E6CA | Highlights on gold, hover |
| `--bronze` | #7A5828 | Gold's stand-in on light grounds |
| `--porcelain` | #EDEFF5 | Light ground, text on dark |
| `--haze` | #AEB7D4 | Secondary text on dark |
| `--steel` | #4A5478 | Secondary text on light |
| `--ruby` | #E4687C | Watch jewels, blocked attacks, hang up |

- No hex values in components. The 3D scene reads the tokens; only metal and jewel finishes are set there.
- Gold is a metal, used thin: lines, one button, small text. Never a large flat area.
- Text keeps at least 4.5:1 contrast on its ground.

## 3. Typography Rules

Both self-hosted through Fontsource.

- **Italiana** for display: thin and flared like lettering on a dial. One weight, so a hairline `-webkit-text-stroke` keeps it firm at smaller sizes. Never below 1.45rem.
- **Hanken Grotesk Variable** for everything else.

| Role | Class | Size | Line height |
|---|---|---|---|
| Page title | `.display-xl` | clamp(3rem, 7.5vw, 7.75rem) | 0.98 |
| Section title | `.display-lg` | clamp(2.5rem, 5.4vw, 5.5rem) | 1.03 |
| Item title | `.display-md` | clamp(2rem, 3.2vw, 3.1rem) | 1.1 |
| Small title | `.display-sm` | clamp(1.6rem, 2vw, 2rem) | 1.18 |
| Lead | `.lead` | clamp(1.0625rem, 1.25vw, 1.25rem) | 1.65 |
| Body | | 1rem | 1.65 |

- Sentence case everywhere. No all-caps labels, no single accented word in a title.
- No gradient text, no text shadow.

## 4. Component Stylings

`.btn`, `.btn-gold`, `.btn-quiet`, `.btn-navy`, `.underlined`, `.chip` and `.field` in `src/index.css` define default, hover, active, focus-visible and disabled.

- Controls are pills, 44px tall or more. Plates have a 14px radius.
- Form fields are a single line, like a form on good paper.
- Focus: 2px gold on dark, sapphire on light.

## 5. Layout Principles

- Container 1400px, gutter `clamp(20px, 4.4vw, 72px)`, section padding `clamp(96px, 13vw, 200px)`.
- Left aligned. On wide screens the watch is on the right, on narrow screens above the text.
- Work: the list of names stays in place while the projects scroll past.
- Grounds: midnight, porcelain, navy, porcelain, midnight.

## 6. Depth & Elevation

Depth comes from light on metal and from real shadows between the watch parts. Flat surfaces have no shadow, except project windows and the education card, which lie on top of something.

## 7. Animation & Interaction

- **Watch**: assembles once on arrival, opens on scroll, one part per screen, closes again. It shows the visitor's real local time. It leans toward the mouse.
- **Engravings**: each draws itself once, when first seen. Every project has its own pattern.
- **Page title**: lines rise once on load. Nothing else fades in on scroll.
- **Tools dial**: choosing a project turns each ring to a tool it used.
- **Intro**: a rosette engraves itself around the name, once per visit, 1.5 seconds. The 3D scene is built only after the drawing ends.
- **Performance**: one WebGL scene, paused off screen, lowers its own quality on slow devices.
- **Reduced motion**: no intro, no turning parts, no leaning, engravings appear at once, the watch jumps between stops.

## 8. Do's and Don'ts

Do
- Use only facts from the resume.
- Say project art is an illustration, because the real products belong to clients.
- Explain a watch part in words anyone knows.
- Keep text on firm ground, never on top of the watch.

Don't
- ❌ Add statistics, ratings or skill levels that the resume does not support.
- ❌ Call Ubaidullah an iOS developer. The two iOS apps are projects.
- ❌ Put a brand name or logo on the watch.
- ❌ Use Italiana for body text or buttons.
- ❌ Fill large areas with gold.
- ❌ Fade up every section on scroll.
- ❌ Add a second WebGL scene.

## 9. Responsive Behavior

| Name | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Watch right of text, project list stays in place, tools dial shown |
| Tablet | 640 to 1023px | Watch above text, single column |
| Phone | < 640px | Menu in a sheet, tools as a list, smaller copy on short screens |

Touch targets are at least 44px. Nothing scrolls sideways at 320px.
