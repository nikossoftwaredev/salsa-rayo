"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { isValidTiming } from "@/lib/song-timing";
import { getSong } from "@/lib/songs";

interface SaveTimingParams {
  songSlug: string;
  starts: number[];
}

export const saveTiming = async ({ songSlug, starts }: SaveTimingParams) => {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) throw new Error("Unauthorized");

  const song = getSong(songSlug);
  if (!song || !isValidTiming(starts, song.lyrics.length)) throw new Error("Invalid timing");

  const data = { youtubeId: song.youtubeId, lineCount: song.lyrics.length, starts };
  await prisma.songTiming.upsert({
    where: { songSlug },
    create: { songSlug, ...data },
    update: data,
  });
};
