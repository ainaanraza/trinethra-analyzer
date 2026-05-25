import { z } from "zod";

export const scoreSchema = z.object({
  value: z.number().describe("Numeric score based on the rubric, usually 1 to 10."),
  label: z.string().describe("Short label for the score (e.g., 'Reliable Executor', 'Independent Problem Identifier')."),
  band: z.string().describe("Score band, e.g., '6-7'."),
  confidence: z.string().describe("Confidence level in the score: 'High', 'Medium', or 'Low'."),
  justification: z.string().describe("Detailed paragraph explaining why this score was assigned."),
});

export const evidenceSchema = z.object({
  quote: z.string().describe("Exact quote from the supervisor transcript."),
  signal: z.enum(["positive", "negative", "neutral"]).describe("Whether this evidence is positive, negative, or neutral."),
  dimension: z.string().describe("The dimension of evaluation this maps to (e.g., 'Execution', 'Systems Building')."),
  interpretation: z.string().describe("How this quote should be interpreted in the context of the evaluation."),
});

export const kpiMappingSchema = z.object({
  kpi: z.string().describe("The specific KPI mentioned or implied."),
  evidence: z.string().describe("The evidence linking to this KPI."),
  systemOrPersonal: z.enum(["system", "personal"]).describe("Whether the Fellow built a system that survives them, or if it's personal dependency."),
});

export const gapSchema = z.object({
  dimension: z.string().describe("The missing or unclear evaluation dimension."),
  detail: z.string().describe("Details about what information is missing to evaluate this dimension properly."),
});

export const followUpQuestionSchema = z.object({
  question: z.string().describe("A specific question to ask the supervisor to clarify the gap."),
  targetGap: z.string().describe("The gap this question addresses."),
  lookingFor: z.string().describe("What specific insight or evidence the question is looking for."),
});

export const analysisResultSchema = z.object({
  score: scoreSchema,
  evidence: z.array(evidenceSchema),
  kpiMapping: z.array(kpiMappingSchema),
  gaps: z.array(gapSchema),
  followUpQuestions: z.array(followUpQuestionSchema),
});

export type ScoreType = z.infer<typeof scoreSchema>;
export type EvidenceType = z.infer<typeof evidenceSchema>;
export type KpiMappingType = z.infer<typeof kpiMappingSchema>;
export type GapType = z.infer<typeof gapSchema>;
export type FollowUpQuestionType = z.infer<typeof followUpQuestionSchema>;
export type AnalysisResultType = z.infer<typeof analysisResultSchema>;
