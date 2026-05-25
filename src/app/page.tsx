"use client";

import { useState } from "react";
import { TranscriptInput } from "@/components/TranscriptInput";
import { AnalysisDashboard } from "@/components/AnalysisDashboard";
import { AnalysisResult } from "@/types/analysis";
import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (transcript: string) => {
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ transcript }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze transcript");
      }

      setResult(data);
    } catch (err: unknown) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred while analyzing the transcript.";
      setError(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-6 md:p-12 font-sans selection:bg-primary/20">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="space-y-2 border-b pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-xl shadow-sm">
              T
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Trinethra</h1>
              <p className="text-muted-foreground text-lg">Supervisor Feedback Analyzer</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl pt-2 leading-relaxed">
            Internal Operations Tool — Evaluates DT Fellow performance from supervisor feedback transcripts. 
            Distinguishes between Layer 1 (Execution) and Layer 2 (Systems Building) to suggest accurate rubric scores.
          </p>
        </header>

        {/* Error State */}
        {error && (
          <Alert variant="destructive" className="animate-in fade-in zoom-in-95">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error Analyzing Transcript</AlertTitle>
            <AlertDescription className="mt-2">
              {error}
              <div className="mt-2 text-xs opacity-80">
                Please ensure Ollama is running locally with the llama3.2 model (`ollama run llama3.2`).
              </div>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <TranscriptInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          </div>
          
          {/* Right Column: Output Dashboard */}
          <div className="lg:col-span-7">
            {isAnalyzing ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center space-y-6 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-dashed border-border p-8 animate-pulse">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-primary rounded-full animate-ping opacity-20"></div>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">Analyzing Feedback</h3>
                  <p className="text-sm text-muted-foreground max-w-[250px] mx-auto">
                    Evaluating Execution vs. Systems Building. Mitigating supervisor bias...
                  </p>
                </div>
              </div>
            ) : result ? (
              <AnalysisDashboard result={result} />
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-dashed border-border">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">No Analysis Yet</h3>
                <p className="text-muted-foreground max-w-[300px] text-sm">
                  Paste a transcript or select a sample on the left, then run the analysis to see the evaluation.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
