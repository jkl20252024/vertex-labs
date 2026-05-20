"use client";

import { useState, useEffect } from "react";

export default function Builder() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [previewCode, setPreviewCode] = useState("");

  // simple protection (temporary)
  useEffect(() => {
    const loggedIn = true; // later we replace with real auth
    if (!loggedIn) {
      window.location.href = "/login";
    }
  }, []);

  function downloadCode() {
    if (!output?.code) return;

    const blob = new Blob([output.code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "vibecoder-site.tsx";
    a.click();

    URL.revokeObjectURL(url);
  }

  async function generate() {
  if (!prompt) return;

  setOutput(null);
  setLoading(true);

  let fullText = "";

  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3",
      stream: true,
      prompt: `
You are VibeCoder AI.

Return ONLY valid JSON:
{
  "plan": ["step 1", "step 2", "step 3", "step 4"],
  "code": "React + Tailwind code only"
}

No explanations. JSON only.

User request:
${prompt}
      `,
    }),
  });

  const reader = res.body?.getReader();
  const decoder = new TextDecoder("utf-8");

  if (!reader) return;

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    fullText += chunk;
  }

  try {
    const jsonStart = fullText.indexOf("{");
    const jsonEnd = fullText.lastIndexOf("}");

    const clean = fullText.slice(jsonStart, jsonEnd + 1);
    const parsed = JSON.parse(clean);

    setOutput(parsed);
    setPreviewCode(parsed.code);
  } catch (err) {
    setOutput({
      plan: ["AI response failed parsing"],
      code: fullText,
    });
  }

  setLoading(false);
}

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 flex justify-center">
    <div className="w-full max-w-4xl">

<div className="mb-10">
  <h1 className="text-4xl font-bold tracking-tight">
    VibeCoder
  </h1>

  <p className="text-white/60 mt-2">
    Turn ideas into real websites using AI
  </p>
</div>

<div className="flex gap-3 mb-10 p-4 rounded-2xl border border-white/10 bg-white/5">
  <input
    value={prompt}
    onChange={(e) => setPrompt(e.target.value)}
    placeholder="Describe your website..."
    className="flex-1 bg-transparent outline-none text-white"
  />

  <button
    onClick={generate}
    className="px-6 py-2 rounded-xl bg-white text-black font-semibold hover:scale-105 transition"
  >
    Generate
  </button>
</div>
{loading && (
  <div className="mt-10 p-6 rounded-xl border border-white/10 bg-white/5">
    <p className="text-white/70 animate-pulse">
      VibeCoder is thinking...
    </p>
  </div>
)}

      {/* OUTPUT */}
      {output && (
        <div className="space-y-6">

<div className="p-6 rounded-2xl border border-white/10 bg-white/5">
  <h2 className="text-lg font-semibold mb-3">Plan</h2>

  <ul className="space-y-2 text-white/70">
    {output.plan.map((i: string, idx: number) => (
      <li key={idx} className="pl-3 border-l border-white/20">
        {i}
      </li>
    ))}
  </ul>
</div>

<div className="p-6 rounded-2xl border border-white/10 bg-white/5">
  <div className="flex justify-between items-center mb-3">
    <h2 className="text-lg font-semibold">Code</h2>
    {previewCode && (
  <div className="p-6 rounded-2xl border border-white/10 bg-white/5 mt-6">
    <h2 className="text-lg font-semibold mb-3">Live Preview</h2>

    <iframe
      className="w-full h-[500px] rounded-xl bg-white"
      srcDoc={`
        <html>
          <head>
            <script src="https://cdn.tailwindcss.com"></script>
          </head>
          <body>
            ${previewCode}
          </body>
        </html>
      `}
    />
  </div>
)}

<div className="flex gap-2">
  <button
    onClick={() => navigator.clipboard.writeText(output.code)}
    className="text-xs px-3 py-1 rounded bg-white text-black"
  >
    Copy
  </button>

  <button
    onClick={downloadCode}
    className="text-xs px-3 py-1 rounded border border-white/20 hover:bg-white/10"
  >
    Download
  </button>
</div>
  </div>

  <pre className="text-white/70 text-sm overflow-x-auto whitespace-pre-wrap leading-relaxed">
    {output.code}
  </pre>
</div>

        </div>
      )}

    </div>
    </main>
  );
}