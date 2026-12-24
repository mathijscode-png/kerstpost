# JavaScript Conventions

## Variables & Declarations
- Always use `let` or `const` (never `var`)
- Prefer `const` first — only use `let` if the value will be reassigned
- Declare variables at the **beginning of their scope** — group declarations, then assignments
- Always start JS files with `"use strict";` **(critical)**
- **No magic strings** — for TypeScript, prefer simple `enum` (`enum Level { Low, Medium, High }`) over string-based objects. For plain JS (no enum support), use `Object.freeze({...})` in an `enums/` or `constants/` folder (create if missing). Only use string-valued constants when the value must remain a string (display text, API keys, etc.). Exceptions: one-off log messages, inline HTML attributes, simple template literals.

## Naming Conventions
- Variables and functions: **lowerCamelCase** (e.g., `playerScore`, `sayHello`)
- **Hungarian notation** for DOM element variables — prefix with the HTML tag:
  - `div` for `<div>`, `hdg` for `<h1>/<h2>`, `inp` for `<input>`, `txa` for `<textarea>`
  - `btn` for `<button>`, `slc` for `<select>`, `rdb` for radio, `ckb` for checkbox
  - `tbl` for `<table>`, `sct` for `<section>`, `lbl` for `<label>`, `frm` for `<form>`, `anc` for `<a>`
- Use meaningful, descriptive variable names — short names (`i`, `j`) only in loops

## Strings & Output
- Prefer **template literals** (`` `text ${variable}` ``) over concatenation (`"text" + var`) — `+` is only acceptable for splitting a long string over several lines (see Code Style)
- Use `.textContent` for plain text — avoid `.innerHTML` (XSS risk). Only use `.innerHTML` when inserting actual HTML tags
- Use `===` and `!==` (strict comparison) — avoid `==` and `!=`
- Use boolean shortcuts: `if (!isAdult)` instead of `if (isAdult === false)`

## Code Style
- **Expanded syntax**: opening brace `{` on same line as statement, closing `}` on new line
- Each statement on its own line, ending with `;`
- Limit lines to ~80 characters — split long strings with `+` or template literals
- Spaces between operators, operands, parameters
- Comments above the code they describe (not inline at end of line)
- `switch` always has a `default` case
- Prefer **function declarations** over function expressions: `function sum(a, b) {}` over `const sum = function(a, b) {}`
- Use **object/array literals** (`{}`, `[]`) — not `new Object()` / `new Array()`
- Use `.push()` to add elements to arrays — not `arr[arr.length] = value`
- No leftover debug `console.log()` calls — `console.log` is for following values while debugging; remove it when done (exception: error logging in `.catch()`, see fetch)

## DOM Manipulation
- Select single elements: `document.getElementById("id")` or `document.querySelector("css")`
- Select multiple: `document.querySelectorAll("css")`, `document.getElementsByClassName("class")`
- Null-check single-element lookups before using them — `getElementById()` / `querySelector()` return `null` when nothing matches (e.g. `if (divOutput === null) { return; }`)
- Create elements: `document.createElement("tag")` → set content → `parent.appendChild(element)`
- Use `.setAttribute("attr", "value")` to set attributes on elements
- Use `.textContent` to set text, `.innerHTML` only for actual HTML content

## Events
- Always use `addEventListener("event", handler)` — never inline `onclick` in HTML **(critical)**
- Attach load listener: `window.addEventListener("load", initialize);`
- Remove listeners with `removeEventListener()` using same arguments
- Event object `e`: `e.type`, `e.target`, `e.currentTarget`, `e.key` (not the deprecated `e.keyCode`), `e.button`, `e.preventDefault()`, `e.stopPropagation()`
- Bubbling (default, `false`) vs Capturing (`true`) as third parameter
- Form inputs: use `parseInt()` / `parseFloat()` to convert `.value` strings to numbers

## Functions
- Prefer named function declarations for readability
- Arrow functions (`=>`) are fine for short callbacks/lambdas — not for main functions
- Anonymous functions OK for single-use event handlers
- Functions can return objects to return multiple values: `return { result: val, isValid: bool };`

## Arrays
- Higher-order methods: `.forEach()`, `.filter()`, `.find()`, `.findIndex()`, `.map()`, `.reduce()`, `.every()`, `.some()`
- Mutating methods: `.push()`, `.pop()`, `.shift()`, `.unshift()`, `.splice()`, `.sort()`, `.reverse()`
- Non-mutating: `.concat()`, `.join()`, `.slice()`, `.includes()`, `.indexOf()`, `.lastIndexOf()`

## JSON
- `JSON.parse(string)` — string to object
- `JSON.stringify(object)` — object to string
- JSON files use `.json` extension

## Browser APIs
- `localStorage.setItem("key", JSON.stringify(value))` / `localStorage.getItem("key")` — persists across sessions
- `sessionStorage` — same API, cleared when tab closes
- `location.assign(url)` — navigate (keeps history), `location.replace(url)` — navigate (no history)
- `location.reload()` — refresh page
- Timers: keep the ID returned by `setInterval()` / `setTimeout()` and stop it with `clearInterval()` / `clearTimeout()` once it's no longer needed (e.g. a countdown reaching 0); guard against negative values (a countdown dropping below 0, a negative delay)

## Consuming Web APIs (fetch)
- Use `fetch()` for HTTP requests to Web APIs
- GET (default): `fetch(url).then(response => response.json()).then(data => { ... })`
- POST: `fetch(url, { method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } })`
- PUT: same pattern as POST with `method: "PUT"`
- DELETE: `fetch(url, { method: "DELETE" })`
- Bearer token in header: `headers: { "Authorization": \`Bearer ${token}\` }`
- Store tokens in `sessionStorage` (not in JS variables) — `sessionStorage.setItem("token", data.token)`
- Always handle errors with `.catch(error => console.log(error))`
- Property names in request body objects must match the API's DTO property names
