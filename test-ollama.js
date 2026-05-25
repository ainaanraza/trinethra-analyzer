const fetch = require("node-fetch"); // node 18 has native fetch but just in case we'll rely on global fetch

async function test() {
  console.log("Starting Ollama request...");
  const start = Date.now();
  try {
    const response = await fetch("http://127.0.0.1:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: "Respond with a simple JSON object: {\"status\": \"ok\"}",
        stream: false,
        format: "json",
      }),
    });
    const data = await response.json();
    console.log("Response:", data.response);
    console.log(`Took ${(Date.now() - start) / 1000} seconds`);
  } catch (e) {
    console.error("Error:", e);
  }
}
test();
