// Vercel serverless function: proxies the browser to Google Gemini.
// Why this exists: a browser cannot call Gemini directly (CORS), so the page
// calls this same-origin function instead. The key stays here, in an env var,
// never in the page.
//
// Setup: in your Vercel project, Settings -> Environment Variables,
//        add  GEMINI_API_KEY = <your key from Google AI Studio>, then redeploy.

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "POST only" });
    return;
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    res.status(500).json({ error: "GEMINI_API_KEY is not set in this Vercel project" });
    return;
  }

  try {
    const { system, messages, model } = req.body || {};

    const body = {
      systemInstruction: { parts: [{ text: system || "" }] },
      contents: (messages || []).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content || "" }]
      })),
      generationConfig: { temperature: 0.7, maxOutputTokens: 1000, responseMimeType: "application/json" }
    };

    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      (model || "gemini-3.5-flash") +
      ":generateContent";

    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(body)
    });

    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
};
