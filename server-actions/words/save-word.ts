"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { findWord, getSong, toWordKey } from "@/lib/songs";

interface SaveWordParams {
  songSlug: string;
  lineIndex: number;
  token: string;
}

export const saveWord = async ({ songSlug, lineIndex, token }: SaveWordParams) => {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  // Only the position comes from the client. The text is read from the song file,
  // so nobody can write arbitrary content through this action.
  const song = getSong(songSlug);
  const line = song?.lyrics[lineIndex];
  const entry = line && findWord(line, token);
  if (!line || !entry) throw new Error("Unknown word");

  const userId = session.user.id;
  const word = toWordKey(token);
  const data = {
    base: entry.base ?? word,
    meaning: entry.meaning,
    here: entry.here ?? entry.meaning,
    lineEs: line.es,
    lineEl: line.el,
  };

  await prisma.savedWord.upsert({
    where: { userId_songSlug_word: { userId, songSlug, word } },
    create: { userId, songSlug, word, ...data },
    update: data,
  });

  revalidatePath("/[locale]/(main)/letras", "page");
};
