"use client";

import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import Spectrogram from "wavesurfer.js/dist/plugins/spectrogram.esm.js";
import { Play, Pause } from "lucide-react";

export default function BirdSpectrogram({ audioUrl }: { audioUrl: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const spectroRef = useRef<HTMLDivElement>(null);
  const wavesurfer = useRef<WaveSurfer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !audioUrl) return;

    wavesurfer.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#2D5A27",
      progressColor: "#DAA520",
      cursorColor: "#8B5E3C",
      barWidth: 2,
      height: 60,
      plugins: [
        Spectrogram.create({
          container: spectroRef.current!,
          labels: true,
          height: 150,
        }),
      ],
    });

    wavesurfer.current.load(audioUrl);

    wavesurfer.current.on("play", () => setIsPlaying(true));
    wavesurfer.current.on("pause", () => setIsPlaying(false));

    return () => {
      try {
        wavesurfer.current?.destroy();
      } catch (e) {
        // Silently handle abort errors during cleanup
      }
    };
  }, [audioUrl]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div ref={spectroRef} className="rounded-lg overflow-hidden border border-border bg-black" />
      <div className="flex items-center gap-4">
        <button
          onClick={() => wavesurfer.current?.playPause()}
          className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform"
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <div ref={containerRef} className="flex-1" />
      </div>
    </div>
  );
}
