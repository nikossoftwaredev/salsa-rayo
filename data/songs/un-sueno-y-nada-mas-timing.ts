/**
 * Second at which each lyric line is sung, from the video's automatic captions.
 * Those give one time per two caption rows, so lines in between are estimated
 * from the song's steady phrasing. An admin sync replaces all of this.
 */
export const unSuenoStarts = [
  // verse and first two choruses
  24.8, 30, 35.4, 40.3, 46.4, 49.2, 53.9, 59.2, 69.2, 98.8, 101.6, 106.3, 111.6, 121.5,
  // bridge and third chorus
  130, 134.6, 139, 145.8, 171.4, 174.2, 178.9, 184.2, 194.2,
  // call and answer
  213.5, 218.1, 223.8, 228.6, 234.1, 238.4, 244.4, 249.2, 254.6,
  // the same again
  259.2, 264.9, 269.6, 275.2, 280, 285.5, 290.2, 295.8,
  // ending
  300.4, 306.1, 310.7, 315,
];
