"use client";

import { useState } from "react";
import type { RoastResponse } from "@/app/api/roast/route";

interface RoastCardProps {
    result: RoastResponse;
}

function FlameRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
                <span
                    key={i}
                    className={`text-xl transition-all ${i < rating ? "opacity-100" : "opacity-20"
                        }`}
                >
                    🔥
                </span>
            ))}
            <span className="ml-2 text-orange-400 font-bold text-lg">{rating}/10</span>
        </div>
    );
}

export default function RoastCard({ result }: RoastCardProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const text = `🔥 CV ROAST RESULT 🔥

📊 OVERALL: ${result.overall}

🚩 RED FLAGS:
${result.redFlags.map((f) => `• ${f}`).join("\n")}

🔥 THE ROAST:
${result.roast}

💡 ADVICE:
${result.advice}

⭐ RATING: ${result.rating}/10`;

        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="w-full max-w-2xl mx-auto space-y-4 animate-fade-in">
            {/* Header */}
            <div className="glass-card rounded-2xl p-5 border border-orange-500/30">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        🎯 <span>Verdict</span>
                    </h2>
                    <FlameRating rating={result.rating} />
                </div>
                <p className="text-zinc-300 leading-relaxed">{result.overall}</p>
            </div>

            {/* Red Flags */}
            {result.redFlags.length > 0 && (
                <div className="glass-card rounded-2xl p-5 border border-red-500/30">
                    <h2 className="text-xl font-bold text-red-400 flex items-center gap-2 mb-3">
                        🚩 <span>Red Flags</span>
                    </h2>
                    <ul className="space-y-2">
                        {result.redFlags.map((flag, i) => (
                            <li key={i} className="flex items-start gap-2 text-zinc-300">
                                <span className="text-red-400 mt-0.5 flex-shrink-0">▸</span>
                                <span>{flag}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* The Roast */}
            <div className="glass-card rounded-2xl p-5 border border-orange-500/40">
                <h2 className="text-xl font-bold text-orange-400 flex items-center gap-2 mb-3">
                    🔥 <span>The Roast</span>
                </h2>
                <p className="text-zinc-200 leading-relaxed italic">
                    &ldquo;{result.roast}&rdquo;
                </p>
            </div>

            {/* Advice */}
            <div className="glass-card rounded-2xl p-5 border border-emerald-500/30">
                <h2 className="text-xl font-bold text-emerald-400 flex items-center gap-2 mb-3">
                    💡 <span>Constructive Advice</span>
                </h2>
                <p className="text-zinc-300 leading-relaxed">{result.advice}</p>
            </div>

            {/* Copy Button */}
            <button
                onClick={handleCopy}
                className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200
          bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white border border-zinc-600
          hover:border-zinc-400 flex items-center justify-center gap-2"
            >
                {copied ? (
                    <>
                        <span>✅</span>
                        <span>Copied to clipboard!</span>
                    </>
                ) : (
                    <>
                        <span>📋</span>
                        <span>Copy Roast to Clipboard</span>
                    </>
                )}
            </button>
        </div>
    );
}
