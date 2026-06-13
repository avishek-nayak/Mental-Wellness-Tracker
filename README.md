# Settle

A Generative AI wellbeing companion for students during high stakes exams (NEET, JEE, CUET, CAT, GATE, UPSC). A student writes a short check in, talks with an empathetic companion, and over time the app surfaces the hidden belief behind their stress that a normal mood tracker would miss.

## What it does

* A conversational companion that reads each check in and replies with one matched coping step, and offers a guided breathing exercise when it senses panic.
* A Patterns view that reads across entries and names the recurring catastrophic belief, the triggers behind it, and one small experiment to try.
* A safety layer: if an entry signals crisis, it stops the tips and surfaces the Tele-MANAS helpline (14416).
* A full offline fallback, so it never shows a blank screen.

## File structure

```
.
├── index.html        the whole app (one file: vanilla HTML, CSS, JS)
├── api/
│   └── gemini.js     Vercel serverless function that proxies to Gemini
├── package.json
├── README.md
└── .gitignore
```

## Deploy on Vercel

1. Push these files to a GitHub repo, keeping the structure above.
2. In Vercel, import the repo. No build settings are needed and no vercel.json is required.
3. In the project, open Settings, then Environment Variables, and add `GEMINI_API_KEY` with a key from Google AI Studio.
4. Deploy, then redeploy once so the variable takes effect.

## How replies are produced

The app tries three paths in order, then falls back:

1. The Vercel function at `/api/gemini`. This is the live path. It reads the key from the `GEMINI_API_KEY` env var and calls Gemini server side, so there is no CORS issue and no key in the page.
2. The built in model, which works only when the app runs inside the Claude environment.
3. Offline replies generated on the device, clearly tagged, when neither of the above is reachable.

The Gemini model id lives in `index.html` (CONFIG.geminiModel) and in `api/gemini.js`. The current default is `gemini-3.5-flash`. Confirm the live model name in Google AI Studio, since names change.

## Running locally

Opening `index.html` directly gives offline replies only, because there is no proxy and the built in path is not present. To test the live path locally, run it through Vercel with `vercel dev` after installing the Vercel CLI, with `GEMINI_API_KEY` set.

## Note

Settle is a supportive companion, not a doctor or a substitute for professional care.
