import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { getTranslations } from "next-intl/server";
import { Music } from "lucide-react";
import BackgroundEffects from "@/components/BackgroundEffects";
import { SectionTitle } from "@/components/SectionTitle";
import { SavedWords } from "@/components/sections/letras/SavedWords";
import { Card, CardContent } from "@/components/ui/card";
import { SONGS } from "@/data/songs";
import { Link } from "@/i18n/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getLetrasAlternates } from "@/lib/songs";
import type { BasePageProps } from "@/types/pageprops";

export const generateMetadata = async ({ params }: BasePageProps): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations("Letras");

  return {
    title: t("metaTitle"),
    description: t("subtitle"),
    alternates: getLetrasAlternates(locale),
  };
};

const LetrasPage = async () => {
  const t = await getTranslations("Letras");
  const session = await getServerSession(authOptions);
  const savedWords = session?.user?.id
    ? await prisma.savedWord.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
      })
    : null;

  return (
    <main className="min-h-screen bg-background px-4 py-24">
      <BackgroundEffects />
      <div className="relative z-10 mx-auto max-w-3xl space-y-10">
        <header className="text-center">
          <SectionTitle title={t("title")} isMainSection />
          <p className="text-lg text-foreground/70">{t("subtitle")}</p>
        </header>

        <ul className="grid gap-3 sm:grid-cols-2">
          {SONGS.map((song) => (
            <li key={song.slug}>
              <Link href={`/letras/${song.slug}`}>
                <Card className="transition-colors hover:border-primary">
                  <CardContent className="flex items-center gap-3">
                    <Music className="size-5 text-primary" />
                    <div>
                      <p className="font-bold">{song.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {song.artist} - {song.year}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">{t("myWords")}</h2>
          {savedWords ? (
            <SavedWords words={savedWords} />
          ) : (
            <p className="text-muted-foreground">{t("signInHint")}</p>
          )}
        </section>
      </div>
    </main>
  );
};

export default LetrasPage;
