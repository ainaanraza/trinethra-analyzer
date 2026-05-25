import sampleData from "../../details/sample-transcripts.json";

export const samples = sampleData.transcripts.map((t, i) => ({
  id: t.id,
  name: `Sample ${i + 1}: ${t.fellow.name} at ${t.company.name}`,
  text: t.transcript
}));
