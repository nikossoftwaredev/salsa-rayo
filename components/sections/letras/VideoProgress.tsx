"use client";

import { useEffect, useState } from "react";

const REFRESH_MS = 500;

interface VideoProgressProps {
  isReady: boolean;
  getTime: () => number;
  getDuration: () => number;
}

// Owns its ticking state so the lyrics don't re-render twice a second
export const VideoProgress = ({ isReady, getTime, getDuration }: VideoProgressProps) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!isReady) return;

    const interval = setInterval(() => {
      const duration = getDuration();
      setPercent(duration ? (getTime() / duration) * 100 : 0);
    }, REFRESH_MS);
    return () => clearInterval(interval);
  }, [isReady, getTime, getDuration]);

  return (
    <div className="h-1 shrink-0 bg-muted md:hidden">
      <div className="h-full bg-gradient-to-r from-primary to-brand-pink" style={{ width: `${percent}%` }} />
    </div>
  );
};
