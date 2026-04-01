import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
function getClient() { return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "", baseURL: "https://api.deepseek.com/v1" }); }

export async function POST(req: NextRequest) {
  try {
    const { topic, perspective, style } = await req.json();
    const prompt = `Write a Wikipedia-style article:\nTopic: ${topic || "Subject of article"}\nPerspective: ${perspective || "Neutral third-person"}\nStyle: ${style || "Encyclopedic and well-referenced"}\n\nStructure with: Lead paragraph summary, infobox data (described), sections with headings, citations placeholders [1], and see-also links. Maintain encyclopedic tone throughout.`;
    const completion = await getClient().chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.5 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "No output." });
  } catch (e) { return NextResponse.json({ error: "Failed" }, { status: 500 }); }
}
