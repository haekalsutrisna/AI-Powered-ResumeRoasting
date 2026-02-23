"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import RoastCard from "@/components/RoastCard";
import type { RoastResponse } from "@/app/api/roast/route";

const ROAST_LEVELS = [
  { id: "mild", label: "Mild", emoji: "😏", desc: "Gentle nudge" },
  { id: "savage", label: "Savage", emoji: "🔥", desc: "No mercy" },
  { id: "nuclear", label: "Nuclear", emoji: "☢️", desc: "Total annihilation" },
] as const;

type RoastLevel = (typeof ROAST_LEVELS)[number]["id"];

const MAX_FILE_MB = 5;

export default function HomePage() {
  const [cvText, setCvText] = useState("");
  const [level, setLevel] = useState<RoastLevel>("savage");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RoastResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRoast = async () => {
    if (!cvText.trim()) {
      setError("Please paste your CV text first.");
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cvText,
          level,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      setResult(data as RoastResponse);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
        <div className="animated-gradient" />
      </div>

      <div className="container mx-auto px-4 py-12 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-orange-500 text-sm font-semibold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10">
            <span>AI-Powered Career Destruction</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black text-white mb-4 leading-tight">
            🔥 Brutal CV
            <span className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Roaster
            </span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mx-auto leading-relaxed">
            Paste your CV and get absolutely{" "}
            <span className="text-orange-400 font-semibold">destroyed</span> by
            our sarcastic AI recruiter. Brutally honest. Surprisingly helpful.
          </p>
        </div>

        {/* Main Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-6">
          {/* Roast Level Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              Roast Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {ROAST_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevel(lvl.id)}
                  className={`relative p-3 rounded-xl border-2 transition-all duration-200 text-center ${level === lvl.id
                    ? "border-orange-500 bg-orange-500/15 shadow-lg shadow-orange-500/20"
                    : "border-zinc-700 bg-zinc-800/50 hover:border-zinc-500"
                    }`}
                >
                  <div className="text-2xl mb-1">{lvl.emoji}</div>
                  <div
                    className={`font-bold text-sm ${level === lvl.id ? "text-orange-400" : "text-zinc-300"
                      }`}
                  >
                    {lvl.label}
                  </div>
                  <div className="text-zinc-500 text-xs">{lvl.desc}</div>
                  {level === lvl.id && (
                    <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* CV Text Area */}
          <div className="mb-6">
            <label htmlFor="cv-text" className="block text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
              Your CV Content
            </label>
            <textarea
              id="cv-text"
              value={cvText}
              onChange={(e) => {
                setCvText(e.target.value);
                setError(null);
              }}
              placeholder="Paste your CV text here... (Experience, Skills, Education, etc.)"
              className="w-full h-64 p-4 rounded-2xl bg-zinc-800/50 border-2 border-zinc-700 text-zinc-200 placeholder:text-zinc-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all duration-200 resize-none"
            />
            <div className="flex justify-between mt-2 px-1">
              <p className="text-zinc-500 text-xs">Max 8,000 characters</p>
              <p className={`text-xs ${cvText.length > 8000 ? "text-red-400" : "text-zinc-500"}`}>
                {cvText.length.toLocaleString()} / 8,000
              </p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 text-sm">
              ⚠️ {error}
            </div>
          )}

          {/* Roast Button */}
          <button
            id="roast-btn"
            onClick={handleRoast}
            disabled={loading || !cvText.trim()}
            className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-200
              bg-gradient-to-r from-orange-500 to-red-600
              hover:from-orange-400 hover:to-red-500
              disabled:opacity-50 disabled:cursor-not-allowed
              shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50
              text-white active:scale-[0.98]"
          >
            {loading ? "Roasting..." : "🔥 Roast My CV"}
          </button>
        </div>

        {/* Loading */}
        {loading && <Loader />}

        {/* Result */}
        {result && !loading && <RoastCard result={result} />}


        {/* Footer */}
        <p className="text-center text-zinc-600 text-xs mt-10">
          Powered by{" "}
          <a
            href="https://groq.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-orange-500 transition-colors"
          >
            Groq AI
          </a>{" "}
          · No files stored · Text extracted locally
        </p>
      </div>
    </main>
  );
}
