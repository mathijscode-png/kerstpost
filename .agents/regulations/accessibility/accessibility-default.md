# Digital Accessibility Compliance — EU Developer, Global Audience

> **Profile**: Developer/company based in the **EU** serving a **worldwide** audience. EU law is the baseline; non-EU laws apply on top wherever the app has users in those regions.
> **Approach**: "Highest common denominator" — for each topic, follow the strictest rule from any applicable law.
> **Applicable laws**: European Accessibility Act (EAA, Directive 2019/882 — effective June 28, 2025), EU Web Accessibility Directive (2016/2102 — public sector), national anti-discrimination laws of EU member states (e.g. Belgium's), US ADA + Section 508, UK Equality Act 2010, EN 301 549 (EU harmonized standard), WCAG 2.1/2.2.
> **Technical standard**: WCAG 2.1 Level AA is the baseline referenced by most laws. WCAG 2.2 AA is the current recommendation.
> **Disclaimer**: Technical reference, not legal advice.

---

## 1. Who Must Comply

### European Accessibility Act (EAA) — effective June 28, 2025
Applies to **private sector** products and services sold in the EU:
- **E-commerce websites and apps** (any online shop)
- **Banking and financial services**
- **E-books and e-readers**
- **Audiovisual media services** (streaming)
- **Transport services** (ticketing, check-in)
- **Telecommunications** (messaging, VoIP)
- **Computers, smartphones, tablets** (hardware + OS)

### Microenterprise exemption
- Businesses with **fewer than 10 employees AND annual turnover under EUR 2M** are exempt from the EAA for services
- This exemption does NOT apply to products (hardware, software products)
- Even if exempt, accessibility is still a best practice and may be required by other laws (anti-discrimination)

### EU Web Accessibility Directive — already in effect
- Applies to **public sector** bodies (government websites, public services)
- Standard: EN 301 549 (which references WCAG 2.1 AA)

### US ADA
- Applies to websites of "places of public accommodation" — interpreted broadly by courts to include most commercial websites
- No explicit technical standard in the law, but courts consistently reference WCAG 2.1 AA
- Active litigation area — thousands of lawsuits per year

## 2. WCAG 2.1 AA Requirements (The Technical Standard)

### Perceivable
- **Text alternatives** — all non-text content (images, icons, charts) must have alt text describing the content or function
- **Decorative images** — pure decoration must be ignorable by assistive technology: `alt=""` on `<img>`, `aria-hidden="true"`, or a CSS background image. Never omit `alt` and never use filler alt like "image" or "spacer"
- **Audio control** — audio that plays automatically for more than 3 seconds needs a mechanism to pause/stop it or to control its volume independently of the system volume (WCAG 1.4.2, Level A)
- **Captions for video** — pre-recorded video with audio must have synchronized captions
- **Audio descriptions** — pre-recorded video must have audio descriptions of visual-only content (or provide a text alternative)
- **Adaptable structure** — use semantic HTML (headings, lists, tables, landmarks) so content structure is programmatically determinable
- **Heading hierarchy** — each page has a main heading (`<h1>`) and heading levels don't skip (no `<h2>` followed directly by `<h4>`). Best practice (W3C WAI tutorial) supporting the structure and "Headings and labels" requirements, not a standalone WCAG failure
- **Reading order** — DOM order must match visual order; content must make sense when CSS is disabled
- **Color not sole indicator** — do not use color alone to convey information (add icons, patterns, or text labels)
- **Contrast ratio** — minimum 4.5:1 for normal text, 3:1 for large text (18px+ bold or 24px+ regular); in code review, judge from the actual CSS foreground/background colour pairs
- **Text resize** — content must be usable when text is resized up to 200% without loss of functionality
- **Reflow** — content must reflow to fit a 320px-wide viewport without horizontal scrolling (except for complex tables, maps, diagrams)
- **Non-text contrast** — UI components and graphical objects must have 3:1 contrast against adjacent colors

### Operable
- **Keyboard accessible** — all functionality must be operable via keyboard alone (Tab, Enter, Space, Arrow keys, Escape)
- **No keyboard traps** — users must be able to navigate away from every component using standard keys. A modal dialog that keeps focus inside while open is NOT a keyboard trap, as long as it can be closed with standard keys (Escape, a close/cancel button) (WCAG 2.1.2 Understanding)
- **Focus visible** — keyboard focus indicator must be clearly visible (at least 2px outline, adequate contrast)
- **Focus order** — tab order must follow a logical, predictable sequence matching the visual layout
- **Skip navigation** — provide a "Skip to main content" link as the first focusable element
- **No time limits** — avoid time limits on user actions; if unavoidable, allow users to extend or disable the timer
- **Pause, stop, hide** — moving, blinking or scrolling content that starts automatically, lasts more than 5 seconds and is shown alongside other content (e.g. auto-playing video, carousels, animations) needs a mechanism to pause, stop or hide it (WCAG 2.2.2, Level A)
- **No flashing content** — nothing that flashes more than 3 times per second (seizure risk)
- **Page titles** — every page must have a descriptive, unique `<title>`
- **Link purpose** — every link's purpose must be clear from its text (or its text + surrounding context). No bare "click here" or "read more" links.
- **Multiple navigation paths** — provide more than one way to find pages (navigation menu + search + sitemap)
- **Headings and labels** — describe the topic or purpose of the content they introduce
- **Target size** — interactive elements must have a minimum target size of 24x24 CSS pixels (WCAG 2.2); in code review, check explicit CSS width/height on interactive elements

### Understandable
- **Language of page** — set the `lang` attribute on `<html>` (e.g., `lang="en"`, `lang="nl"`)
- **Language of parts** — mark up content in a different language with `lang` attribute
- **Consistent navigation** — navigation menus must appear in the same relative order across pages
- **Consistent identification** — components with the same function must be identified consistently
- **Error identification** — form errors must be clearly described in text (not just color/icon)
- **Error suggestion** — suggest corrections when input errors are detected (e.g., "Date must be in DD/MM/YYYY format")
- **Error prevention** — for legal/financial submissions: allow review, confirm, or undo before final submission
- **Labels or instructions** — form inputs must have visible labels; provide instructions when input format is required

### Robust
- **Valid HTML** — use valid, well-formed markup; proper opening/closing tags, unique IDs
- **Name, Role, Value** — all UI components must have accessible names and roles (use native HTML elements or ARIA correctly)
- **Status messages** — dynamic status updates (success, error, loading) must be communicated to assistive technology via `role="status"`, `role="alert"`, or `aria-live` regions

## 3. ARIA Usage Rules

- **First rule of ARIA**: Don't use ARIA if native HTML can do it. `<button>` over `<div role="button">`.
- **Required ARIA attributes**: If using ARIA roles, include all required attributes (e.g., `role="checkbox"` needs `aria-checked`)
- **`aria-label`** — use for elements without visible text labels (icon buttons, search inputs)
- **`aria-labelledby`** — use to associate a visible label from elsewhere in the DOM
- **`aria-describedby`** — use for supplementary descriptions (help text, error messages)
- **`aria-hidden="true"`** — use to hide decorative elements from screen readers (decorative icons, visual separators)
- **`aria-live`** — use for dynamic content updates (chat messages, notifications, loading states)
- **Never use `role="presentation"` on focusable elements**
- **Modal dialogs** (WAI-ARIA Authoring Practices pattern) — `role="dialog"` + `aria-modal="true"` + `aria-labelledby` (or `aria-label`); move focus into the dialog on open, keep Tab cycling inside it, close on Escape, return focus to the triggering element on close
- **Tabs** (WAI-ARIA Authoring Practices pattern) — `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected` on the active tab, `aria-controls` from tab to panel; Left/Right Arrow moves between tabs, Tab moves into the panel

## 4. Forms

- **Every input must have a `<label>`** with a `for` attribute matching the input's `id`. `aria-label` / `aria-labelledby` alone is only acceptable for the narrow cases in §3 (e.g. a search input without visible label text); it does not replace the visible label required under "Labels or instructions"
- **Required fields** — mark with `aria-required="true"` AND visual indicator (not just asterisk — explain what * means)
- **Error messages** — associate with the input using `aria-describedby`; announce errors to screen readers
- **Fieldsets and legends** — group related inputs (e.g., radio buttons, address fields) with `<fieldset>` and `<legend>`
- **Autocomplete attributes** — use `autocomplete` on inputs for personal data (name, email, address, phone, credit card) to help users with cognitive disabilities and password managers
- **Input purpose** — the purpose of each input collecting personal data must be programmatically determinable

## 5. Mobile & Touch

- **Touch target size** — minimum 44x44 CSS pixels recommended (WCAG 2.1); 24x24 minimum (WCAG 2.2)
- **Orientation** — content must work in both portrait and landscape
- **Gestures** — any multipoint or path-based gesture must have a single-pointer alternative (no swipe-only actions without a button alternative)
- **Motion actuation** — if functionality uses device motion (shake, tilt), provide a UI alternative and allow disabling motion
- **No content on hover only** — if content appears on hover, it must also appear on focus, be dismissible (Esc), and persist until dismissed

## 6. Testing

- **Automated testing** — use tools like axe-core, Lighthouse, WAVE, Pa11y for quick scans (catches ~30-40% of issues)
- **Keyboard testing** — tab through every page; verify all functionality works without a mouse
- **Screen reader testing** — test with at least one screen reader (NVDA on Windows is free; VoiceOver on macOS/iOS)
- **Zoom testing** — test at 200% zoom; verify no content is lost or overlapping
- **Contrast checking** — use a contrast checker tool for all text and UI elements
- **Manual review** — automated tools miss many issues; manual testing is essential for meaningful compliance

---

## Quick Reference: What Applies When

| Situation | Primary law(s) | Key requirement |
|---|---|---|
| E-commerce website (EU) | EAA (June 2025) | WCAG 2.1 AA compliance |
| Any commercial website (US) | ADA | WCAG 2.1 AA (de facto standard) |
| Public sector website (EU) | Web Accessibility Directive | EN 301 549 / WCAG 2.1 AA |
| Mobile app | EAA + platform guidelines | WCAG 2.1 AA + platform-specific |
| Game / interactive content | EAA (if e-commerce) | Core accessibility; game-specific flexibility |
| Microenterprise (< 10 employees, < EUR 2M) | EAA exemption for services | Still recommended; ADA still applies for US users |

---

## Penalty Overview

| Law | Maximum Penalty |
|---|---|
| EAA (via member state enforcement) | Varies by member state (e.g. Belgium: TBD — market surveillance authority) |
| US ADA (lawsuit) | No statutory damages, but attorney's fees + injunctive relief; settlements often $10K-$100K+ |
| UK Equality Act | Unlimited compensation via tribunal |
| EU Web Accessibility Directive | Member state enforcement; fines vary |

---

> **Bottom line**: WCAG 2.1 AA is the universal standard. If you build with semantic HTML, proper keyboard support, sufficient contrast, and meaningful alt text, you cover the vast majority of requirements. The EAA makes this legally mandatory for most commercial digital products/services in the EU as of June 2025.
