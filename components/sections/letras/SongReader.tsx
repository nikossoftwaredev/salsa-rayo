"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, BookOpen, Info, Languages, Pause, Play, RotateCcw, Timer, Volume2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { SignInDialog } from "@/components/SignInDialog";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/navigation";
import { getActiveLine } from "@/lib/song-timing";
import { toWordKey } from "@/lib/songs";
import { saveWord } from "@/server-actions/words/save-word";
import { deleteWord } from "@/server-actions/words/delete-word";
import type { Song } from "@/types/song";
import { LyricLine } from "./LyricLine";
import { SyncControls } from "./SyncControls";
import { useLineSync } from "./useLineSync";
import { useYouTubePlayer } from "./useYouTubePlayer";
import { VideoProgress } from "./VideoProgress";
import type { WordTarget } from "./WordPopover";

// How often the highlighted line follows the video
const FOLLOW_INTERVAL_MS = 250;
// What "replay" rewinds by when the current line has no timing
const REPLAY_SECONDS = 5;
// Each tab scrolls by itself, so reading the story does not move the lyrics
const PANEL =
  "min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] data-[state=inactive]:hidden md:rounded-xl md:border md:bg-card md:p-4";

interface SongReaderProps {
  song: Song;
  savedWords: string[];
  savedStarts: number[];
}

/**
 * On phones it is a full screen player: title, video, tabs, a scrolling list and
 * controls at the bottom. From `md` up the video sits beside the list. Only the
 * list ever scrolls, so no text passes behind the video.
 */
export const SongReader = ({ song, savedWords, savedStarts }: SongReaderProps) => {
  const t = useTranslations("Letras");
  const { data: session } = useSession();
  const [saved, setSaved] = useState(() => new Set(savedWords));
  const [pendingWord, setPendingWord] = useState<string | null>(null);
  const [failedWord, setFailedWord] = useState<string | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [tab, setTab] = useState("lyrics");
  const [activeLine, setActiveLine] = useState(-1);
  const { iframeRef, isReady, isPlaying, playFrom, play, pause, getTime, getDuration } = useYouTubePlayer();
  const sync = useLineSync({
    songSlug: song.slug,
    lineCount: song.lyrics.length,
    savedStarts,
    getTime,
    playFrom,
  });
  const { starts, isSyncing, cursor, start, redo } = sync;
  const listRef = useRef<HTMLDivElement>(null);
  const isSignedIn = !!session;
  const isAdmin = !!session?.user?.isAdmin;
  const highlighted = isSyncing ? cursor : activeLine;

  const handleToggle = useCallback(
    async ({ lineIndex, token }: WordTarget) => {
      if (!isSignedIn) return setSignInOpen(true);

      const word = toWordKey(token);
      const wasSaved = saved.has(word);
      setPendingWord(word);
      setFailedWord(null);
      try {
        if (wasSaved) await deleteWord({ songSlug: song.slug, word });
        else await saveWord({ songSlug: song.slug, lineIndex, token });
        setSaved((current) => {
          const next = new Set(current);
          if (wasSaved) next.delete(word);
          else next.add(word);
          return next;
        });
      } catch {
        setFailedWord(word);
      } finally {
        setPendingWord(null);
      }
    },
    [isSignedIn, saved, song.slug]
  );

  const selectLine = useCallback(
    (index: number) => {
      if (isSyncing) return redo(index);

      setActiveLine(index);
      if (starts[index] !== undefined) playFrom(starts[index]);
    },
    [isSyncing, redo, starts, playFrom]
  );

  const startSync = useCallback(() => {
    setTab("lyrics");
    start();
  }, [start]);

  const replay = useCallback(
    () => playFrom(starts[activeLine] ?? Math.max(0, getTime() - REPLAY_SECONDS)),
    [starts, activeLine, playFrom, getTime]
  );

  // The browser reads the line, so the pronunciation can be heard without music
  const speak = useCallback(() => {
    const line = song.lyrics[Math.max(activeLine, 0)];
    // Some in-app browsers have no speech at all
    if (!line || !window.speechSynthesis) return;

    pause();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line.es);
    utterance.lang = "es-ES";
    window.speechSynthesis.speak(utterance);
  }, [song.lyrics, activeLine, pause]);

  const syncButton = isAdmin && !isSyncing && (
    <Button size="sm" variant="outline" onClick={startSync} disabled={!isReady}>
      <Timer className="size-4" />
      {t("sync")} ({starts.length}/{song.lyrics.length})
    </Button>
  );

  // Follows the video while it plays and when it is dragged while paused. Only a
  // change of time moves the highlight, so a tapped line stays lit until the seek lands.
  useEffect(() => {
    if (!isReady || isSyncing || !starts.length) return;

    let lastTime: number | undefined;
    const interval = setInterval(() => {
      const time = getTime();
      if (time === lastTime) return;

      lastTime = time;
      setActiveLine(getActiveLine(starts, time));
    }, FOLLOW_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [isReady, isSyncing, starts, getTime]);

  // Keeps the current line at the top of the list
  useEffect(() => {
    const list = listRef.current;
    // Not while another tab is showing, or from under an open word popover
    if (!list || tab !== "lyrics" || document.querySelector("[data-slot=popover-content]")) return;

    // Before the first line is sung the list goes back to its start
    const line = list.firstElementChild?.children[highlighted];
    const top = line ? line.getBoundingClientRect().top - list.getBoundingClientRect().top : -list.scrollTop;
    list.scrollBy({ top, behavior: "smooth" });
  }, [highlighted, tab]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  return (
    <>
      <Tabs
        value={tab}
        onValueChange={setTab}
        className="max-md:fixed max-md:inset-x-0 max-md:top-0 max-md:z-50 max-md:h-dvh max-md:gap-0 max-md:bg-background md:grid md:h-[calc(100dvh-7rem)] md:grid-cols-2 md:grid-rows-1 md:gap-8"
      >
        {/* On phones both columns dissolve into one stack */}
        <div className="contents md:flex md:min-h-0 md:flex-col md:gap-4">
          <div className="flex shrink-0 items-center gap-2 px-2 py-2 md:hidden">
            <Button asChild variant="ghost" size="icon-lg">
              <Link href="/letras" aria-label={t("back")}>
                <ArrowLeft className="size-5" />
              </Link>
            </Button>
            <div className="min-w-0 flex-1 text-center leading-tight">
              <p className="text-xs text-muted-foreground">Letras - Salsa Rayo</p>
              <p className="truncate text-base font-bold uppercase">{song.title}</p>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon-lg" aria-label={t("info")}>
                  <Info className="size-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="space-y-1 text-sm">
                <p className="font-bold">
                  {song.artist} - {song.year}
                </p>
                <p className="text-muted-foreground">{t("hint")}</p>
              </PopoverContent>
            </Popover>
          </div>

          <VideoProgress isReady={isReady} getTime={getTime} getDuration={getDuration} />

          <header className="relative px-12 text-center max-md:hidden">
            <Button asChild variant="ghost" size="icon" className="absolute left-0 top-1/2 -translate-y-1/2">
              <Link href="/letras" aria-label={t("back")}>
                <ArrowLeft className="size-5" />
              </Link>
            </Button>
            <h1 className="bg-gradient-to-r from-primary to-brand-pink bg-clip-text text-3xl font-extrabold text-transparent">
              {song.title}
            </h1>
            <p className="text-sm text-foreground/70">
              {song.artist} - {song.year}
            </p>
          </header>

          {/* The only part that shrinks: on a short window the video gets smaller instead of being cut off */}
          <div className="aspect-video overflow-hidden bg-background max-md:max-h-[35dvh] max-md:shrink-0 md:min-h-0 md:rounded-xl md:border">
            <iframe
              ref={iframeRef}
              className="size-full"
              src={`https://www.youtube-nocookie.com/embed/${song.youtubeId}?enablejsapi=1&playsinline=1`}
              title={`${song.title} - ${song.artist}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>

          <div className="space-y-3 text-center max-md:hidden">
            <p className="text-sm text-muted-foreground">{t("hint")}</p>
            {syncButton}
          </div>
        </div>

        <div className="contents md:flex md:min-h-0 md:flex-col md:gap-3">
          <TabsList variant="line" className="w-full shrink-0 border-b">
            <TabsTrigger value="lyrics">
              <Languages className="size-4" />
              {t("tabLyrics")}
            </TabsTrigger>
            <TabsTrigger value="story">
              <BookOpen className="size-4" />
              {t("tabStory")}
            </TabsTrigger>
          </TabsList>

          <TabsContent ref={listRef} value="lyrics" forceMount className={PANEL}>
            <div className="md:space-y-1">
              {song.lyrics.map((line, lineIndex) => {
                const canPlay = !isSyncing && starts[lineIndex] !== undefined;

                return (
                  <LyricLine
                    key={line.es + lineIndex}
                    line={line}
                    lineIndex={lineIndex}
                    savedWords={saved}
                    isSignedIn={isSignedIn}
                    pendingWord={pendingWord}
                    failedWord={failedWord}
                    isActive={highlighted === lineIndex}
                    isDimmed={highlighted >= 0 && highlighted !== lineIndex}
                    isClickable={canPlay || isSyncing}
                    canPlay={canPlay}
                    onToggle={handleToggle}
                    onSelect={selectLine}
                  />
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="story" className={PANEL}>
            <div lang="el" className="space-y-4 text-lg leading-relaxed max-md:p-5 md:p-2 md:text-base">
              {song.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </TabsContent>

          {isSyncing ? (
            <div className="shrink-0 border-t bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:rounded-xl md:border">
              <SyncControls
                cursor={cursor}
                lineCount={song.lyrics.length}
                isReady={isReady}
                isSaving={sync.isSaving}
                hasError={sync.hasError}
                onMark={sync.mark}
                onSave={sync.save}
                onCancel={sync.cancel}
              />
            </div>
          ) : (
            tab === "lyrics" && (
              <div className="flex shrink-0 gap-3 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
                <Button variant="outline" size="icon-lg" onClick={replay} disabled={!isReady} aria-label={t("replay")}>
                  <RotateCcw className="size-5" />
                </Button>
                <Button variant="gradient" size="lg" className="flex-1" onClick={isPlaying ? pause : play} disabled={!isReady}>
                  {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
                  {isPlaying ? t("pause") : t("play")}
                </Button>
                <Button variant="outline" size="icon-lg" onClick={speak} aria-label={t("speak")}>
                  <Volume2 className="size-5" />
                </Button>
              </div>
            )
          )}
        </div>
      </Tabs>

      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
    </>
  );
};
