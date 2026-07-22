# ✦ Humanize

> Convert AI-generated text into natural, human-sounding writing — instantly.

Paste any ChatGPT, Claude, or Gemini output and get back text that sounds like a real person wrote it. Humanize detects and removes AI tells, rewrites robotic phrasing, and adjusts sentence rhythm — all while keeping your original meaning intact.

---

## What it fixes

| AI pattern | Example |
|---|---|
| Filler openers | "Certainly! I'd be happy to…" |
| Empty transitions | "Moreover,", "Furthermore,", "In conclusion," |
| Robotic vocabulary | "utilize", "leverage", "facilitate", "endeavor" |
| Clichés | "in today's fast-paced world", "it's worth noting that" |
| Stiff structure | Bullet lists converted to flowing prose |

---

## Features

- **3 tone levels** — Casual, Natural, Formal
- **AI phrase detector** — highlights patterns before you convert
- **Word count** — before and after comparison
- **Your API key, your cost** — runs entirely in your browser, no backend
- **Keyboard shortcut** — `⌘ + Enter` (or `Ctrl + Enter`) to run

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/yourusername/humanize.git
cd humanize
npm install
```

### 2. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Add your API key

When the app opens, it will ask for your Anthropic API key.

- Get one at [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- The key is stored only in your browser session — it's never sent anywhere except directly to Anthropic's API
- It clears automatically when you close the tab

---

## Deploy in one click

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/humanize)

### Netlify

```bash
npm run build
# drag the dist/ folder to netlify.com/drop
```

---

## Tech stack

- [React 18](https://react.dev/) — UI
- [Vite 5](https://vitejs.dev/) — build tool
- [Anthropic API](https://docs.anthropic.com/) — claude-sonnet-4-6 for rewriting

No other dependencies.

---

## Project structure

```
humanize/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx      # React entry point
    └── App.jsx       # All UI and logic
```

---

## Contributing

PRs welcome. Some ideas:

- [ ] Diff view — highlight exactly what changed
- [ ] Export as `.txt` or `.md`
- [ ] Browser extension
- [ ] Support for other LLM providers (OpenAI, Gemini)
- [ ] Paste from URL

---

## License

MIT — do whatever you want with it.
