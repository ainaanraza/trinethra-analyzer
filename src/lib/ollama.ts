import * as http from "http";

export async function analyzeTranscript(prompt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const payload = JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false,
        format: "json",
        options: {
          num_ctx: 4096
        }
      });

      const req = http.request(
        {
          hostname: "127.0.0.1",
          port: 11434,
          path: "/api/generate",
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(payload)
          },
          timeout: 0 // Disable all timeouts
        },
        (res) => {
          if (res.statusCode && res.statusCode >= 400) {
            return reject(new Error(`Ollama API error: ${res.statusCode}`));
          }

          let data = "";
          res.on("data", (chunk) => {
            data += chunk;
          });

          res.on("end", () => {
            try {
              const parsed = JSON.parse(data);
              resolve(parsed.response);
            } catch {
              reject(new Error("Failed to parse JSON response from Ollama"));
            }
          });
        }
      );

      req.on("error", (e) => {
        console.error("HTTP request error:", e);
        reject(e);
      });

      req.write(payload);
      req.end();
    } catch (error) {
      console.error("Error communicating with Ollama:", error);
      reject(error);
    }
  });
}
