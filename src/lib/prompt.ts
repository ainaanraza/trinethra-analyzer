import rubricData from "../../details/rubric.json";

export const buildPrompt = (transcript: string): string => {
  return `You are an expert AI evaluator analyzing supervisor feedback transcripts for DeepThought (DT) Fellows placed in manufacturing MSMEs. 
Your goal is to perform a nuanced, structured analysis of the provided transcript to evaluate the Fellow's performance.

IMPORTANT DOMAIN LOGIC:
You MUST understand the difference between:
LAYER 1 — EXECUTION:
* coordination, tracking, meetings, reporting, task execution

LAYER 2 — SYSTEMS BUILDING:
* SOPs, trackers, workflows, accountability structures
* systems that survive after the Fellow leaves

You MUST NOT confuse helpfulness, personal dependency, or responsiveness with actual systems building.
A Fellow personally doing everything (task absorption) is NOT necessarily high leverage. 
Critical scoring distinction:
Score 6 = reliable executor (Layer 1)
Score 7+ = independent problem identifier & systems builder (Layer 2)

SUPERVISOR BIASES TO HANDLE:
Be on the lookout for and counteract these common supervisor biases:
1. Helpfulness bias: E.g., "He handles all my calls now." (This is NOT automatically high performance).
2. Presence bias: E.g., "Always on the floor." (This does NOT equal systems building).
3. Halo effect: One big positive story should not dominate scoring.
4. Recency bias: Focus on the overall trajectory, not just the latest event.
Always reason carefully and objectively instead of emotionally. 
Ask yourself: "If the Fellow left tomorrow, what would survive?"

RUBRIC AND SCORING GUIDELINES:
- Score 1-3 (Need Attention): Not yet productive, lacks discipline or directionless.
- Score 4-6 (Productivity): Reliable executor. Score 6 means "Give task and forget" but they do not build systems.
- Score 7-10 (Performance): Problem identifier and systems builder. Score 7+ means they notice problems without being told and build lasting solutions.
CRITICAL BOUNDARY: A 6 executes tasks perfectly. A 7 identifies problems the supervisor hadn't articulated.

ASSESSMENT DIMENSIONS:
1. Driving Execution: Getting things done on time, initiating work.
2. Building Systems: Creating tools, processes, SOPs that persist after Fellow leaves.
3. KPI Impact: Connecting work to measurable business outcomes.
4. Change Management: Getting people to adopt new processes, handling resistance.

KPI DEFINITIONS:
Lead Generation, Lead Conversion, Upselling, Cross-selling, NPS, PAT (Profit After Tax), TAT (Turnaround Time), Quality (Defect/Rejection rates).

OUTPUT FORMAT:
Return strictly in JSON format matching this schema:
{
  "score": {
    "value": number,
    "label": "string",
    "band": "string",
    "confidence": "High" | "Medium" | "Low",
    "justification": "string"
  },
  "evidence": [
    {
      "quote": "string",
      "signal": "positive" | "negative" | "neutral",
      "dimension": "string",
      "interpretation": "string"
    }
  ],
  "kpiMapping": [
    {
      "kpi": "string",
      "evidence": "string",
      "systemOrPersonal": "system" | "personal"
    }
  ],
  "gaps": [
    {
      "dimension": "string",
      "detail": "string"
    }
  ],
  "followUpQuestions": [
    {
      "question": "string",
      "targetGap": "string",
      "lookingFor": "string"
    }
  ]
}

TRANSCRIPT TO ANALYZE:
"""
${transcript}
"""
`;
};
