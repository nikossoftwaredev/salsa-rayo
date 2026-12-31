/**
 * Second at which each lyric line is sung. The song's own video is a still
 * cover, so these were read off the words of the official lyric video of the
 * same recording (fwm3f4YQLto) and shifted by the 0.46s between the two.
 * An admin sync replaces all of this.
 */
export const carnavalStarts = [
  // first verse
  21.7, 25.3, 26.3, 31.4, 34.4, 35.9,
  // chorus
  40.5, 44, 46.1, 48.6, 53.2, 55.2, 57.8, 62.4, 64.4, 67, 71.5, 73.6,
  // second verse
  98, 101.1, 102.1, 107.2, 110.8, 111.8,
  // chorus
  116.4, 120, 122, 124.6, 129.2, 130.7, 133.8, 138.4, 140.5, 143, 147.6, 149.2,
  // call and answer
  167.5, 169.5, 172, 173.8, 176.6, 178.6, 181.2, 183.2, 185.8, 187.8, 190.4, 191.9,
  // ending
  213.9, 215.4, 218, 220.5, 223, 225.1, 227.1, 229.7,
];
