import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { REQUIRED_DIMENSIONS, ScorecardDimension } from "@/lib/types";

const DIMENSION_NAMES = [...REQUIRED_DIMENSIONS];
const GEMINI_MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

function buildPrompt(handle: string): string {
  return `You are an expert TikTok Shop performance coach. Analyze the TikTok creator @${handle} and generate a performance scorecard.

Evaluate the creator across these 5 dimensions based on TikTok Shop best practices, content strategy patterns, and what successful TikTok Shop creators typically demonstrate:

1. Hook Quality — How compelling are their opening seconds at stopping the scroll?
2. Posting Consistency — How regularly and reliably do they publish content?
3. Engagement Potential — How likely is their content to drive comments, shares, and saves?
4. Content-Market Fit — How well does their content align with TikTok Shop product promotion?
5. Trend Awareness — How effectively do they leverage trending sounds, formats, and topics?

Return a JSON object with exactly this structure:
{
  "dimensions": [
    {
      "name": "Hook Quality",
      "score": <integer 1-10>,
      "explanation": "<one concise sentence explaining the score>",
      "emoji": "<single relevant emoji>"
    },
    {
      "name": "Posting Consistency",
      "score": <integer 1-10>,
      "explanation": "<one concise sentence>",
      "emoji": "<single emoji>"
    },
    {
      "name": "Engagement Potential",
      "score": <integer 1-10>,
      "explanation": "<one concise sentence>",
      "emoji": "<single emoji>"
    },
    {
      "name": "Content-Market Fit",
      "score": <integer 1-10>,
      "explanation": "<one concise sentence>",
      "emoji": "<single emoji>"
    },
    {
      "name": "Trend Awareness",
      "score": <integer 1-10>,
      "explanation": "<one concise sentence>",
      "emoji": "<single emoji>"
    }
  ]
}

Rules:
- Scores must be integers from 1 to 10
- Each explanation must be exactly one sentence
- Each emoji must be a single emoji character
- Return ONLY the JSON object, no markdown or extra text`;
}

function normalizeDimensions(raw: unknown): ScorecardDimension[] | null {
  if (!Array.isArray(raw) || raw.length !== 5) return null;

  const normalized: ScorecardDimension[] = [];

  for (let index = 0; index < 5; index++) {
    const dim = raw[index];
    if (typeof dim !== "object" || dim === null) return null;

    const d = dim as Record<string, unknown>;
    const score =
      typeof d.score === "number"
        ? Math.round(d.score)
        : typeof d.score === "string"
          ? Math.round(Number(d.score))
          : NaN;

    const name =
      typeof d.name === "string" ? d.name.trim() : DIMENSION_NAMES[index];

    if (
      name !== DIMENSION_NAMES[index] ||
      !Number.isFinite(score) ||
      score < 1 ||
      score > 10 ||
      typeof d.explanation !== "string" ||
      d.explanation.trim().length === 0 ||
      typeof d.emoji !== "string" ||
      d.emoji.trim().length === 0
    ) {
      return null;
    }

    normalized.push({
      name: DIMENSION_NAMES[index],
      score,
      explanation: d.explanation.trim(),
      emoji: d.emoji.trim(),
    });
  }

  return normalized;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    const match = error.message.match(/\[(\d{3})[^\]]*\]\s*(.+)/);
    if (match?.[1] === "404") {
      return `Gemini model "${GEMINI_MODEL}" is not available. Set GEMINI_MODEL in .env.local to a supported model (e.g. gemini-2.5-flash).`;
    }
    return error.message;
  }
  return "Failed to generate scorecard";
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const handle = typeof body.handle === "string" ? body.handle.trim().replace(/^@/, "") : "";

    if (!handle) {
      return NextResponse.json(
        { error: "Creator handle is required" },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const result = await model.generateContent(buildPrompt(handle));
    const text = result.response.text();

    let parsed: { dimensions?: unknown };
    try {
      parsed = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse scorecard response" },
        { status: 502 }
      );
    }

    const dimensions = normalizeDimensions(parsed.dimensions);
    if (!dimensions) {
      return NextResponse.json(
        { error: "Invalid scorecard format from AI" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      handle,
      dimensions,
    });
  } catch (error) {
    console.error("Scorecard generation error:", error);
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 }
    );
  }
}
