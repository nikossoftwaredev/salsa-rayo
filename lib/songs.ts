import { SITE_URL } from "@/data/config";
import { SONGS } from "@/data/songs";
import { COMMON_WORDS } from "@/data/songs/common-words";
import { SUPPORTED_LOCALES } from "@/i18n/routing";
import type { SongLine, SongWord } from "@/types/song";

/** Canonical and hreflang links of a Letras page. `path` is what follows `/letras` */
export const getLetrasAlternates = (locale: string, path = "") => {
  const toUrl = (language: string) => `${SITE_URL}/${language}/letras${path}`;

  return {
    canonical: toUrl(locale),
    languages: {
      ...Object.fromEntries(SUPPORTED_LOCALES.map((language) => [language, toUrl(language)])),
      "x-default": toUrl("en"),
    },
  };
};

// Latin letters including Spanish accents and ñ. The capture group keeps the
// words in the split result, at the odd indexes.
const WORD_SPLIT = /([A-Za-zÀ-ÖØ-öø-ÿ]+)/;

export const tokenize = (text: string) => text.split(WORD_SPLIT);

export const toWordKey = (token: string) => token.toLocaleLowerCase("es");

export const getSong = (slug: string) => SONGS.find((song) => song.slug === slug);

export const findWord = (line: SongLine, token: string): SongWord | undefined => {
  const key = toWordKey(token);
  if (Object.hasOwn(line.words, key)) return line.words[key];
  if (Object.hasOwn(COMMON_WORDS, key)) return COMMON_WORDS[key];
};
