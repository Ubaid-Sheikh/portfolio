# DESIGN.md

> Full stack, from button to database. The site shows the layers of a real app, and each one in turn.

Reference: aerukart.com. Taken from it: dark immersive ground, a 3D object that reacts to scroll, large light falling across the page. Changed on purpose: palette, typefaces, subject of the 3D scene, project layout, light sections.

## 1. Visual Theme & Atmosphere

**Style**: software, shown as software. App windows, code, events, a queue and a table, dressed in midnight blue and soft gold.
**Keywords**: clear, precise, calm, polished
**Tone**: confident and plain. Simple English, short sentences.

**Interaction tier**: L3 for the home stack, L1 everywhere else
**Dependencies**: CSS 3D, framer-motion (intro only), Canvas 2D for line patterns. No WebGL.

## 2. Color Palette & Roles

Tokens are RGB triplets in `src/index.css`, exposed in Tailwind under the same names.

| Token | Hex | Role |
|---|---|---|
| `--midnight` | #0B1128 | Main ground, text on gold |
| `--navy` | #141D42 | Raised ground, text on light |
| `--sapphire` | #2E448C | Light on dark grounds, selected rows |
| `--gold` | #DEC090 | Actions, fine lines, small labels on dark |
| `--gilt` | #F6E6CA | Highlights on gold, hover |
| `--bronze` | #7A5828 | Gold's stand-in on light grounds |
| `--porcelain` | #EDEFF5 | Light ground, text on dark |
| `--haze` | #AEB7D4 | Secondary text on dark |
| `--steel` | #4A5478 | Secondary text on light |
| `--ruby` | #E4687C | Blocked attacks, hang up |
| `--sky` | #8EAAFF | Keywords in code |

- No hex values in components.
- Gold is used thin: lines, one button, small text. Never a large flat area.
- Text keeps at least 4.5:1 contrast on its ground.

## 3. Typography Rules

All self-hosted through Fontsource.

- **Italiana** for display: thin, flared and elegant. One weight, so a hairline `-webkit-text-stroke` keeps it firm at smaller sizes. Never below 1.45rem.
- **Hanken Grotesk Variable** for reading and controls.
- **Geist Mono Variable** for code and event names only.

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
- Left aligned. On wide screens the stack is on the right, on narrow screens above the text.
- Work: the list of names stays in place while the projects scroll past.
- Grounds: midnight, porcelain, navy, porcelain, midnight.

## 6. Depth & Elevation

Windows really overlap, so they cast a shadow. Layers further back get darker. Other surfaces are flat, except the education card.

## 7. Animation & Interaction

- **Home stack**: five windows, one for each layer of a full stack app. Scrolling lifts the front one away and brings the next forward. It leans toward the mouse. Nothing runs while nothing moves.
- **Page headers**: the page in a few lines of real TypeScript, filled from `src/data/portfolio.ts`.
- **Line patterns**: each draws itself once behind a project or the contact section.
- **Page title**: lines rise once on load. Nothing else fades in on scroll.
- **Tool finder**: choosing a project lights up the tools it used.
- **Intro**: `<Ubaidullah />` is typed, once per visit, 1.25 seconds.
- **Reduced motion**: no intro, no leaning, patterns appear at once, the stack jumps between layers.

## 8. Do's and Don'ts

Do
- Use only facts from the resume.
- Say project art is an illustration, because the real products belong to clients.
- Explain each layer in words anyone knows.
- Keep text on firm ground, never on top of the windows.

Don't
- ❌ Add statistics, ratings or skill levels that the resume does not support.
- ❌ Call Ubaidullah an iOS developer. The two iOS apps are projects.
- ❌ Use objects that have nothing to do with software, such as watches or machines.
- ❌ Use Italiana for body text, buttons or code.
- ❌ Fill large areas with gold.
- ❌ Fade up every section on scroll.
- ❌ Show illustrated messages or data as if they were real.

## 9. Responsive Behavior

| Name | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Stack right of text, project list stays in place, code window in page headers |
| Tablet | 640 to 1023px | Stack above text, single column |
| Phone | < 640px | Menu in a sheet, smaller copy on short screens |

Touch targets are at least 44px. Nothing scrolls sideways at 320px.
