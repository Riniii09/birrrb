"use client";

import { useState } from "react";
import AudioInput from "./components/AudioInput";
import BentoResults from "./components/BentoResults";
import { BirdResult } from "./lib/constants";
import { getBirdInsights } from "./lib/gemini";
import { Loader2, Bird } from "lucide-react";

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<BirdResult | null>(null);
  const [insights, setInsights] = useState<any>(null);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleAudioReady = async (file: File) => {
    setIsProcessing(true);
    setResult(null);
    setError(null);
    setAudioUrl(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("audio", file);

    try {
      // Calling our integrated TypeScript API route (Simulation Mode)
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to analyze audio");
      
      const birdData: BirdResult = await res.json();
      setResult(birdData);

      // Get Gemini Insights
      const birdInsights = await getBirdInsights(
        birdData.commonName, 
        `Confidence score: ${birdData.confidence}. The species is ${birdData.scientificName}.`
      );
      setInsights(birdInsights);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-background relative overflow-hidden pb-24">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 pt-20 relative z-10">
        <header className="flex flex-col items-center text-center mb-16">
          <div className="p-4 bg-primary/10 rounded-2xl mb-6 text-primary animate-bounce">
            <Bird size={48} />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tighter mb-4">
            Birb<span className="text-accent">.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-medium">
            Understand the soul of the forest. Identify avian species with just a sound.
          </p>
        </header>

        <section className="max-w-4xl mx-auto">
          <AudioInput onAudioReady={handleAudioReady} isProcessing={isProcessing} />
        </section>

        {isProcessing && (
          <div className="flex flex-col items-center justify-center mt-24 text-primary gap-4">
            <Loader2 className="animate-spin" size={48} />
            <p className="font-bold text-lg animate-pulse">Analyzing the melodies...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center font-medium max-w-md mx-auto">
            {error}
          </div>
        )}

        {result && insights && !isProcessing && (
          <BentoResults 
            result={result} 
            insights={insights} 
            audioUrl={audioUrl} 
          />
        )}
      </div>

      <footer className="fixed bottom-0 left-0 right-0 p-4 text-center bg-white/50 backdrop-blur-md border-t border-border/50 text-xs text-muted-foreground uppercase tracking-widest font-bold">
        Crafted for Nature Lovers • 2024 Birb Labs
      </footer>
    </main>
  );
}
