"use client";

import { useState, useRef } from "react";
import { Mic, Upload, StopCircle, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AudioInputProps {
  onAudioReady: (file: File) => void;
  isProcessing: boolean;
}

export default function AudioInput({ onAudioReady, isProcessing }: AudioInputProps) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const [timer, setTimer] = useState(0);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/wav" });
        const file = new File([blob], "recording.wav", { type: "audio/wav" });
        onAudioReady(file);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.current.start();
      setIsRecording(true);
      setTimer(0);
      timerInterval.current = setInterval(() => setTimer(t => t + 1), 1000);
    } catch (err) {
      console.error("Microphone access denied", err);
    }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
    setIsRecording(false);
    if (timerInterval.current) clearInterval(timerInterval.current);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-primary/30 rounded-3xl bg-white/50 backdrop-blur-sm transition-colors hover:border-primary/50">
      <div className="flex gap-6 mb-8">
        <AnimatePresence mode="wait">
          {!isRecording ? (
            <motion.button
              key="start"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={startRecording}
              disabled={isProcessing}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="p-6 rounded-full bg-primary text-white group-hover:bg-primary/90 shadow-lg group-active:scale-95 transition-all">
                <Mic size={32} />
              </div>
              <span className="text-sm font-medium text-primary">Record Bird</span>
            </motion.button>
          ) : (
            <motion.button
              key="stop"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={stopRecording}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="p-6 rounded-full bg-red-500 text-white shadow-lg animate-pulse">
                <StopCircle size={32} />
              </div>
              <span className="text-sm font-medium text-red-500">{formatTime(timer)} - Stop</span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="w-px h-24 bg-border hidden sm:block" />

        <label className="flex flex-col items-center gap-2 cursor-pointer group">
          <input
            type="file"
            accept="audio/*"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && onAudioReady(e.target.files[0])}
            disabled={isProcessing || isRecording}
          />
          <div className="p-6 rounded-full bg-secondary text-white group-hover:bg-secondary/90 shadow-lg group-active:scale-95 transition-all">
            <Upload size={32} />
          </div>
          <span className="text-sm font-medium text-secondary">Upload File</span>
        </label>
      </div>

      <div className="flex items-center gap-2 text-muted-foreground">
        <Music size={16} />
        <span className="text-xs uppercase tracking-wider">Supports WAV, MP3, M4A</span>
      </div>
    </div>
  );
}
