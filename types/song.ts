export interface SongWord {
  /** Dictionary form, when it differs from the word as written */
  base?: string;
  /** What the word means on its own */
  meaning: string;
  /** What it means in this sentence, when that differs from `meaning` */
  here?: string;
}

export interface SongLine {
  es: string;
  el: string;
  /** Keyed by the lowercased word as written in `es`. Falls back to COMMON_WORDS */
  words: Record<string, SongWord>;
}

export interface Song {
  slug: string;
  title: string;
  artist: string;
  year: number;
  youtubeId: string;
  /** Second at which each lyric line is sung. A timing saved by an admin replaces it */
  starts?: number[];
  /** Greek paragraphs: what the song is about and the history behind it */
  story: string[];
  /** Only text the school has the right to publish */
  lyrics: SongLine[];
}
