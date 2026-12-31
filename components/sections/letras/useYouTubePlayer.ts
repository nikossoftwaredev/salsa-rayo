"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PLAYING = 1;

interface YouTubePlayer {
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
}

interface YouTubeApi {
  Player: new (
    element: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number }) => void;
      };
    }
  ) => unknown;
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YouTubeApi> | undefined;

// The API script is loaded once and announces itself through a global callback
const loadYouTubeApi = () =>
  (apiPromise ??= new Promise<YouTubeApi>((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);

    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    // A failed load is forgotten, so the next song page tries again
    script.onerror = () => {
      apiPromise = undefined;
      script.remove();
      reject(new Error("Could not load the YouTube player API"));
    };
    document.head.appendChild(script);
  }));

/** Controls an already rendered YouTube iframe (its src needs `enablejsapi=1`) */
export const useYouTubePlayer = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const playFrom = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds, true);
    playerRef.current?.playVideo();
  }, []);

  const play = useCallback(() => playerRef.current?.playVideo(), []);
  const pause = useCallback(() => playerRef.current?.pauseVideo(), []);
  const getTime = useCallback(() => playerRef.current?.getCurrentTime() ?? 0, []);
  const getDuration = useCallback(() => playerRef.current?.getDuration() ?? 0, []);

  useEffect(() => {
    let isCancelled = false;

    loadYouTubeApi()
      .then((api) => {
        if (isCancelled || !iframeRef.current) return;
        new api.Player(iframeRef.current, {
          events: {
            onReady: ({ target }) => {
              if (isCancelled) return;
              playerRef.current = target;
              setIsReady(true);
            },
            onStateChange: ({ data }) => {
              if (!isCancelled) setIsPlaying(data === PLAYING);
            },
          },
        });
      })
      // The video itself still plays, only our controls stay off
      .catch(console.error);

    // No player.destroy(): it would remove the iframe that React owns
    return () => {
      isCancelled = true;
      playerRef.current = null;
    };
  }, []);

  return { iframeRef, isReady, isPlaying, playFrom, play, pause, getTime, getDuration };
};
