const fs = require('fs');
const path = require('path');

const rubricPath = path.join(__dirname, 'details', 'rubric.json');
const transcriptPath = path.join(__dirname, 'details', 'sample-transcripts.json');

const rubricData = JSON.parse(fs.readFileSync(rubricPath, 'utf8'));
const transcriptData = JSON.parse(fs.readFileSync(transcriptPath, 'utf8'));

const transcript = transcriptData.transcripts[0].transcript;

const prompt = `You are an expert AI evaluator analyzing supervisor feedback transcripts for DeepThought (DT) Fellows placed in manufacturing MSMEs. 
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
${JSON.stringify(rubricData.rubric, null, 2)}

ASSESSMENT DIMENSIONS (For Gap Analysis):
${JSON.stringify(rubricData.assessmentDimensions, null, 2)}

KPI DEFINITIONS (For KPI Mapping):
${JSON.stringify(rubricData.kpis, null, 2)}

OUTPUT FORMAT:
You must return the analysis strictly in JSON format.

TRANSCRIPT TO ANALYZE:
"""
${transcript}
"""
`;

async function test() {
  console.log("Sending prompt of length:", prompt.length);
  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false,
      }),
    });
    if (!response.ok) {
      console.error("HTTP Error:", response.status, response.statusText);
      const text = await response.text();
      console.error("Body:", text);
      return;
    }
    const data = await response.json();
    console.log("Success! Response snippet:", data.response.substring(0, 100));
  } catch (err) {
    console.error("Fetch failed with error:", err.message);
  }
}

test();
