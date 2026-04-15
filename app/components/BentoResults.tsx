"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Info, Lightbulb, UserRound, FileJson, Music } from "lucide-react";
import { motion } from "framer-motion";
import { BirdResult } from "../lib/constants";
import BirdSpectrogram from "./Spectrogram";

interface BentoResultsProps {
  result: BirdResult;
  insights: {
    explanation: string;
    funFact: string;
    joke: string;
  };
  audioUrl: string;
}

export default function BentoResults({ result, insights, audioUrl }: BentoResultsProps) {
  const [jsonExpanded, setJsonExpanded] = useState(false);

  return (
    <div className="bento-grid mt-12">
      {/* Row 1: ID (2) + Fun Fact (2) */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="col-span-1 lg:col-span-2 bird-card flex flex-col items-center justify-center text-center !bg-primary text-white"
      >
        <UserRound size={48} className="mb-4 opacity-80" />
        <h2 className="text-3xl font-bold mb-1">{result.commonName}</h2>
        <p className="text-primary-foreground/80 italic mb-4">{result.scientificName}</p>
        <div className="px-4 py-1 bg-white/20 rounded-full text-sm font-semibold">
          {Math.round(result.confidence * 100)}% Confidence
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="col-span-1 lg:col-span-2 bird-card bg-accent/10 border-accent/20"
      >
        <div className="flex items-center gap-2 text-accent font-bold mb-3">
          <Lightbulb size={18} />
          <span>Fun Fact</span>
        </div>
        <p className="text-sm font-medium italic">
          "{insights.funFact}"
        </p>
      </motion.div>

      {/* Row 2: Spectrogram (2) + Expert Insight (2) */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="col-span-1 lg:col-span-2 bird-card flex flex-col gap-4"
      >
        <div className="flex items-center gap-2 text-primary font-bold">
          <Music size={18} />
          <span>Audio Spectrogram</span>
        </div>
        <BirdSpectrogram audioUrl={audioUrl} />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="col-span-1 lg:col-span-2 bird-card"
      >
        <div className="flex items-center gap-2 text-secondary font-bold mb-4">
          <Info size={18} />
          <span>Expert Insights</span>
        </div>
        <p className="text-sm leading-relaxed text-foreground/80">
          {insights.explanation}
        </p>
      </motion.div>

      {/* Row 3: Raw JSON (4) */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="col-span-1 lg:col-span-4 bird-card overflow-hidden"
      >
        <button
          onClick={() => setJsonExpanded(!jsonExpanded)}
          className="flex items-center justify-between w-full text-muted-foreground hover:text-primary transition-colors"
        >
          <div className="flex items-center gap-2 font-bold">
            <FileJson size={18} />
            <span>Model Raw Output</span>
          </div>
          {jsonExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {jsonExpanded && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="mt-4 p-4 bg-slate-900 text-slate-100 rounded-lg text-xs overflow-x-auto"
          >
            {JSON.stringify(result, null, 2)}
          </motion.pre>
        )}
      </motion.div>
    </div>
  );
}
