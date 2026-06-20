# Ramblin 🧭

**Group chats into great trips.**

Ramblin turns the chaos of a trip-planning group chat into a beautiful, research-backed
itinerary. Drop in your chat screenshots (or paste the transcript), and Ramblin walks you
through five stages:

1. **Upload** — drag & drop chat screenshots, paste raw text, or try a sample chat.
2. **Parse** — a simulated OCR pass turns the images into clean, **editable** Markdown
   (usernames · timestamps · messages).
3. **Research** — extracts the debated destinations and runs a simulated **live web search**
   for top attractions, best time to visit, average costs, and hidden gems.
4. **Compare** — an alignment matrix maps what each person *wanted* against what the
   destination actually *offers*, with an overall group-alignment score.
5. **Itinerary** — a polished, multi-day plan you can **copy to clipboard** or
   **download as Markdown**.

## Tech

- **React 18** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **lucide-react** icons
- Fonts: Inter (UI) + Fraunces (display)

The entire app experience lives in a single self-contained component:
[`src/Ramblin.jsx`](src/Ramblin.jsx). It imports only from `react` and `lucide-react`.

## Run it

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```

Then open the printed local URL.

## Notes

This is a front-end demo: OCR and web search are **simulated locally** with realistic,
interactive loaders and three complete, pre-wired trip scenarios (Kyoto, Lisbon, Costa Rica).
Whichever scenario is chosen from your input carries consistently through every stage.
No API keys, no network calls, no data leaves your browser.
