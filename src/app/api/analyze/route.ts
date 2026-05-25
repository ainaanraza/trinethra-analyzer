import { NextResponse } from "next/server";
import { buildPrompt } from "@/lib/prompt";
import { analyzeTranscript } from "@/lib/ollama";
import { analysisResultSchema } from "@/lib/schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { transcript } = body;

    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json({ error: "Invalid or missing transcript" }, { status: 400 });
    }

    const evaluationPrompt = buildPrompt(transcript);
    const MAX_RETRIES = 1;
    let attempt = 0;
    
    while (attempt <= MAX_RETRIES) {
      try {
        const rawResult = await analyzeTranscript(evaluationPrompt);
        
        let cleanedResult = rawResult.trim();
        if (cleanedResult.startsWith("```json")) {
          cleanedResult = cleanedResult.replace(/^```json/, "").replace(/```$/, "").trim();
        } else if (cleanedResult.startsWith("```")) {
          cleanedResult = cleanedResult.replace(/^```/, "").replace(/```$/, "").trim();
        }
        
        const parsedJson = JSON.parse(cleanedResult);
        const validationResult = analysisResultSchema.safeParse(parsedJson);

        if (validationResult.success) {
          return NextResponse.json(validationResult.data);
        } else if (attempt === MAX_RETRIES) {
          console.error("Zod validation failed:", validationResult.error);
          return NextResponse.json({ 
            error: "AI output did not match expected schema.", 
            details: validationResult.error.format(),
            rawOutput: parsedJson
          }, { status: 500 });
        }
      } catch (err) {
        if (attempt === MAX_RETRIES) {
          return NextResponse.json({ 
            error: "Failed to parse structured output from AI.", 
            rawOutput: String(err)
          }, { status: 500 });
        }
      }
      attempt++;
    }

  } catch (error) {
    console.error("Error in analyze route:", error);
    const errorMessage = error instanceof Error ? error.message : String(error) || "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
