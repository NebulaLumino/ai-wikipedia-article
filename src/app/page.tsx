"use client";
import { useState } from "react";

export default function WikipediaArticlePage() {
  const [topic, setTopic] = useState("");
  const [perspective, setPerspective] = useState("Neutral third-person");
  const [style, setStyle] = useState("Encyclopedic");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, perspective, style }),
    });
    const data = await res.json();
    setOutput(data.result || data.error);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-950 to-black text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-300 mb-2">AI Wikipedia Article</h1>
        <p className="text-slate-400 mb-8">Generate encyclopedic articles in Wikipedia style</p>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-slate-900/60 border border-indigo-500/20 rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Topic *</label>
              <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Subject of the article"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Perspective</label>
              <select value={perspective} onChange={e => setPerspective(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500">
                {["Neutral third-person","Historical overview","Scientific summary"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Style</label>
              <select value={style} onChange={e => setStyle(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500">
                {["Encyclopedic","Comprehensive","Brief overview"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={handleGenerate} disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Writing article..." : "Write Wikipedia Article"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-indigo-500/20 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-indigo-300 mb-4">Article</h2>
            {output ? (
              <pre className="text-slate-200 text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[600px] overflow-y-auto">{output}</pre>
            ) : (
              <div className="text-slate-500 flex items-center justify-center h-64">Article will appear here...</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
