export interface TextStats {
  chars: number;
  charsNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingMinutes: number;
}

/** Live stats for pasted text. Words follow Unicode letters/numbers; empty input → zeros. */
export function countText(text: string): TextStats {
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const words = (text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? []).length;
  const sentences = text.trim() === '' ? 0 : (text.match(/[.!?]+(?:\s|$)/g) ?? []).length || (text.trim() ? 1 : 0);
  const paragraphs = text.trim() === '' ? 0 : text.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const lines = text === '' ? 0 : text.split(/\n/).length;
  const readingMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 230));
  return { chars, charsNoSpaces, words, sentences, paragraphs, lines, readingMinutes };
}
