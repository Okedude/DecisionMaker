import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { optionName, category } = await req.json();

    const prompt = `
      User is deciding on: ${optionName} (${category}).
      Generate a realistic list of pros and cons for this choice.
      
      Provide a JSON response with:
      1. "pros": A list of 4-5 realistic pros.
      2. "cons": A list of 3-4 realistic cons.
      3. "risks": A list of 2-3 risks.

      Format as valid JSON only.
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Pros/Cons AI Error:", error);
    return NextResponse.json({ 
      error: "Failed to generate pros and cons",
      details: error.message || String(error)
    }, { status: 500 });
  }
}
