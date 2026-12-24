# HTML Conventions

## General Rules
- No inline `onclick` — use `addEventListener` in JS files instead of `onclick` attributes in HTML **(critical)**
- No inline `style` attributes in HTML — always put styling in the correct CSS file
- User-facing text (modals, labels, messages) should sound natural and human
- Accessibility (`aria-label`/`aria-labelledby` on interactive elements without visible text, keyboard-navigable modals/dropdowns, `aria-live` for dynamic updates, descriptive link text, skip links, colour contrast): see `regulations/accessibility/accessibility-default.md` (contrast also `CLAUDE_DESIGN.md`)

## Coding Standards
- Use **lowercase** for all element and attribute names — `<p class="...">`, never `<P CLASS="...">`
- Attribute values always in **double quotes** — `<img src="logo.jpg">`, not `<img src=logo.jpg>`
- Use **meaningful** `class` and `id` names in **kebab-case** — `editorial-summary`, not `bigRedBox`
- `id` values must be **unique** per page
- Close every element that has content, and close nested elements in reverse order (`<p><cite>…</cite></p>`, not `<p><cite>…</p></cite>`) — no missing or mismatched closing tags; HTML must pass the W3C Markup Validation Service
- Separation of concerns: HTML for structure, CSS for styling, JS for behavior — in separate files
- `<script src="js/script.js"></script>` at end of `<body>` — not in `<head>`
- Include `<noscript>` fallback message for browsers without JS support
- File structure: `index.html` in root, `css/` folder, `js/` folder, `img/` folder

## HTML5 Document Structure
```html
<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Page description (120-158 chars)" />
  <title>Page Title</title>
  <link rel="stylesheet" href="css/style.css" />
  <link rel="icon" href="img/favicon.ico" type="image/x-icon" />
</head>
<body>
  <!-- content -->
  <script src="js/script.js"></script>
</body>
</html>
```
- Every page starts with `<!DOCTYPE html>`
- `<html>` always has a `lang` attribute matching the page's main language (`lang="nl"` for Dutch)
- `<meta charset="utf-8">` always first in `<head>` — tells browser the character encoding
- `<meta name="viewport" ...>` required for responsive design
- `<meta name="description">` important for SEO — shown in search results
- `<meta name="robots" content="noindex">` to exclude page from search engines

## Semantic Elements (prefer over `<div>`)
- Build the page structure with landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`) — no `<div>` soup; use `<div>` only for content without semantic meaning
- `<header>` — introductory content, logo, nav, site heading
- `<nav>` — major navigation links block (not every link needs nav)
- `<main>` — unique main content of page (one per page, no repeated content)
- `<article>` — self-contained content (could be taken out of context); identify with `<h2>`-`<h6>`
- `<section>` — standalone section when no more specific semantic element applies
- `<aside>` — indirectly related content, sidebars, call-out boxes
- `<footer>` — footer for nearest section: copyright, author, related links
- `<figure>` + `<figcaption>` — standalone image/diagram with optional caption
- `<time datetime="yyyy-MM-ddTHH:mm:ss">` — machine-readable date/time for SEO
- **Benefits**: SEO ranking, screen reader navigation, developer readability

## Text & Inline Elements
- `<strong>` = importance/urgency (not just bold styling) — `<b>` = attention without extra meaning
- `<em>` = emphasis (changes sentence meaning) — `<i>` = alternate voice/foreign text (use `lang` attr)
- `<mark>` = highlighted/relevant text (used with search results)
- `<cite>` = title of a creative work (book, film, etc.)
- `<code>` = inline code fragment; wrap in `<pre>` for multi-line code blocks
- `<kbd>` = keyboard input; `<samp>` = sample program output
- `<small>` = fine print, copyright, legal text
- `<abbr title="Full Name">` = abbreviation with full description
- `<blockquote cite="url">` = extended quote; `<q>` = short inline quote
- `<sup>` / `<sub>` = superscript / subscript (math notation)

## Hyperlinks
- `<a href="url">` — always use `href` attribute
- **Relative** links for internal pages: `href="members/page.html"`, `href="../index.html"`
- **Absolute** links only for external sites: `href="https://example.com"`
- Same-page anchors: `<a href="#section-id">` pointing to `id="section-id"` on target element
- `<a href="#top">` or `<a href="#">` — back to top (built-in browser support)
- `<a href="mailto:email@example.com">` and `<a href="tel:+123456789">` for email/phone

## Images
- `<img src="path" alt="description" />` — `alt` attribute is **required** (accessibility)
- `alt` describes what the image shows or does (`alt="Een foto van een lekker ontbijt"`) — never just "image" / "afbeelding"
- Use **relative** paths for local images, absolute only for external
- Image formats: **JPEG** for photos, **PNG** for graphics/transparency, **GIF** for simple animation
- `<figure>` + `<figcaption>` for images with captions
- Image as link: `<a href="url"><img src="..." alt="..." /></a>`
- Favicon: `<link rel="icon" href="img/favicon.ico" type="image/x-icon" />` in `<head>`

## Lists
- Ordered: `<ol>` + `<li>` — attributes: `reversed`, `start`, `type` (a/A/i/I/1), `value` on `<li>`
- Unordered: `<ul>` + `<li>`
- Lists can be **nested** (place inner `<ol>`/`<ul>` inside an `<li>` before closing it)
- Navigation menus built from `<nav><ul>` with styled `<li><a>` items

## Tables
- Structure: `<table>` > `<tr>` > `<td>` (data) or `<th>` (header, bold+centered by default)
- `<caption>` — table description (inside `<table>`, before rows)
- Row groups: `<thead>`, `<tbody>`, `<tfoot>` — semantic grouping; if `<thead>` present, use `<tbody>`
- Column groups: `<colgroup>` > `<col span="n">` — limited CSS (border, background, width, visibility)
- Cell spanning: `colspan="n"` (horizontal), `rowspan="n"` (vertical) — omit merged cells from HTML

## Form Elements
- All form controls inside `<form method="post|get" action="url">`
- `<label for="id">` paired with `<input id="...">` — always provide labels (Razor views with Tag Helpers: see `CLAUDE_MVC_WEB-BACKEND.md`)
- `name` attribute required on inputs to send data to server
- **Text inputs**: `type="text|password|email|tel|url|search"` — browser validates email/url patterns
- **Date inputs**: `type="date|datetime-local|time|month|week"`
- **Number**: `type="number"` with `min`, `max`, `step` (default step=1; use `step="0.01"` for decimals)
- **Range**: `type="range"` with `min`, `max`; combine with `<datalist>` for scale marks
- **Color**: `type="color"` — returns hex value (#000000)
- **Checkbox**: `type="checkbox"` — independent selections; `checked` attribute for default
- **Radio**: `type="radio"` — group by same `name` attribute; only one selected per group
- **Select**: `<select>` > `<option value="val">` > `<optgroup label="group">` for categories
- **Datalist**: `<input list="id">` + `<datalist id="id">` — suggestions with free text input
- **Textarea**: `<textarea rows="5" cols="25"></textarea>` — NOT self-closing
- **File**: `type="file"` — use `enctype="multipart/form-data"` on form
- **Hidden**: `type="hidden"` — not visible, not user-editable (server-side use)
- **Buttons**: `type="submit"` (send form), `type="reset"` (clear), `type="button"` (neutral/JS)
- Always set `type` on `<button>` — without it, a button inside a form defaults to `submit`
- Validation attrs: `required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern` — `placeholder` is only a hint, not a validation attribute
- Add the validation attributes that match each field's constraints (`required` on mandatory fields, `min`/`max` on numbers, etc.) — don't leave inputs unvalidated
- `<fieldset>` + `<legend>` — group related form controls with a title
- `tabindex` — control tab order; `accesskey` — keyboard shortcuts
- **GET** appends data to the URL (visible in history and server logs, bookmarkable, cacheable; keep it short — browsers and servers limit URL length)
- **POST** sends data in the request body (not in the URL, but only encrypted over HTTPS; servers enforce a maximum body size; supports binary/file upload)

## Using Playwright for Frontend/Design Tasks

When working on a project that has a runnable frontend (HTML pages, ASP.NET MVC views, Blazor app, or any other web UI) **and the Playwright MCP server is enabled for it** (it is opt-in per project via `/c-setup-playwright-l`), you are allowed and encouraged to use it to help with frontend and design tasks.

**When to use Playwright (large visual impact):**
- Building a new page, component, or layout from scratch
- Redesigning or significantly reworking an existing page's structure or styling
- Debugging a visual issue that you cannot diagnose from the code alone
- Testing interactive behavior (forms, modals, navigation, responsive breakpoints)

**When NOT to use Playwright (small or non-visual changes):**
- Changing a font, color, margin, or other single CSS property
- Updating text content (headings, labels, paragraphs)
- Adding or removing a CSS class
- Pure backend work with no UI component (API-only projects, class libraries)
- The project has no way to render HTML (no dev server, no static files)

**Rule of thumb:** if the change is small enough that you can confidently predict the visual result from the code, do not open Playwright. Only use it when the visual outcome is hard to predict or needs verification.

**How to use it:**
1. Start a dev server if the project needs one (e.g., `dotnet run`, `npm run dev`). Remember that you started it — you must stop it later.
2. Navigate Playwright to the page (`browser_navigate`)
3. Take a screenshot to see the current state
4. Make your code changes
5. Take another screenshot to verify the result
6. **Clean up when done** — always do both of these before finishing:
   - Call `browser_close` to close the Playwright browser
   - Stop any dev server you started (kill the process)

## Open Graph Meta Tags (Social Media Previews)
- `<meta property="og:title" content="Page Title" />`
- `<meta property="og:type" content="website" />` — or video.movie, music.song, etc.
- `<meta property="og:url" content="https://canonical-url" />` — the page's canonical URL, used as its permanent ID when shared
- `<meta property="og:image" content="https://absolute-url/image.jpg" />` — always an absolute URL
- `<meta property="og:description" content="..." />`
