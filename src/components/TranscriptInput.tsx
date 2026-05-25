"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { samples } from "@/data/samples";
import { Play, Trash2, FileText, Loader2 } from "lucide-react";

interface TranscriptInputProps {
  onAnalyze: (transcript: string) => void;
  isAnalyzing: boolean;
}

export function TranscriptInput({ onAnalyze, isAnalyzing }: TranscriptInputProps) {
  const [transcript, setTranscript] = useState("");

  const handleLoadSample = (text: string) => {
    setTranscript(text);
  };

  const handleClear = () => {
    setTranscript("");
  };

  const handleAnalyze = () => {
    if (transcript.trim().length > 0) {
      onAnalyze(transcript);
    }
  };

  return (
    <Card className="w-full shadow-lg border-primary/10">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Supervisor Transcript
        </CardTitle>
        <CardDescription>
          Paste the raw supervisor feedback transcript below, or load a sample.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {samples.map((sample, i) => (
            <Button
              key={sample.id}
              variant="outline"
              size="sm"
              onClick={() => handleLoadSample(sample.text)}
              className="text-xs transition-all hover:bg-primary/10"
            >
              Load Sample {i + 1}
            </Button>
          ))}
        </div>
        <Textarea
          placeholder="Paste transcript here..."
          className="min-h-[250px] resize-none text-base leading-relaxed focus-visible:ring-primary/50"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          disabled={isAnalyzing}
        />
        <div className="text-xs text-muted-foreground mt-2 text-right">
          {transcript.length} characters
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <Button variant="ghost" onClick={handleClear} disabled={isAnalyzing || transcript.length === 0}>
          <Trash2 className="w-4 h-4 mr-2" />
          Clear
        </Button>
        <Button 
          onClick={handleAnalyze} 
          disabled={isAnalyzing || transcript.trim().length === 0}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 transition-all"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Run Analysis
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
