# Web/UI Design: Don'ts (AI tells) & Do's (Apple HIG)

Reference doc for prompting/reviewing AI-generated frontends.
Part 1 = what screams "an LLM made this". Part 2 = Apple's Human Interface Guidelines as the positive rulebook.
Part 3 = where the two actually conflict, because they do.

Sources: New Yorker / Northeast Times coverage of "Claudian sameness", the `avoid-ai-design` skill catalog, Anthropic's "Prompting for frontend aesthetics" cookbook and model prompting guides, Apple HIG (Foundations + Materials: Liquid Glass).

---

## Part 1 — DON'T: the tells

### 1.1 The two distinct slop dialects

There are **two** recognizable defaults, not one. Don't fix one by falling into the other.

**A. Generic SaaS slop** (the classic LLM landing page)
- Purple/indigo → blue gradient on white or near-black
- Gradient `bg-clip-text` headline
- Inter (or Roboto, or the raw system stack) for every single word
- Centered hero → subhead → two buttons → three feature cards → CTA
- shadcn defaults untouched: `zinc`/`slate` palette, default Card/Button
- `rounded-2xl shadow-lg backdrop-blur` on every surface

**B. Claude house style** (newer, and now equally recognizable)
- Beige/cream backgrounds, rusty orange accent
- Large italic serif display type, often highlighted
- Subheadings with wide letter-spacing (tracking)
- Ticker-style horizontally scrolling text bars, cable-news style
- Dashboard mocks made of stacked rounded rectangle outlines, sometimes with a neon glow underneath
- "Tasteful, slightly askew" desaturated primaries, mid-century-modernist-adjacent

The second one is the trap: it *looks* designed, which is why it spread. It resembles Anthropic's own branding, and Anthropic's docs admit the model has a "consistent default house style" that is "persistent".

### 1.2 Tell catalog by category

| Category | Tells |
|:---:|:---:|
| **Typography** | Inter / Roboto / system stack; no display face; no pairing; Space Grotesk used as the "safe interesting font"; italic serif + wide-tracked caps combo |
| **Color** | Purple→blue gradient; gradient text; untouched `zinc`/`slate`; default `blue-600` buttons; timid evenly-spread palettes with no dominant hue; beige+rust |
| **Layout** | Centered everything; hero + 3 cards + CTA template; default page shell; three-tier pricing with the middle one "ringed"; four-column footer; zero asymmetry |
| **Components** | `rounded-2xl shadow-lg` universally; reflexive glassmorphism; icon-in-a-rounded-square; nested rounded-rect dashboard mocks |
| **Spacing** | Uniform `gap-4` / `p-6` everywhere — no spatial hierarchy, no rhythm |
| **Motion** | Either none at all, or the same `fade-in-up` bolted onto every element |
| **Icons** | Worn lucide set: `Sparkles` for AI, `ArrowRight`, `Zap`; emoji as feature bullets |
| **Copy** | "Elevate", "Seamless", "Powerful", "in today's fast-paced world"; arrow glyph welded to every button; "Get Started" |
| **Imagery** | Gradient placeholder blocks; DiceBear avatars; generic stock-photo energy |

### 1.3 Severity

- **P0 — screams AI on sight:** purple→blue gradient, Inter everywhere, centered hero + three cards, untouched shadcn zinc, reflexive glassmorphism, ticker bar + beige/rust.
- **P1 — obvious smell:** `rounded-2xl shadow-lg` on everything, icon-in-rounded-square, emoji bullets, default blue buttons, "Elevate your workflow".
- **P2 — cosmetic:** flat uniform spacing, missing or copy-pasted motion.

Fix P0 and P1 first. P2 is polish.

### 1.4 Why it happens

Anthropic's cookbook states it plainly: models converge toward generic, "on distribution" outputs, and in frontend that produces the slop aesthetic. The statistical center of a corpus full of marketing pages *is* the marketing page. Unguided prompt → the average.

### 1.5 How to prompt out of it

- Name the dimensions individually: typography, color, motion, background, density. Never "make it look nice".
- Name 2–3 references by name (IDE themes, magazine traditions, a specific era) without asking for a clone.
- Explicitly forbid the defaults by name: "no gradients, not Inter, not centered, no card grid".
- Commit to **one** direction with 3–5 defining moves, then iterate with tweaks instead of re-prompting from scratch.
- Put it in a `DESIGN.md` in the repo so it survives context resets.

---

## Part 2 — DO: Apple Human Interface Guidelines

The HIG is guidance, not a component library. Outside SwiftUI/UIKit/AppKit you're recreating it by hand.

### 2.1 The three current principles (introduced with Liquid Glass, WWDC25)

1. **Hierarchy** — controls elevate and distinguish the content beneath them. Content leads; chrome recedes. Hierarchy is dynamic: components prioritize, simplify, or hide based on context.
2. **Harmony** — align with the concentric geometry of the hardware: rounded corners, edge-to-edge displays. Use system fonts and system colors so you inherit the platform's typographic scale.
3. **Consistency** — one design system across watch, phone, tablet, desktop, TV, and spatial.

The older-but-still-valid set underneath: **deference** (UI doesn't compete with content), **clarity** (every element readable and purposeful), **depth** (layering guides attention), plus feedback and user control.

### 2.2 Color

- **Use system/semantic color roles**, not hardcoded hex — `label`, `secondaryLabel`, `systemBackground`, `systemBlue`, `systemGray`…`systemGray6`. They adapt to dark mode and Increase Contrast automatically.
- **Never use the same color for different meanings.** Primary actions (`Save`, `Continue`) blue; destructive (`Delete`) red. Don't mix.
- **Never let color carry meaning alone.** Pair with a text label or a glyph shape. Color blindness, situational attention, high-contrast modes.
- **Links need a non-color indicator** too — an underline.
- Don't pick colors by personal taste; verify contrast. Body text ≥ 4.5:1, large text ≥ 3:1, checked in *both* light and dark mode.

### 2.3 Typography

- SF Pro / `-apple-system` / `system-ui` on Apple platforms — you inherit the scale and the optical sizing.
- **Support Dynamic Type.** Every text element scales across accessibility sizes. Test at the *largest* setting, not the default.
- **Maintain hierarchy at every font size** — primary elements stay near the top even when type is huge.
- **Prefer Regular / Medium / Semibold / Bold.** Avoid Ultralight, Thin, Light — harder to see.

### 2.4 Layout & spacing

- Common practice (not stated in the HIG): 8pt grid, layout margins 16/20, corner radius ~8px for standard controls (larger for concentric containers).
- Essential elements at the top / leading edge — top-to-bottom, leading-to-trailing reading order.
- Adapt to orientation, screen size, resolution, color gamut, split view.
- Touch targets: 44×44pt (the HIG default control size on iOS; its hard minimum is 28×28pt).

### 2.5 Materials (Liquid Glass) — with restraint

- Glass is a **functional layer, not decoration**: hierarchy through depth, honest materiality. Every refraction/transparency should clarify structure, not exist for looks.
- Adaptive transparency: opacity responds to underlying content and ambient conditions.
- Honor **Reduce Transparency**, **Reduce Motion**, **Increase Contrast**. Non-negotiable.
- Practical budgets from the field (community rules of thumb, not from the HIG): ≤4 compositing layers per screen; blur radius ≤40px iPhone / ≤60px iPad-Mac. Figma glass depth ≤20 for controls; frost >30 reads as milky plastic.
- Known failure modes: legibility collapses over busy wallpapers/images (can drop below WCAG 2.2 AA), too many translucent panes = visual noise, GPU strain on older silicon falls back to frost.

### 2.6 Interaction & content

- Use platform conventions users already expect: sheets, back gestures, tab bars, navigation stacks, share menus. Match intent, not pixels.
- Tab bar: keep top-level destinations few — fewer tabs are easier to navigate (the HIG suggests five or fewer as the default on iPad).
- Modality only to focus attention on one task without wrecking the workflow.
- Handle loading states explicitly: placeholders, skeletons, progress.
- Buttons lead with the verb ("Share File"). Drop "Please". Context hints only where needed.
- VoiceOver labels on **every** interactive element, including icon-only buttons.
- SF Symbols behave like type — size, weight and color them like text.

---

## Part 3 — Where Part 1 and Part 2 fight

Read this before applying both blindly.

1. **Glassmorphism is a P0 AI tell *and* Apple's flagship material.** Not a contradiction in theory, only in execution: Apple uses glass on a floating control layer above content, with adaptive opacity and accessibility fallbacks. AI slop uses `backdrop-blur` on a static marketing card because it looked cool. Ask "does this pane separate a control layer from content?" If no, it's slop.

2. **The HIG is a native-app spec, not a web spec.** Lifting Apple patterns onto the web or Android without translation produces uncanny imitations — the HIG's own critics flag this. A website with an iOS tab bar is its own kind of tell.

3. **"Use system fonts and system colors" is the opposite of "don't use the default stack."** Both are right in their own domain. Inside an Apple app, system defaults are correct and deviation costs you accessibility for free. On a marketing site, defaults are the slop. Decide which artifact you're building *first*.

4. **HIG makes things correct, not distinctive.** It is a floor, not a point of view. Full HIG compliance plus zero design direction still yields a forgettable page. Compliance and commitment are separate axes — you need both.

---

## Quick checklist

**Reject if:**
- [ ] Purple/blue gradient, or beige + rust + italic serif
- [ ] Inter/Roboto as the only face
- [ ] Centered hero + three rounded cards
- [ ] `rounded-2xl shadow-lg` on every surface
- [ ] Sparkles/ArrowRight/Zap icons, emoji bullets
- [ ] Ticker bar, nested rounded-rect dashboard mock with glow
- [ ] "Elevate", "Seamless", "Get Started →"
- [ ] Uniform spacing, one animation reused everywhere

**Require:**
- [ ] One named design direction with 3–5 defining moves
- [ ] Semantic color roles, adaptive to dark mode
- [ ] Color never the sole carrier of meaning
- [ ] 4.5:1 body contrast in both modes
- [ ] Dynamic Type tested at max size
- [ ] 8pt grid, 44pt touch targets
- [ ] Reduce Motion / Reduce Transparency honored
- [ ] VoiceOver labels on icon-only controls
- [ ] Motion serving one or two key moments, not all of them
