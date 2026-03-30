import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { decision } = await req.json();

    const prompt = `
      Analyze the following decision options and criteria. 
      Decision: ${decision.title}
      Description: ${decision.description}
      Options: ${JSON.stringify(decision.options.map((o: any) => ({ name: o.name, ratings: o.ratings, pros: o.pros, cons: o.cons })))}
      Criteria: ${JSON.stringify(decision.criteria)}

      Provide a JSON response with:
      1. "tradeoffs": A list of key tradeoffs between the top options.
      2. "suggestion": A one-paragraph intelligent recommendation.
      3. "recommendedOption": The name of the best option.
      4. "risks": A list of potential risks for the top pick.

      Format as valid JSON only.
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");
    return NextResponse.json(result);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return NextResponse.json({ error: "Failed to fetch AI analysis" }, { status: 500 });
  }
}
