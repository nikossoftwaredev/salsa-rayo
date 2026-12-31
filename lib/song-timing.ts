/** Index of the line being sung at `time`, or -1 before the first one */
export const getActiveLine = (starts: number[], time: number) =>
  starts.findLastIndex((start) => start <= time);

interface MarkLineParams {
  starts: number[];
  index: number;
  time: number;
}

/**
 * Sets the start of one line. Times always stay in order: a mark can't fall
 * before the previous line, and later lines it overtakes move up to it.
 */
export const markLine = ({ starts, index, time }: MarkLineParams) => {
  const marked = Math.max(time, starts[index - 1] ?? 0);
  const next = starts.map((start, i) => (i > index ? Math.max(start, marked) : start));
  next[index] = marked;

  return next;
};

export const isValidTiming = (starts: unknown, lineCount: number): starts is number[] =>
  Array.isArray(starts) &&
  starts.length <= lineCount &&
  starts.every((start, i) => Number.isFinite(start) && start >= (i ? starts[i - 1] : 0));
