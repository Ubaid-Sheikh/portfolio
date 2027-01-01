# DESIGN.md

> One message, sent through a real system. The site shows how Ubaidullah's software works, instead of saying it does.

Reference: aerukart.com. Taken from it: dark immersive ground, large light sweeps, a 3D object that reacts to scroll, two-line headings with a contrast between the lines. Changed on purpose: palette, typeface, subject of the 3D scene, navigation, project layout, light mid-section, no grid lines, no side icons, no giant footer wordmark.

## 1. Visual Theme & Atmosphere

**Style**: Link lights. Colours come from the two LEDs on a network port: green for "connected", amber for "data is moving".
**Keywords**: connected, calm, deep, precise, warm signal, physical
**Tone**: confident and plain, NOT hacker-terminal, NOT neon
**Feel**: a quiet server room at night with one light blinking because someone just sent you a message.

**Interaction tier**: L3 for the home journey, L1 everywhere else
**Dependencies**: three.js (one scene, lazy loaded), framer-motion (existing), CSS

## 2. Color Palette & Roles

Tokens are RGB triplets in `src/index.css`, exposed in Tailwind as `ink`, `pine`, `jade`, `link`, `signal`, `frost`, `mist`, `moss`.

| Token | Hex | Role |
|---|---|---|
| `--ink` | #03130F | Deepest ground, text on amber |
| `--pine` | #062A22 | Panels on dark, text on light |
| `--jade` | #0F6B58 | Light sweeps, panel gradients |
| `--link` | #5FE3B5 | "Connected": active state, links on dark |
| `--signal` | #FFB53E | "Data moving": the message, primary action, focus |
| `--frost` | #E3EFE8 | Light ground, text on dark |
| `--mist` | #A3C2B6 | Secondary text on dark |
| `--moss` | #3C5E54 | Secondary text on light |

- No hex values in components. Only token classes, or `getComputedStyle` in the 3D scene.
- Amber means a message or an action. Never decoration.
- Secondary text keeps at least 4.5:1 contrast on its ground.

## 3. Typography Rules

One family, self-hosted: **Mona Sans Variable** (`@fontsource-variable/mona-sans/wdth.css`), fallback `system-ui, sans-serif`. Its width axis (75 to 125) is the voice: the first line of a heading is wide, the second is narrow, like a signal spreading and being compressed.

| Role | Size | Weight | Width | Line height |
|---|---|---|---|---|
| Hero H1 | clamp(2.6rem, 6.6vw, 6.25rem) | 750 / 500 | 120 / 78 | 0.98 |
| Section H2 | clamp(2.1rem, 4.6vw, 4.25rem) | 700 / 500 | 118 / 78 | 1.02 |
| H3 | clamp(1.5rem, 2.4vw, 2.25rem) | 650 | 105 | 1.15 |
| Lead | clamp(1.06rem, 1.3vw, 1.25rem) | 400 | 100 | 1.6 |
| Body | 1rem | 400 | 100 | 1.65 |
| Small | 0.875rem | 500 | 100 | 1.5 |

- Sentence case everywhere. No all-caps labels, no letter-spaced eyebrows.
- No gradient text, no text shadow.
- Lines stay under 70 characters.
- Never use: Inter, JetBrains Mono, any serif italic (that is the reference's signature).

## 4. Component Stylings

See `.btn`, `.btn-signal`, `.btn-quiet`, `.underlined`, `.chip`, `.field`, `.panel` in `src/index.css`. Each defines default, hover, active, focus-visible and disabled.

- Buttons: 10px radius, 48px minimum height.
- Panels: 28px radius on desktop, 20px on mobile.
- Focus: 3px amber outline on dark, pine outline on light, 3px offset.

## 5. Layout Principles

- Container 1320px, gutter `clamp(20px, 4vw, 56px)`.
- Section padding `clamp(88px, 12vw, 176px)`.
- Everything is left aligned. The journey keeps text left and the scene right; on phones the scene sits above the text.
- Ground changes once: dark (hero, journey, work), light (experience, tools, about), dark (contact).

## 6. Depth & Elevation

Depth comes from light, not from shadows. Panels are lit by a radial jade sweep. Only stacked project panels cast a shadow, because they really overlap.

## 7. Animation & Interaction

- **Journey**: sticky canvas, camera position follows scroll through five stops. Text is normal page content, so it works without WebGL.
- **Send a message**: the hero button launches one packet through the system and the status line names each stop.
- **Heading width**: a heading's first line opens from narrow to wide once, when it enters the screen.
- **Project stack**: panels stick and overlap with CSS `position: sticky`.
- **Tool finder**: choosing a project lights up the tools it used.
- **Loader**: the name opens from narrow to wide, under one second, once per visit.
- **Reduced motion**: the camera stays on the overview, no ambient packets, no heading or loader animation, no sticky stack.

## 8. Do's and Don'ts

Do
- Use only facts from the resume.
- Say project art is an illustration, because the real products belong to clients.
- Keep one WebGL scene, paused when off screen.
- Keep text readable over the scene with a scrim.
- Give every control hover, focus and active states.

Don't
- ❌ Add statistics, ratings or skill levels that the resume does not support.
- ❌ Call Ubaidullah an iOS developer. The two iOS apps are projects.
- ❌ Use blue light sweeps, chrome logos or italic serif accents from the reference.
- ❌ Fade up every section on scroll.
- ❌ Use amber for decoration.
- ❌ Use monospace type for labels.
- ❌ Add fake page loaders between routes.
- ❌ Animate blur, or put backdrop blur on large areas.

## 9. Responsive Behavior

| Name | Width | Changes |
|---|---|---|
| Desktop | ≥ 1024px | Scene right of text, sticky project stack |
| Tablet | 640 to 1023px | Scene above text, panels in normal flow |
| Phone | < 640px | Single column, menu in a sheet, pixel ratio capped |

Touch targets are at least 44px. Nothing scrolls sideways at 320px.
