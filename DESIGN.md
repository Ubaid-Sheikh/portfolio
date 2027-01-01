# Design

> A live, shared whiteboard. I build software that people use together in real time, so the site behaves like it.

## 1. Visual Theme & Atmosphere

**Style**: white board with dots, app windows, named cursors, selection frames.
**Keywords**: modern, clear, live, precise
**Tone**: plain and friendly. Simple English, short sentences.

**Interaction tier**: L3 in the home hero, L1 everywhere else
**Dependencies**: framer-motion, Lenis (smooth wheel), Canvas 2D for the dots. No WebGL.

## 2. Color Palette & Roles

Chosen by the owner. Stored as RGB triplets in `src/index.css`, used through Tailwind (`bg-navy`, `text-teal/50`).

**The same in both themes**, for filled blocks with white text:

| Token | Hex | Use |
|---|---|---|
| `--navy` | #1E3A5F | Code ground, footer, chosen dock icon |
| `--teal` | #0F766E | Open to Work, colored sections, sent messages |
| `--white` | #FFFFFF | Text and buttons on navy and teal |

**Change with the theme:**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ink` | #1E3A5F | #E8EEF6 | Name, headings, outlines |
| `--teal-ink` | #0F766E | #5ECDC0 | Job titles, links, thin lines, selection |
| `--charcoal` | #1F2937 | #D3DCE8 | Body text |
| `--slate` | #4B5563 | #A0B0C5 | Dates, places, notes, icons |
| `--line` | #E5E7EB | #273850 | Lines and quiet grounds |
| `--paper` | #FFFFFF | #0C1625 | Page background |
| `--panel` | #FFFFFF | #142236 | Windows, cards, fields, dock |
| `--error` | #B42318 | #FF9E92 | Form errors only |

So `text-ink` and `bg-navy`, never `text-navy`, unless the ground is white in both themes. The main button turns light in the dark theme. Light is the default, and a choice is remembered (`next-themes`, plus a small script in `index.html` that stops a white flash).

Two light tints of blue and teal are allowed for code on navy, in `Code.tsx` only.

## 3. Typography Rules

- **Funnel Display Variable** for the name and headings, 600 to 650, tight spacing.
- **Funnel Sans Variable** for reading and controls.
- **Geist Mono Variable** for code only.

All self-hosted with Fontsource. Sizes are the classes `.display-xl`, `.display-lg`, `.display-md`, `.display-sm` and `.lead`. Body lines stay under 70 characters.

## 4. Component Stylings

- **Dock** (`Dock.tsx`): the only navigation. A floating toolbar, down the left side from 1024px and along the bottom below that. The navy tile slides to the current page. Small thin icons only, no labels. The name slides out on hover or keyboard focus.
- **Top bar** (`TopBar.tsx`): top of every page. WhatsApp, Instagram, LinkedIn, GitHub and the theme button on the left, the teal Open to Work tag on the right. It is not a header: no background, no page links, and it scrolls away.
- **Quick menu** (`CommandMenu.tsx`): Opened by the search icon, Ctrl K or Cmd K. Pages, projects, links, copy email.
- **Buttons**: `.btn-navy` main, `.btn-line` second, `.btn-white` on dark. All have hover, press, focus and disabled states.
- **Footer** (`Footer.tsx`): navy. The page (`.sheet`) lifts off it like a curtain on wide screens. Link columns, local time, and the name in giant letters that get heavier near the pointer (`BigName.tsx`).
- **Contact chat** (`components/contact/`): the form is a chat window that asks four questions, one at a time. An answer can be changed by clicking it. On wide screens the email I will get fills in beside it (`Draft.tsx`) and flies off when it is sent. Under it, one row with WhatsApp, Instagram, phone and email (`Channels.tsx`).
- **Favicon** (`public/favicon.svg`): a terminal prompt on navy, lighter on dark browsers. `favicon.ico` and `apple-touch-icon.png` are copies for older browsers and phones.
- **Frame** (`Frame.tsx`): selection box with four handles. One on each page, around the title.
- **Window** (`Window.tsx`): app window for illustrations, light or dark.
- **Project card** (`.spot`): the border lights up around the cursor.
- **Key** (`.key`): a tool as a keyboard key. Pressed means used.

## 5. Layout Principles

- `.shell`: 1360px wide with fluid gutters. `.section`: fluid space above and below.
- Text is left aligned.
- Projects sit in a 7/5 then 5/7 grid, so cards are never all the same.
- Content keeps clear of the dock: 104px on the left on wide screens, space under the footer on small ones.

## 6. Depth & Elevation

Only things that float have a shadow: windows, illustrations and the dock (`.lifted`). Keys have a solid edge. Everything else is flat.

## 7. Animation & Interaction

- **Hero**: my cursor arrives once, answers a message and selects my name. Then it stops, clear of the windows. Visitors can drag both windows.
- **Dots**: swell around the pointer. Nothing runs while the pointer is still.
- **Visitor's cursor**: sits exactly on the real pointer and names what it can do through `data-cursor`. Mouse only. Text fields keep the normal cursor.
- **Scrolling** (`lib/scroll.ts`): the wheel glides with Lenis. It shares one frame loop with framer-motion.
- **On scroll** (`components/motion/`): `Rise` lifts heading words, `float` brings in cards, `Unfold` opens the colored sections, pictures drift inside project cards. Only transform, opacity and clip-path move.
- **Experience**: the line fills in while reading.
- **Contact**: typing dots before each question, and the draft leaves the board once the message is really sent.
- **Theme change**: the new theme opens as a circle from the button (`lib/theme.ts`).
- **Intro**: a frame is drawn around the name, once per visit, about one second.
- **Reduced motion**: normal scrolling and cursor, no intro, finished hero.

## 8. Do's and Don'ts

- Do show real software: windows, code, messages, systems.
- Do explain every technical part in words anyone knows.
- Do say that project pictures are illustrations.
- Don't add a top header.
- Don't add colors outside the palette.
- Don't make the custom cursor lag behind the pointer.
- Don't use objects that have nothing to do with software.
- Don't add scroll effects other than Rise, float, Unfold and the picture drift.
- Don't use capitals for labels, or small labels above headings.
- Don't show example data as if it were real.

## 9. Responsive Behavior

- **1024px and up**: hero windows beside the text, code window in page headers.
- **768px to 1023px**: hero windows below the text, one column.
- Touch targets are at least 40px wide and 44px high. Checked from 320px to 1920px.
