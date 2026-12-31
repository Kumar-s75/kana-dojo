import { describe, expect, it } from 'vitest';
import { kana } from '../data/kana';
import {
  getKanaTilesQuestionShape,
  getPlayableWordLength,
} from './getKanaTilesQuestionShape';

describe('getKanaTilesQuestionShape', () => {
  it('keeps the standard tile counts when enough characters are selected', () => {
    expect(
      getKanaTilesQuestionShape({
        wordLength: 1,
        availableCharacterCount: 5,
      }),
    ).toEqual({ canGenerate: true, tileCount: 3 });

    expect(
      getKanaTilesQuestionShape({
        wordLength: 2,
        availableCharacterCount: 5,
      }),
    ).toEqual({ canGenerate: true, tileCount: 4 });

    expect(
      getKanaTilesQuestionShape({
        wordLength: 3,
        availableCharacterCount: 5,
      }),
    ).toEqual({ canGenerate: true, tileCount: 5 });
  });

  it('allows adaptive word length to progress for three-character kana groups', () => {
    expect(
      getKanaTilesQuestionShape({
        wordLength: 2,
        availableCharacterCount: 3,
      }),
    ).toEqual({ canGenerate: true, tileCount: 3 });

    expect(
      getKanaTilesQuestionShape({
        wordLength: 3,
        availableCharacterCount: 3,
      }),
    ).toEqual({ canGenerate: true, tileCount: 3 });
  });

  it('rejects pools that cannot supply the target word length', () => {
    expect(
      getKanaTilesQuestionShape({
        wordLength: 3,
        availableCharacterCount: 2,
      }),
    ).toEqual({ canGenerate: false, tileCount: 0 });
  });
});

describe('getPlayableWordLength', () => {
  it('keeps adaptive rounds playable for every single group in either direction', () => {
    for (const group of kana) {
      for (const prompts of [group.kana, group.romanji]) {
        const wordLength = getPlayableWordLength(3, prompts);
        expect(wordLength).toBeLessThanOrEqual(new Set(prompts).size);
        expect(
          getKanaTilesQuestionShape({
            wordLength,
            availableCharacterCount: prompts.length,
          }).canGenerate,
        ).toBe(true);
      }
    }
  });

  it('counts distinct prompts and never increases the requested length', () => {
    expect(getPlayableWordLength(3, ['ka', 'ka', 'ki'])).toBe(2);
    expect(getPlayableWordLength(3, ['や', 'ゆ', 'よ'])).toBe(3);
    expect(getPlayableWordLength(1, ['や', 'ゆ', 'よ'])).toBe(1);
    expect(getPlayableWordLength(3, [])).toBe(0);
  });
});
