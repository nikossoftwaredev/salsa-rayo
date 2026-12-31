import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";
import BackgroundEffects from "@/components/BackgroundEffects";
import { SongReader } from "@/components/sections/letras/SongReader";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getLetrasAlternates, getSong } from "@/lib/songs";
import type { BasePageProps } from "@/types/pageprops";

interface SongPageProps extends BasePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const generateMetadata = async ({ params }: SongPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  const song = getSong(slug);
  if (!song) return {};

  const t = await getTranslations("Letras");

  return {
    title: `${song.title} - ${song.artist} | ${t("metaTitle")}`,
    description: t("subtitle"),
    alternates: getLetrasAlternates(locale, `/${slug}`),
  };
};

const SongPage = async ({ params }: SongPageProps) => {
  const { slug } = await params;
  const song = getSong(slug);
  if (!song) notFound();

  const session = await getServerSession(authOptions);
  const saved = session?.user?.id
    ? await prisma.savedWord.findMany({
        where: { userId: session.user.id, songSlug: slug },
        select: { word: true },
      })
    : [];
  // Timing is an extra: the song page still works if it can't be read
  const timing = await prisma.songTiming.findUnique({ where: { songSlug: slug } }).catch((error) => {
    console.error("Could not read song timing", error);
    return null;
  });
  // Ignored once the video or the number of lines has changed
  const isTimingCurrent = timing?.youtubeId === song.youtubeId && timing.lineCount === song.lyrics.length;

  return (
    // Exactly one screen high; data-player also drops the footer (globals.css)
    <main data-player className="h-dvh overflow-hidden bg-background px-4 pt-24 pb-4">
      <BackgroundEffects />
      <div className="mx-auto max-w-6xl md:relative md:z-10">
        <SongReader
          song={song}
          savedWords={saved.map(({ word }) => word)}
          savedStarts={isTimingCurrent ? timing.starts : (song.starts ?? [])}
        />
      </div>
    </main>
  );
};

export default SongPage;
