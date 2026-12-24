# CSS Conventions

## General Rules
- No inline `style` attributes — always use external CSS files
- Separation of concerns: CSS for styling only, not in HTML attributes
- Link stylesheet: `<link rel="stylesheet" href="css/style.css" />` in `<head>`

## Correctness
- No typos in property names or values (`dipslay`, `sefif`) and no invalid values or units
- Every declaration ends with `;`
- No empty rulesets
- No duplicate declarations of the same property within one ruleset — unless it's an intentional fallback
- No `!important` — only allowed to override third-party styles (e.g. Bootstrap) you can't change otherwise

## Box Model
- Every element has: **content** > **padding** > **border** > **margin** (inside out)
- With the default `box-sizing: content-box`, `width`/`height` set the **content** area only — border, padding, margin are extra (`box-sizing: border-box` includes padding and border)
- `width`/`height` not inherited; `%` values relative to parent element; default is `auto`

## Selectors
1. **Element**: `p { }` — all `<p>` elements
2. **Class**: `.my-class { }` — elements with `class="my-class"`
3. **ID**: `#my-id { }` — element with `id="my-id"` (unique per page)
4. **Attribute**: `[lang] { }`, `a[href] { }` — elements with specific attribute
5. **Attribute value**: `[attr=val]`, `[attr~=val]` (word), `[attr^=val]` (starts), `[attr$=val]` (ends), `[attr*=val]` (contains)

### Combinators
- **Descendant**: `div p` — all `<p>` inside `<div>` (any depth)
- **Child**: `div > p` — only direct children
- **General sibling**: `p ~ span` — all `<span>` after `<p>` with same parent
- **Adjacent sibling**: `h2 + p` — first `<p>` directly after `<h2>`

### Grouping
- `div, p { }` — apply same styles to multiple selectors (comma-separated)

### Pseudo-classes
- `:hover` — mouse over element
- `:visited` — visited link
- `:checked` — checked checkbox/radio
- `:nth-child(n)` / `:nth-child(2n)` / `:nth-child(3n)` — positional selection
- `:first-child`, `:last-child` — first/last child of parent

## Specificity (Priority Rules)
1. Browser default styles (lowest)
2. Element selectors (`p`, `div`)
3. Class selectors (`.name`), attribute selectors (`[type="radio"]`) and pseudo-classes (`:hover`) — all the same weight
4. ID selectors (`#name`)
5. Inline `style=""` attribute (highest — avoid using it)
- When specificity is equal, last rule wins (cascade)
- Keep selectors as simple as possible — no overly specific selectors or specificity wars (long chains, stacked IDs to win a conflict); fix the structure or class naming instead

## Inheritance
- **Inherited** properties: `color`, `font-family`, `font-size`, `font-weight`, `font-style`, `text-align`, `line-height`, `letter-spacing`, `word-spacing`
- **Not inherited**: `border`, `padding`, `margin`, `background`, `width`, `height`, `display`, `position`
- Child elements inherit from parent unless overridden by a more specific rule

## Text & Font Properties
| Property | Description |
|:---:|:---:|
| `font-family` | One or more fonts (comma-separated); multi-word names in double quotes |
| `font-size` | px, pt, em, %, rem |
| `font-weight` | bold, normal, 100-900 |
| `font-style` | italic, normal |
| `text-decoration` | underline, overline, line-through, none |
| `text-align` | left, right, center, justify |
| `text-indent` | First-line indentation |
| `white-space` | normal (wrap), nowrap (no wrap) |
| `letter-spacing` | Space between letters (px, em) |
| `word-spacing` | Space between words (px, em) |

- Use `rem` / `em` for `font-size` so text scales — not `px`

## Colors
- `color` — text color
- `background-color` — element background
- `border-color` — border color
- Three notations: named (`red`), hex (`#FF0000`), `rgb(255, 0, 0)` / `rgb(100%, 0%, 0%)`

## Border
- `border: width style color` — shorthand (e.g., `border: 2px solid #000`)
- Must set `border-style` (default is `none`) for border to appear
- Individual sides: `border-top`, `border-right`, `border-bottom`, `border-left`
- `border-radius` — rounded corners; `border-radius: 50%` for circle

## Lists
- `list-style-type` — disc, circle, square, decimal, lower-alpha, upper-roman, none, etc.
- `list-style-image: url('path')` — custom bullet image
- `list-style-position` — `inside` (within content box) or `outside` (in padding)
- `list-style: none` — remove bullets (common for navigation menus)

## Positioning
- `position: static` — default, normal flow (ignores top/right/bottom/left)
- `position: relative` — offset from normal position; element still occupies original space
- `position: absolute` — positioned relative to the nearest non-static ancestor (or the initial containing block if none)
- `position: fixed` — positioned relative to the viewport; stays on scroll
- Caveat for both: an ancestor with `transform`, `filter`, `backdrop-filter` or `perspective` becomes the containing block instead
- Offsets: `top`, `right`, `bottom`, `left` (px, %, em)
- Positive `top` = push down; negative `top` = push up (same logic for other directions)

## Overflow
- `overflow: visible` — default, content spills out
- `overflow: auto` — scrollbars only when content exceeds box
- `overflow: scroll` — always show scrollbars
- `overflow: hidden` — clip overflow, no scrolling

## Float & Clear
- `float: left|right|none` — element "floats" to side, text wraps around
- `clear: left|right|both|none` — stop wrapping, move below floated elements

## Flexbox
- `display: flex` on container — children become flex items
- `flex-direction`: `row` (default), `row-reverse`, `column`, `column-reverse`
- `flex-wrap`: `nowrap` (default, items shrink), `wrap` (items wrap to new line), `wrap-reverse`
- `flex-flow`: shorthand for `flex-direction flex-wrap`
- **Main axis** follows `flex-direction`; **cross axis** is perpendicular
- `justify-content` — align items along main axis: `flex-start`, `flex-end`, `center`, `space-between`
- `align-items` — align items along cross axis: `stretch` (default), `flex-start`, `flex-end`, `center`
- `align-self` — override `align-items` on individual flex item

## CSS Grid
- `display: grid` (block) or `display: inline-grid` (inline)
- `grid-template-columns` / `grid-template-rows` — define column/row sizes (px, %, `fr`, `auto`)
- `fr` (fraction) — distributes remaining space proportionally: `3fr 2fr 4fr` = 3:2:4 ratio
- `repeat(n, size)` — shorthand: `repeat(4, 100px)` = 4 columns of 100px
- `column-gap` / `row-gap` — whitespace between cells
- **Grid lines**: n columns = n+1 vertical lines; n rows = n+1 horizontal lines
- `grid-column-start` / `grid-column-end` — position element by grid line numbers
- `grid-column-start: span 2` — element spans 2 columns
- **Grid template areas**:
  ```css
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
  ```
  Then assign: `header { grid-area: header; }`

## Responsive Design
- **Viewport meta** required: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- **Mobile-first**: design for small screens first, add media queries for larger screens
- **Media queries**: override CSS rules at breakpoints — with mobile-first, the base styles target the smallest screen and `min-width` queries add rules for larger ones
  ```css
  /* base styles: smartphone */
  @media only screen and (min-width: 480px) { /* larger phones and up */ }
  @media only screen and (min-width: 60em) { /* desktop */ }
  ```
- `display: none` — hide elements at certain breakpoints
- Every layout must adapt to different screen sizes — add media queries (or use the Bootstrap grid) instead of one fixed layout
- No fixed pixel widths on layout containers (page wrappers, sections, columns) — use fluid widths (`%`, `fr`, `max-width`) or the Bootstrap grid
- Touch target size: see `regulations/accessibility/accessibility-default.md` and `CLAUDE_DESIGN.md`

## CSS Transforms
- `transform: rotate(25deg)` — rotate (positive = clockwise)
- `transform: scale(0.5)` — resize (1 = original, 0.5 = half, 2 = double)
- `transform: skew(25deg, 2deg)` — distort along x/y
- `transform: translate(120px, 120px)` — move element
- Can combine: `transform: rotate(10deg) scale(1.2) translateX(50px)`
- `transform-origin` — pivot point (default: `center` / `50% 50%`)
- Transforms do NOT break document flow

## CSS Transitions
- `transition: property duration [timing-function] [delay]`
- `transition: background-color 1.5s ease 0.5s` — animate bg-color over 1.5s with 0.5s delay
- Multiple: `transition: background-color 1s, transform 0.5s`
- Timing functions: `ease` (default), `linear`, `ease-in`, `ease-out`, `ease-in-out`, `steps(n)`, `cubic-bezier()`
- Transitions triggered by pseudo-class state changes (`:hover`, `:checked`, etc.)

## CSS Animations
- Define with `@keyframes name { from { } to { } }` or percentages (`0%`, `50%`, `100%`)
- Apply with `animation: name duration timing-function delay iteration-count direction fill-mode`
- `animation-iteration-count: infinite` — loop forever
- `animation-direction: alternate` — play forward then backward
- `animation-fill-mode: both|forwards|backwards|none` — style before/after animation
- Can combine multiple animations with comma separation

## Bootstrap (CSS Framework)
- Default version is **Bootstrap 4** — the class names below are Bootstrap 4
- Match class names and data attributes to the Bootstrap version the project actually loads (check the header comment of its `bootstrap.min.css`) — never mix Bootstrap 4 (`mr-*`/`ml-*`, `data-toggle`, `form-inline`, jQuery) with Bootstrap 5 (`me-*`/`ms-*`, `data-bs-toggle`, no `form-inline`, no jQuery)
- Include via CDN: `<link>` for CSS, `<script>` for JS (+ jQuery + Popper)
- **Grid**: 12-column system with `container` > `row` > `col` (or `col-1` to `col-12`)
- `container` centers content; `container-fluid` for full width
- Breakpoints: `xs` (<576px), `sm` (>=576px), `md` (>=768px), `lg` (>=992px), `xl` (>=1200px)
- Responsive columns: `col-sm-6` = 6/12 width from small screens up
- Components: `alert`, `btn`, `badge`, `navbar`, `card`, `dropdown`, `form-inline`
- Utility classes: `d-none` (hide), `d-md-inline` (show from medium), `mr-auto` (margin-right auto)

### Bootstrap Auto-Use Rule
- **When writing HTML** (new views, pages, layouts): if a `bootstrap.min.css` file exists in the project's `css/` folder, **use Bootstrap's grid system** (`container`, `row`, `col-*`) for all layout and responsiveness — unless the user explicitly says not to
- If no Bootstrap file is present and no HTML files exist yet, do not add Bootstrap on your own — only use it when it's already part of the project
- Prefer Bootstrap grid over custom CSS grid/flexbox for page-level layout when Bootstrap is available
- Custom CSS is still fine for component-level styling (colors, animations, card internals, etc.) — Bootstrap is for the structural grid
- Don't write custom CSS for what Bootstrap utilities already provide (spacing `m-*`/`p-*`, display `d-*`, flex utilities, etc.)
- Don't set custom `width` or horizontal `margin` on `.row` — it uses negative side margins to align with the columns, and overriding them breaks the grid
