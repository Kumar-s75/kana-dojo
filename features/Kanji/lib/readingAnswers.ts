// Dataset readings pair romaji and kana, e.g. "kan カン" for 漢.
export const readingAnswers = (reading: string): string[] =>
  reading.trim().split(/\s+/).filter(Boolean);
