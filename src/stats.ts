import { countTokens } from "./token";

export function stats(before: string, after: string) {
  const bChars = before.length;
  const aChars = after.length;

  const bTokens = countTokens(before);
  const aTokens = countTokens(after);

  const diff = bTokens - aTokens;
  const rate = ((diff / bTokens) * 100).toFixed(1);

  return {
    beforeChars: bChars,
    afterChars: aChars,
    beforeTokens: bTokens,
    afterTokens: aTokens,
    rate
  };
}