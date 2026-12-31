"use client";

import { useCallback, useState } from "react";
import { markLine } from "@/lib/song-timing";
import { saveTiming } from "@/server-actions/songs/save-timing";

// How far before a line the video rewinds when that line is marked again
const REDO_LEAD_SECONDS = 3;

interface UseLineSyncParams {
  songSlug: string;
  lineCount: number;
  savedStarts: number[];
  getTime: () => number;
  playFrom: (seconds: number) => void;
}

/** Line start times, plus the admin's tap-along recording of them */
export const useLineSync = ({ songSlug, lineCount, savedStarts, getTime, playFrom }: UseLineSyncParams) => {
  const [starts, setStarts] = useState(savedStarts);
  // Marks being recorded. null when not syncing
  const [draft, setDraft] = useState<number[] | null>(null);
  const [cursor, setCursor] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);

  const start = useCallback(() => {
    setDraft(starts);
    setCursor(0);
    setHasError(false);
    playFrom(0);
  }, [starts, playFrom]);

  const mark = useCallback(() => {
    if (!draft || cursor >= lineCount) return;

    setDraft(markLine({ starts: draft, index: cursor, time: getTime() }));
    setCursor(cursor + 1);
  }, [draft, cursor, lineCount, getTime]);

  // Lines can't be skipped, so only marked ones and the next one can be redone
  const redo = useCallback(
    (index: number) => {
      if (!draft || index > draft.length) return;

      setCursor(index);
      playFrom(Math.max(0, (draft[index] ?? draft[index - 1] ?? 0) - REDO_LEAD_SECONDS));
    },
    [draft, playFrom]
  );

  const cancel = useCallback(() => setDraft(null), []);

  const save = useCallback(async () => {
    if (!draft) return;

    setIsSaving(true);
    setHasError(false);
    try {
      await saveTiming({ songSlug, starts: draft });
      setStarts(draft);
      setDraft(null);
    } catch {
      setHasError(true);
    } finally {
      setIsSaving(false);
    }
  }, [draft, songSlug]);

  return { starts, isSyncing: draft !== null, cursor, isSaving, hasError, start, mark, redo, cancel, save };
};
