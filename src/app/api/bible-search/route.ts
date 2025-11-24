import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const MODEL = "gemini-2.5-flash"; // updated to use the requested model

function buildPrompt(query: string, language: string) {
  return `You are a deeply knowledgeable and biblically faithful assistant. Provide comprehensive information about the Bible word or topic: "${query}".
Respond entirely in ${language}.

Return ONLY valid JSON with this exact schema and no extra text:
{
  "query": string,
  "language": string,
  "definitions": string[],
  "related_verses": Array<{"ref": string, "text": string, "translation": string}>,
  "cross_references": Array<{"from": string, "to": string, "note": string}>,
  "topics": string[],
  "summary": string,
  "notes": string[]
}

Instructions:
- Be faithful to Scripture and avoid speculation.
- Prefer public domain translations (e.g., KJV) when possible; if citing other translations, include the translation name.
- "definitions": include concise meanings and doctrinal notes if applicable.
- "related_verses": include the most relevant passages with ref (Book Chapter:Verse), text, and translation.
- "cross_references": show connections across Scripture (e.g., themes, typologies, parallel passages).
- "topics": list thematic tags (e.g., salvation, grace, covenant).
- "summary": a clear overview tailored for seekers.
- "notes": include any important cautions or study tips.
`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const query = (body?.query ?? "").toString().trim();
    const language = (body?.language ?? "English").toString().trim();
    if (!query || query.length < 2) {
      return NextResponse.json({ error: "Please provide a longer search query (min 2 characters)." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key not configured on server" }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: MODEL });

    const prompt = buildPrompt(query, language);
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    });
    const text = result.response.text().trim();

    let data: any = null;
    // Primary parse attempt
    try {
      data = JSON.parse(text);
    } catch (e) {
      // Attempt to recover JSON from markdown code fence if present
      const match = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/```\s*([\s\S]*?)```/);
      if (match) {
        try {
          data = JSON.parse(match[1]);
        } catch {}
      }
    }

    // Validate basic shape and attach defaults
    const isObject = data && typeof data === "object";
    if (!isObject) {
      return NextResponse.json({
        query,
        language,
        summary: "We couldn't parse a structured answer. Here is the raw response.",
        raw: text,
      }, { status: 200 });
    }

    // Ensure required fields exist
    data.query = data.query ?? query;
    data.language = data.language ?? language;
    data.definitions = Array.isArray(data.definitions) ? data.definitions : [];
    data.related_verses = Array.isArray(data.related_verses) ? data.related_verses : [];
    data.cross_references = Array.isArray(data.cross_references) ? data.cross_references : [];
    data.topics = Array.isArray(data.topics) ? data.topics : [];
    data.summary = typeof data.summary === "string" ? data.summary : "";
    data.notes = Array.isArray(data.notes) ? data.notes : [];

    return NextResponse.json(data, { status: 200 });
  } catch (err: any) {
    const message = err?.message || "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}