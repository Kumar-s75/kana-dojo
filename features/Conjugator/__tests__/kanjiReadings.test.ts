import { expect, it } from 'vitest';
import { conjugateOrThrow } from '../lib/engine/conjugate';

it.each([
  ['食べる', 'たべる', 'taberu', '食べます', 'たべます', 'tabemasu'],
  ['書く', 'かく', 'kaku', '書きます', 'かきます', 'kakimasu'],
  ['帰る', 'かえる', 'kaeru', '帰ります', 'かえります', 'kaerimasu'],
  [
    '勉強する',
    'べんきょうする',
    'benkyousuru',
    '勉強します',
    'べんきょうします',
    'benkyoushimasu',
  ],
])(
  'reads %s without changing its spelling',
  (input, reading, romaji, kanji, hiragana, polite) => {
    const result = conjugateOrThrow(input);
    expect(result.verb).toMatchObject({ reading, romaji });
    expect(result.forms.find(form => form.id === 'masu')).toMatchObject({
      kanji,
      hiragana,
      romaji: polite,
    });
    for (const form of result.forms) expect(form.romaji).toMatch(/^[a-z]+$/i);
  },
);

it('omits unknown kanji readings', () => {
  const result = conjugateOrThrow('謎めく');
  expect(result.verb.romaji).toBe('');
  expect(result.forms.every(form => !form.romaji)).toBe(true);
});
