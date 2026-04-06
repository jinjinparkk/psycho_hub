"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "답변을 분석하고 있어요...",
  "심리 패턴을 파악 중이에요...",
  "당신만의 유형을 찾고 있어요...",
  "거의 다 됐어요! ✨",
];

interface Props {
  emoji?: string;
}

export default function LoadingScreen({ emoji = "🧠" }: Props) {
  const [msgIdx, setMsgIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const total = MESSAGES.length;
    const interval = setInterval(() => {
      setMsgIdx((prev) => Math.min(prev + 1, total - 1));
      setProgress((prev) => Math.min(prev + 100 / total, 100));
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
      <div className="text-6xl animate-bounce">{emoji}</div>

      <div className="w-full max-w-xs bg-gray-100 rounded-full h-2 overflow-hidden">
        <div
          className="h-2 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-gray-600 text-center fade-in" key={msgIdx}>
        {MESSAGES[msgIdx]}
      </p>
    </div>
  );
}
