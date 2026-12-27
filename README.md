<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=58%20PASSWORD%20GENERATOR%20%E2%80%94%20BEGINNER&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Generates%20strong%20random%20passwords%20locally%20in%20the%20browser%20using%20crypto.getRandomValues&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Length%20slider%20%286%E2%80%9364%29%2C%20lowercase%2Fuppercase%2Fdigits%2Fsymbols%20tog;Exclude%20ambiguous%20characters%20option;Strength%20meter%20%2B%20approximate%20entropy%20in%20bits)](https://github.com/mithaighar-toufiq/058-password-generator)

![Language](https://img.shields.io/badge/JavaScript-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/058-password-generator?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

Generates strong random passwords locally in the browser using crypto.getRandomValues

## Features

| Feature | Details |
|---|---|
| **Feature** | Length slider (6–64), lowercase/uppercase/digits/symbols toggles |
| **Feature** | Exclude ambiguous characters option |
| **Feature** | Strength meter + approximate entropy in bits |
| **Feature** | Copy to clipboard, session-only history (never stored) |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[58 Password Generator — Beginner]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
