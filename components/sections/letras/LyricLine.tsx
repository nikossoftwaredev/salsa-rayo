"use client";

import type { MouseEvent } from "react";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { findWord, toWordKey, tokenize } from "@/lib/songs";
import { cn } from "@/lib/utils";
import type { SongLine } from "@/types/song";
import { WordPopover, type WordTarget } from "./WordPopover";

interface LyricLineProps {
  line: SongLine;
  lineIndex: number;
  savedWords: Set<string>;
  isSignedIn: boolean;
  pendingWord: string | null;
  failedWord: string | null;
  isActive: boolean;
  /** Another line is being sung */
  isDimmed: boolean;
  isClickable: boolean;
  canPlay: boolean;
  onToggle: (target: WordTarget) => void;
  onSelect: (index: number) => void;
}

export const LyricLine = ({
  line,
  lineIndex,
  savedWords,
  isSignedIn,
  pendingWord,
  failedWord,
  isActive,
  isDimmed,
  isClickable,
  canPlay,
  onToggle,
  onSelect,
}: LyricLineProps) => {
  const t = useTranslations("Letras");

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    // Words open their popover instead. The popover is rendered outside the line
    // but React still bubbles its clicks through here.
    const target = event.target as HTMLElement;
    if (!event.currentTarget.contains(target)) return;
    if (target.closest("[data-slot=popover-trigger]")) return;

    onSelect(lineIndex);
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "flex items-start gap-2 transition-colors max-md:px-5 max-md:py-4 md:rounded-md md:p-2",
        isClickable && "cursor-pointer md:hover:bg-accent/40",
        isActive && "bg-primary/15 md:ring-1 md:ring-primary/40"
      )}
    >
      {canPlay && (
        // Its click bubbles to the line, which does the seeking. On phones the
        // whole line is the button.
        <Button variant="ghost" size="icon-sm" className="max-md:hidden" aria-label={t("playLine")}>
          <Play className="size-4" />
        </Button>
      )}
      <div>
        <p
          lang="es"
          className={cn(
            "text-2xl font-semibold leading-relaxed transition-colors md:text-xl md:font-normal md:leading-loose",
            isDimmed && "text-muted-foreground"
          )}
        >
          {tokenize(line.es).map((token, tokenIndex) => {
            const entry = tokenIndex % 2 === 1 ? findWord(line, token) : undefined;
            if (!entry) return token;

            const word = toWordKey(token);
            return (
              <WordPopover
                key={tokenIndex}
                lineIndex={lineIndex}
                token={token}
                entry={entry}
                line={line}
                isSaved={savedWords.has(word)}
                isSignedIn={isSignedIn}
                isPending={pendingWord === word}
                hasError={failedWord === word}
                onToggle={onToggle}
              />
            );
          })}
        </p>
        <p
          lang="el"
          className={cn(
            "text-lg text-brand-pink max-md:mt-1 md:text-sm md:text-muted-foreground",
            isDimmed && "text-muted-foreground/70 md:text-muted-foreground/70"
          )}
        >
          {line.el}
        </p>
      </div>
    </div>
  );
};
