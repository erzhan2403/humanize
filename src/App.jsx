import { useState, useCallback } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────

const TONES = [
  { id: "casual",  emoji: "😊", label: "Casual",  desc: "Relaxed, like talking to a friend" },
  { id: "neutral", emoji: "✍️", label: "Natural", desc: "Clear and human, no jargon" },
  { id: "formal",  emoji: "💼", label: "Formal",  desc: "Professional but genuinely human" },
];

const TONE_PROMPTS = {
  casual:  "relaxed and conversational — like a smart friend explaining something over coffee",
  neutral: "clear and natural — like a good blogger or journalist, no jargon, no stiffness",
  formal:  "polished and professional, but still written by a real human — not a robot in a suit",
};

const AI_TELLS = [
  "certainly", "of course", "absolutely", "moreover", "furthermore",
  "in conclusion", "it's worth noting", "it's important to note",
  "delve", "leverage", "utilize", "in today's world", "i'd be happy",
  "as an ai", "i'd be glad", "rest assured", "indeed",
  "straightforward", "crucial", "game-changer", "boundaries",
  "tapestry", "nuanced", "multifaceted", "embark", "foster",
  "landscape", "paradigm", "groundbreaking", "revolutionary", " — ",
];

const SAMPLE_TEXT = `Certainly! I'd be happy to help you understand the key concepts of effective communication. It's worth noting that in today's fast-paced world, the ability to convey ideas clearly is more important than ever. Moreover, leveraging proper communication strategies can significantly enhance your professional relationships. Furthermore, it's important to note that active listening plays a crucial role in this process. In conclusion, by implementing these methodologies, you can achieve optimal outcomes in both personal and professional contexts.`;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function detectTells(text) {
  const lower = text.toLowerCase();
  return AI_TELLS.filter((t) => lower.includes(t));
}

function buildSystemPrompt(tone) {
  return `You are a text humanizer. Your only job is to rewrite AI-generated text so it sounds like it was written by a real person.

Transformations to apply:
- Remove AI openers: "Certainly!", "Of course!", "Absolutely!", "I'd be happy to", "I'd be glad to", "As an AI"
- Remove filler transitions: "Moreover,", "Furthermore,", "In conclusion,", "It's worth noting that", "It's important to note that", "Rest assured that", "Indeed,"
- Kill clichés: "in today's fast-paced world", "in today's digital age", "at the end of the day", "it goes without saying"
- Replace robotic words: "utilize" → "use", "leverage" → simpler word, "implement" → "do/build/set up", "facilitate" → "help", "endeavor" → "try", "straightforward" → "simple/easy/clear", "crucial" → "important/key", "game-changer" → describe why it matters instead
- Em dashes (—) are a strong AI tell — replace them with commas, periods, or rewrite the sentence. Use a regular hyphen (-) only where grammatically needed.
- Avoid starting multiple sentences with "I". Vary sentence subjects.
- Don't mirror the user's phrasing back at them at the start of the response.
- Replace overused AI words: "boundaries", "delve", "tapestry", "nuanced", "multifaceted", "embark", "foster", "landscape", "paradigm", "groundbreaking", "revolutionary"
- Break up very long sentences. Mix short, punchy ones with longer flowing ones.
- Add natural contractions where they fit: it's, don't, you'll, we've, they're, can't
- Convert bullet-heavy lists to flowing prose when it reads better
- Cut filler: "overall", "essentially", "basically", "needless to say", "in order to" → "to"
- Keep ALL key information and meaning. Don't add new ideas.
- Target tone: ${TONE_PROMPTS[tone]}

Output ONLY the rewritten text. No preamble. No explanation. No quotes.`;
}

// ─── API Key Screen ───────────────────────────────────────────────────────────

function ApiKeyScreen({ onSave }) {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmed = key.trim();
    if (!trimmed.startsWith("sk-ant-")) {
      setError("Anthropic API keys start with sk-ant-");
      return;
    }
    sessionStorage.setItem("anthropic_api_key", trimmed);
    onSave(trimmed);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F6F4EF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      padding: "24px",
    }}>
      <div style={{
        background: "white",
        borderRadius: 16,
        padding: "40px 48px",
        maxWidth: 460,
        width: "100%",
        border: "1.5px solid #E6E1D8",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{
            width: 40, height: 40,
            background: "linear-gradient(135deg, #7B6CF6, #F7A84A)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20, color: "white", fontWeight: 700,
          }}>H</div>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.4px" }}>Humanize</span>
        </div>

        <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, letterSpacing: "-0.4px" }}>
          Add your API key
        </h2>
        <p style={{ margin: "0 0 24px", fontSize: 14, color: "#6B6660", lineHeight: 1.6 }}>
          Humanize uses the Anthropic API directly from your browser.
          Your key is stored only in this session and never leaves your device.
        </p>

        <label style={{ fontSize: 13, fontWeight: 600, color: "#3A3630", display: "block", marginBottom: 8 }}>
          Anthropic API Key
        </label>
        <input
          type="password"
          value={key}
          onChange={(e) => { setKey(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          placeholder="sk-ant-api03-..."
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: 8,
            border: error ? "1.5px solid #E05050" : "1.5px solid #E0DAD0",
            fontSize: 14,
            outline: "none",
            fontFamily: "monospace",
            background: "#FAFAF7",
            boxSizing: "border-box",
          }}
        />
        {error && (
          <p style={{ margin: "6px 0 0", fontSize: 12, color: "#E05050" }}>{error}</p>
        )}

        <button
          onClick={handleSave}
          disabled={!key.trim()}
          style={{
            width: "100%",
            marginTop: 16,
            padding: "12px",
            borderRadius: 8,
            border: "none",
            background: key.trim()
              ? "linear-gradient(135deg, #7B6CF6, #9B7DF8)"
              : "#C8C4DC",
            color: "white",
            fontSize: 15,
            fontWeight: 600,
            cursor: key.trim() ? "pointer" : "default",
            boxShadow: key.trim() ? "0 4px 16px rgba(123,108,246,0.35)" : "none",
          }}
        >
          Get started →
        </button>

        <p style={{ margin: "16px 0 0", fontSize: 12, color: "#9B9489", textAlign: "center", lineHeight: 1.6 }}>
          Don't have a key?{" "}
          <a
            href="https://console.anthropic.com/settings/keys"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#7B6CF6" }}
          >
            Get one from Anthropic Console
          </a>
          . Free tier available.
        </p>
      </div>
    </div>
  );
}

// ─── Spinner ─────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <div style={{
      width: 15, height: 15,
      border: "2px solid rgba(255,255,255,0.35)",
      borderTop: "2px solid white",
      borderRadius: "50%",
      animation: "spin 0.65s linear infinite",
      display: "inline-block",
    }} />
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [apiKey, setApiKey] = useState(
    () => sessionStorage.getItem("anthropic_api_key") || ""
  );
  const [input, setInput]     = useState("");
  const [output, setOutput]   = useState("");
  const [tone, setTone]       = useState("neutral");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied]   = useState(false);
  const [error, setError]     = useState("");

  const tells = detectTells(input);

  const humanize = useCallback(async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 2048,
          system: buildSystemPrompt(tone),
          messages: [{ role: "user", content: input }],
        }),
      });

      if (res.status === 401) {
        setError("Invalid API key. Click the key icon above to update it.");
        return;
      }

      const data = await res.json();
      const text = data.content?.find((b) => b.type === "text")?.text || "";
      if (!text) throw new Error("Empty response");
      setOutput(text);
    } catch (e) {
      if (!error) setError("Something went wrong. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [input, tone, loading, apiKey]);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") humanize();
  };

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clear = () => { setInput(""); setOutput(""); setError(""); };

  const resetKey = () => {
    sessionStorage.removeItem("anthropic_api_key");
    setApiKey("");
  };

  if (!apiKey) {
    return <ApiKeyScreen onSave={setApiKey} />;
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      style={{
        minHeight: "100vh",
        background: "#F6F4EF",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: "#1A1A1A",
      }}
    >
      {/* ── Header ── */}
      <header style={{
        background: "#FDFCF9",
        borderBottom: "1px solid #E6E1D8",
        padding: "18px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 34, height: 34,
            background: "linear-gradient(135deg, #7B6CF6, #F7A84A)",
            borderRadius: 9,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, color: "white", fontWeight: 700,
          }}>H</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.4px" }}>
              Humanize
            </div>
            <div style={{ fontSize: 11, color: "#9B9489" }}>
              GPT text → natural human writing
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "#9B9489", background: "#EDEAE3", borderRadius: 5, padding: "3px 10px" }}>
            ⌘ Enter to run
          </span>
          <button
            onClick={resetKey}
            title="Change API key"
            style={{
              fontSize: 12, color: "#6B6660",
              border: "1px solid #DDD8CE", borderRadius: 6,
              padding: "5px 12px", cursor: "pointer",
              background: "white",
            }}
          >
            🔑 API key
          </button>
          <a
            href="https://github.com/yourusername/humanize"
            target="_blank"
            rel="noreferrer"
            style={{
              fontSize: 12, color: "#6B6660",
              border: "1px solid #DDD8CE", borderRadius: 6,
              padding: "5px 12px", textDecoration: "none",
              background: "white",
            }}
          >
            ⭐ GitHub
          </a>
        </div>
      </header>

      <main style={{ maxWidth: 1140, margin: "0 auto", padding: "28px 24px 60px" }}>

        {/* ── Tone selector ── */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "#8A8479", marginRight: 6 }}>Tone:</span>
          {TONES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTone(t.id)}
              title={t.desc}
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                border: tone === t.id ? "2px solid #7B6CF6" : "1.5px solid #E0DAD0",
                background: tone === t.id ? "#EDE8FF" : "white",
                color: tone === t.id ? "#5B4ED8" : "#5A5450",
                fontSize: 13,
                fontWeight: tone === t.id ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        {/* ── Two panels ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          borderRadius: 14,
          overflow: "hidden",
          border: "1.5px solid #E0DAD0",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        }}>
          {/* INPUT */}
          <div style={{ background: "#EEF2FF", display: "flex", flexDirection: "column", borderRight: "1px solid #D5D0F0" }}>
            <div style={{
              padding: "11px 16px",
              background: "#E4E8FF",
              borderBottom: "1px solid #D5D0F0",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#6670B8", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                🤖 AI / GPT text
              </span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {tells.length > 0 && (
                  <span
                    title={`Detected: ${tells.join(", ")}`}
                    style={{ fontSize: 11, background: "#DDD8FF", color: "#6B5EE0", borderRadius: 10, padding: "2px 8px", cursor: "default" }}
                  >
                    ⚠️ {tells.length} AI phrase{tells.length > 1 ? "s" : ""} found
                  </span>
                )}
                {input
                  ? <span style={{ fontSize: 11, color: "#8A86B8" }}>{wordCount(input)} words</span>
                  : (
                    <button
                      onClick={() => setInput(SAMPLE_TEXT)}
                      style={{ fontSize: 11, color: "#8A86B8", background: "none", border: "none", cursor: "pointer", padding: 0, textDecoration: "underline" }}
                    >
                      try an example
                    </button>
                  )
                }
              </div>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={"Paste your AI-generated text here…\n\nExample:\n\"Certainly! I'd be happy to help. It's worth noting that in today's fast-paced world, leveraging these methodologies is crucial for achieving optimal outcomes…\""}
              style={{
                flex: 1, padding: "18px",
                border: "none", outline: "none", resize: "none",
                fontSize: 14, lineHeight: 1.75,
                background: "transparent", color: "#2A2860",
                fontFamily: "inherit", minHeight: 420,
              }}
            />
          </div>

          {/* OUTPUT */}
          <div style={{ background: output ? "#FFFBF2" : "#FDFCF9", display: "flex", flexDirection: "column" }}>
            <div style={{
              padding: "11px 16px",
              background: output ? "#FFF4D6" : "#F5F3EE",
              borderBottom: `1px solid ${output ? "#EDD8A0" : "#E6E1D8"}`,
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: output ? "#A07820" : "#9B9489", letterSpacing: "0.8px", textTransform: "uppercase" }}>
                ✍️ Human text
              </span>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {output && <span style={{ fontSize: 11, color: "#B09060" }}>{wordCount(output)} words</span>}
                {output && (
                  <button
                    onClick={copy}
                    style={{
                      fontSize: 11,
                      color: copied ? "#4CAF50" : "#8A8068",
                      background: copied ? "#E8F5E9" : "#FFF0C8",
                      border: `1px solid ${copied ? "#A5D6A7" : "#DEC880"}`,
                      cursor: "pointer", padding: "2px 10px",
                      borderRadius: 5, fontWeight: 500,
                    }}
                  >
                    {copied ? "✓ Copied" : "Copy"}
                  </button>
                )}
              </div>
            </div>
            <div style={{
              flex: 1, padding: "18px",
              fontSize: 14, lineHeight: 1.75,
              color: output ? "#1E1500" : "#C0BAB0",
              overflowY: "auto", whiteSpace: "pre-wrap", minHeight: 420,
            }}>
              {error
                ? <span style={{ color: "#D04040" }}>{error}</span>
                : output || (loading
                    ? <span style={{ color: "#A09080" }}>Working on it…</span>
                    : "Your humanized text will appear here.")}
            </div>
          </div>
        </div>

        {/* ── Action bar ── */}
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
          {(input || output) && (
            <button
              onClick={clear}
              style={{ fontSize: 13, color: "#9B9489", background: "none", border: "none", cursor: "pointer", padding: "4px 8px" }}
            >
              ↩ Clear
            </button>
          )}
          <button
            onClick={humanize}
            disabled={!input.trim() || loading}
            style={{
              padding: "12px 36px",
              borderRadius: 10, border: "none",
              background: (!input.trim() || loading) ? "#C8C4DC" : "linear-gradient(135deg, #7B6CF6, #9B7DF8)",
              color: "white", fontSize: 15, fontWeight: 600,
              cursor: (!input.trim() || loading) ? "default" : "pointer",
              boxShadow: (!input.trim() || loading) ? "none" : "0 4px 18px rgba(123,108,246,0.4)",
              transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: 8,
            }}
          >
            {loading ? <><Spinner /> Processing…</> : "✦ Humanize text"}
          </button>
        </div>

        {/* ── Footer tags ── */}
        <div style={{ marginTop: 32, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
          {["Removes AI phrases", "Sounds like a real person", "Preserves meaning", "3 tone levels", "Open source"].map((tag) => (
            <span key={tag} style={{
              fontSize: 11, color: "#8A8479",
              background: "white", border: "1px solid #E0DAD0",
              borderRadius: 999, padding: "4px 12px",
            }}>{tag}</span>
          ))}
        </div>
      </main>

      <style>{`
        * { box-sizing: border-box; }
        textarea::placeholder { color: #8A86B8; font-size: 13px; }
        button:hover:not(:disabled) { filter: brightness(0.96); }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
