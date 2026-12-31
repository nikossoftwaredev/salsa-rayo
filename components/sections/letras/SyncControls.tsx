"use client";

import { Loader2, Timer } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface SyncControlsProps {
  cursor: number;
  lineCount: number;
  isReady: boolean;
  isSaving: boolean;
  hasError: boolean;
  onMark: () => void;
  onSave: () => void;
  onCancel: () => void;
}

export const SyncControls = ({
  cursor,
  lineCount,
  isReady,
  isSaving,
  hasError,
  onMark,
  onSave,
  onCancel,
}: SyncControlsProps) => {
  const t = useTranslations("Letras");

  return (
    <div className="space-y-2">
      <p className="text-center text-sm text-muted-foreground">{t("syncHint")}</p>
      <Button size="lg" className="w-full" onClick={onMark} disabled={!isReady}>
        <Timer className="size-4" />
        {t("mark")} ({Math.min(cursor + 1, lineCount)}/{lineCount})
      </Button>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" className="flex-1" onClick={onSave} disabled={isSaving}>
          {isSaving && <Loader2 className="size-4 animate-spin" />}
          {t("saveSync")}
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel} disabled={isSaving}>
          {t("cancel")}
        </Button>
      </div>
      {hasError && <p className="text-center text-sm text-destructive">{t("error")}</p>}
    </div>
  );
};
