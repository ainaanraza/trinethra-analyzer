# Trinethra — Supervisor Feedback Analyzer

Trinethra is a production-quality, locally runnable web application built for DeepThought. It is an internal operations tool designed to analyze supervisor feedback transcripts about DT Fellows working in manufacturing MSMEs. 

The core goal of this app is to help psychology interns process feedback while mitigating common supervisor biases and clearly distinguishing between **Execution (Layer 1)** and **Systems Building (Layer 2)**.

---

## The Optimization Journey (How the System Was Improved)

Building a reliable LLM-based structured output pipeline for local execution on standard hardware (`llama3.2`) presented significant engineering challenges. Here is a step-by-step breakdown of how the architecture was iteratively optimized to achieve stability and performance:

### Phase 1: The Initial Timeout Failures (The 5-Minute Wall)
- **The Problem**: Using native Next.js `fetch()` to call the local Ollama API resulted in a persistent `500 Internal Server Error (UND_ERR_HEADERS_TIMEOUT)`. Because the prompt was massive and local CPU inferencing is slow, Ollama took over 5 minutes just to process the prompt (pre-fill) before returning any headers. Next.js natively kills any HTTP request that hasn't received headers within 5 minutes.
- **The Solution**: We completely bypassed Next.js `fetch()` and `undici`. Instead, we built a custom API bridge using Node.js's low-level `http.request` module with a hardcoded `timeout: 0`. This ensured the server would wait indefinitely for the LLM to finish its heavy processing without snapping the connection.

### Phase 2: Multi-Prompt vs Single-Prompt (14.3 Minutes)
- **The Problem**: To tackle **Design Challenge 1 (One Prompt vs Many?)**, we initially implemented a 2-stage pipeline (Stage 1: Extract quotes -> Stage 2: Score against rubric). 
- **The Outcome**: On local hardware, processing the transcript and generating tokens across *two separate inference cycles* took an excruciating **14.3 minutes** (`857,720ms`). 
- **The Pivot**: We officially reverted to a **Single Prompt Architecture**. We determined that for local, non-cloud execution, the latency overhead of multiple prompts severely degrades the user experience. 

### Phase 3: Prompt Minification (The 40% Speed Boost)
- **The Problem**: Even with a single prompt, the inference was taking over 14 minutes. Profiling revealed that injecting the raw 140-line `rubric.json` directly into the prompt resulted in a massive ~3,000 token context window.
- **The Solution**: We manually engineered a highly compressed, Markdown-based summary of the rubric, distilling the 1-10 scoring bands, the 4 evaluation dimensions, and the 8 KPIs into just ~400 tokens.
- **The Result**: The processing time plummeted from **14.3 minutes** to **8.5 minutes** (`510,303ms`) — a nearly **40% reduction in processing time** without any loss in output quality or gap analysis accuracy.

---

## 🛠 Design Challenges Addressed ("Pick Your Battles")

1. **Challenge 1: One Prompt or Many?**
   - **Position Taken**: One Prompt (Single Architecture).
   - **Rationale**: As detailed in our optimization journey, local `llama3.2` execution simply cannot handle the latency of multi-stage pipelines efficiently. We traded a theoretical accuracy bump for a massive usability win, relying on strict schema enforcement instead of multiple agents.

2. **Challenge 2: Structured Output Reliability**
   - **Position Taken**: Strict Mode + Self-Correction Retry Loop.
   - **Solution**: We explicitly enforce JSON grammar at the LLM engine level by passing `format: "json"` to the Ollama API. Furthermore, the Next.js backend wraps the evaluation in a `try/catch` loop. If the model hallucinates or skips a field, Zod validation will fail, and our backend will silently re-prompt the LLM to fix its schema.

3. **Challenge 4: Showing Uncertainty**
   - **Position Taken**: UI-Level Automation Bias Mitigation.
   - **Solution**: We implemented an amber "Draft Version" alert banner locked to the top of the `AnalysisDashboard`. It explicitly reminds the psychology interns that the AI's score is merely a draft requiring human verification before being finalized.

---

## ✨ Key Features
- **Premium Dashboard UI**: Built with Next.js 14 App Router, Tailwind CSS, and `shadcn/ui` components for a clean, non-flashy, highly readable interface.
- **Strict Evidence Linking**: Quotes are directly mapped to dimensions to ground the AI's reasoning.
- **Automated Fallbacks**: Zod-powered automated retry loops if the model hallucinates or skips fields.

---

## ⚙️ Setup Instructions

### Prerequisites
1.  **Node.js 18+**
2.  **Ollama**: Install from [ollama.com](https://ollama.com/)

### 1. Start Ollama Local Model
Before running the app, ensure your Ollama service is running and the model is downloaded:
\`\`\`bash
ollama run llama3.2
\`\`\`

### 2. Install Dependencies
Open a new terminal in the project root:
\`\`\`bash
npm install
\`\`\`

### 3. Run the Development Server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧠 Future Improvements
- **Streaming Response**: Implementing Server-Sent Events (SSE) to stream the raw JSON tokens to the client so the user isn't looking at a loading spinner for 8 minutes.
- **Transcript Highlighting**: Enhancing the "Evidence Linking" by using regex to directly highlight the quoted text within the original transcript textarea.
