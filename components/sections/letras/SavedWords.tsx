"use client";

import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { deleteWord } from "@/server-actions/words/delete-word";
import type { SavedWord } from "@/lib/db";

interface SavedWordsProps {
  words: SavedWord[];
}

export const SavedWords = ({ words }: SavedWordsProps) => {
  const t = useTranslations("Letras");
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [failedId, setFailedId] = useState<string | null>(null);

  const handleRemove = async ({ id, songSlug, word }: SavedWord) => {
    setPendingId(id);
    setFailedId(null);
    try {
      await deleteWord({ songSlug, word });
    } catch {
      setFailedId(id);
    } finally {
      setPendingId(null);
    }
  };

  if (!words.length) return <p className="text-muted-foreground">{t("noWords")}</p>;

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {words.map((saved) => (
        <li key={saved.id}>
          <Card>
            <CardContent className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p lang="es" className="font-bold">
                  {saved.word}
                </p>
                <p lang="el">{saved.here}</p>
                <p lang="es" className="text-sm text-muted-foreground">
                  {saved.lineEs}
                </p>
                <p lang="el" className="text-sm text-muted-foreground">
                  {saved.lineEl}
                </p>
                {failedId === saved.id && <p className="text-sm text-destructive">{t("error")}</p>}
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={t("remove")}
                disabled={pendingId === saved.id}
                onClick={() => handleRemove(saved)}
              >
                {pendingId === saved.id ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Trash2 className="size-4" />
                )}
              </Button>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
};
