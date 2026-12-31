"use client";

import { Bookmark, BookmarkCheck, Loader2, LogIn } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { toWordKey } from "@/lib/songs";
import type { SongLine, SongWord } from "@/types/song";

export interface WordTarget {
  lineIndex: number;
  token: string;
}

interface WordPopoverProps extends WordTarget {
  entry: SongWord;
  line: SongLine;
  isSaved: boolean;
  isSignedIn: boolean;
  isPending: boolean;
  hasError: boolean;
  onToggle: (target: WordTarget) => void;
}

export const WordPopover = ({
  lineIndex,
  token,
  entry,
  line,
  isSaved,
  isSignedIn,
  isPending,
  hasError,
  onToggle,
}: WordPopoverProps) => {
  const t = useTranslations("Letras");

  const icon = !isSignedIn ? (
    <LogIn className="size-4" />
  ) : isPending ? (
    <Loader2 className="size-4 animate-spin" />
  ) : isSaved ? (
    <BookmarkCheck className="size-4" />
  ) : (
    <Bookmark className="size-4" />
  );
  const label = !isSignedIn ? t("signInToSave") : isSaved ? t("saved") : t("save");

  return (
    <Popover>
      <PopoverTrigger
        lang="es"
        className={cn(
          "cursor-pointer rounded-sm underline decoration-dotted decoration-primary/50 underline-offset-4 transition-colors max-md:decoration-transparent",
          "hover:bg-primary/20 data-[state=open]:bg-primary/30",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
          isSaved && "text-brand-pink decoration-brand-pink decoration-solid"
        )}
      >
        {token}
      </PopoverTrigger>
      <PopoverContent className="space-y-3">
        <div>
          <p lang="es" className="text-lg font-bold">
            {entry.base ?? toWordKey(token)}
          </p>
          <p lang="el">{entry.meaning}</p>
        </div>

        <Separator />

        <div className="space-y-1 text-sm">
          <p className="text-muted-foreground">{t("inContext")}</p>
          <p lang="el" className="font-medium">
            <span lang="es">{token}</span> = {entry.here ?? entry.meaning}
          </p>
          <p lang="es">{line.es}</p>
          <p lang="el" className="text-muted-foreground">
            {line.el}
          </p>
        </div>

        <Button
          size="sm"
          variant={isSaved ? "secondary" : "default"}
          className="w-full"
          disabled={isPending}
          onClick={() => onToggle({ lineIndex, token })}
        >
          {icon}
          {label}
        </Button>
        {hasError && <p className="text-sm text-destructive">{t("error")}</p>}
      </PopoverContent>
    </Popover>
  );
};
