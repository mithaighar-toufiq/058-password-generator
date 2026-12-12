# #58 Password Generator — Beginner

## What it does
Generates strong random passwords locally in the browser using `crypto.getRandomValues` with rejection sampling to avoid modulo bias.

## Features
- Length slider (6–64), lowercase/uppercase/digits/symbols toggles
- Exclude ambiguous characters option
- Strength meter + approximate entropy in bits
- Copy to clipboard, session-only history (never stored)

## How to run
Open `index.html` by double-clicking it. Works offline via `file://`. No server or internet needed.

## Tech
Single HTML file, inline CSS and JavaScript, Web Crypto API.

## Honest limitations
- Entropy estimate assumes uniform random selection from the chosen charset.
- Clipboard API may be blocked in some contexts; manual copy is the fallback.
- History is intentionally not persisted for safety.

Built by MITHAIGHAR TOUFIQ
