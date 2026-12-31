import type { SongWord } from "@/types/song";

/** Small words that show up in every song. A line can override any of them */
export const COMMON_WORDS: Record<string, SongWord> = {
  a: { meaning: "σε, προς" },
  con: { meaning: "με" },
  de: { meaning: "από, του / της" },
  del: { base: "de + el", meaning: "του, από τον" },
  el: { meaning: "ο (άρθρο αρσενικού)" },
  en: { meaning: "σε, μέσα σε" },
  es: { base: "ser", meaning: "είμαι", here: "είναι" },
  esta: { base: "este", meaning: "αυτός, αυτή, αυτό" },
  la: { meaning: "η (άρθρο θηλυκού)" },
  para: { meaning: "για, για να" },
  se: { meaning: "τον εαυτό του (αυτοπαθής αντωνυμία)" },
  su: { meaning: "του, της, τους (κτητικό)" },
  un: { meaning: "ένας" },
  una: { meaning: "μία" },
  y: { meaning: "και" },
  aún: { meaning: "ακόμα" },
  cuando: { meaning: "όταν" },
  eh: { meaning: "ε! (επιφώνημα)" },
  le: { meaning: "του, της, σας" },
  me: { meaning: "με, μου" },
  mi: { meaning: "μου (κτητικό)" },
  no: { meaning: "όχι, δεν" },
  oye: { base: "oír", meaning: "ακούω", here: "άκου!" },
  porque: { meaning: "γιατί, επειδή" },
  que: { meaning: "που, ότι" },
  quiero: { base: "querer", meaning: "θέλω, αγαπώ", here: "θέλω" },
  tú: { meaning: "εσύ" },
  uh: { meaning: "ου! (επιφώνημα)" },
  así: { meaning: "έτσι" },
  siempre: { meaning: "πάντα" },
  vida: { meaning: "ζωή" },
};

/** The "a" before a person, which has no translation of its own */
export const A_OBJECT: SongWord = {
  meaning: "σε, προς",
  here: "δείχνει ποιον αφορά η πράξη, δεν μεταφράζεται",
};
