import { NextRequest, NextResponse } from "next/server";
import { getGroqClient } from "@/lib/groq";

export const runtime = "nodejs";

const MAX_CHARS = 8000;

const LEVEL_PROMPTS: Record<string, string> = {
    mild: "Be gently sarcastic and mildly critical. Point out issues with a light touch, like a friendly mentor.",
    savage:
        "Be brutally honest and very sarcastic. Don't hold back, roast them hard but stay constructive.",
    nuclear:
        "Go absolutely nuclear. This is the most brutal, savage roast possible. Tear it apart completely but end with genuinely useful advice.",
};

export interface RoastResponse {
    overall: string;
    redFlags: string[];
    roast: string;
    advice: string;
    rating: number;
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        let cvText = body.cvText ?? "";
        const level = body.level ?? "savage";

        if (!cvText || cvText.length === 0) {
            return NextResponse.json(
                { error: "CV text is required." },
                { status: 400 }
            );
        }


        if (cvText.length > MAX_CHARS) {
            cvText = cvText.slice(0, MAX_CHARS);
        }

        const roastLevel = ["mild", "savage", "nuclear"].includes(level)
            ? level
            : "savage";

        const levelInstruction = LEVEL_PROMPTS[roastLevel];

        const systemPrompt = `You are a sarcastic but intelligent HR recruiter who roasts CVs brutally but constructively. Always give helpful improvement advice. ${levelInstruction}

IMPORTANT: You MUST respond with ONLY valid JSON, no markdown, no code fences. The JSON must have this exact structure:
{
  "overall": "A punchy one-paragraph overall verdict",
  "redFlags": ["red flag 1", "red flag 2", "red flag 3"],
  "roast": "The main roast paragraph — make it memorable and funny",
  "advice": "Genuinely helpful actionable advice paragraph",
  "rating": 4
}

The "rating" field must be an integer from 1 to 10. No extra fields. No markdown.`;

        const userPrompt = `Here is the CV to roast:\n\n${cvText}`;

        const completion = await getGroqClient().chat.completions.create({
            model: process.env.GROQ_MODEL || "llama3-70b-8192",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            temperature: 0.9,
            max_tokens: 1024,
        });

        const raw = completion.choices[0]?.message?.content ?? "";

        const cleaned = raw
            .replace(/^```json\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/```\s*$/i, "")
            .trim();

        let result: RoastResponse;
        try {
            result = JSON.parse(cleaned);
        } catch {
            return NextResponse.json(
                { error: "Failed to parse AI response. Please try again." },
                { status: 500 }
            );
        }

        if (
            !result.overall ||
            !Array.isArray(result.redFlags) ||
            !result.roast ||
            !result.advice ||
            typeof result.rating !== "number"
        ) {
            return NextResponse.json(
                { error: "Invalid AI response structure. Please try again." },
                { status: 500 }
            );
        }

        return NextResponse.json(result);
    } catch (error: unknown) {
        console.error("Roast API error:", error);
        const message =
            error instanceof Error ? error.message : "Unknown error occurred";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
