const test = require('node:test');
const assert = require('node:assert/strict');
const { findRandomEligible, missingFrom, missingNote } = require('./community-selection.cjs');

test('skip issued, completed, malformed and already published facts', () => {
  const fresh = { fact: 'new' };
  const skip = [{ issued: true, fact: 'a' }, { completed: true, fact: 'b' },
    {}, { fact: '  Japan  fact ' }];
  const allowed = missingFrom(['Japan fact'], 'fact');
  assert.equal(findRandomEligible(skip, allowed), null);
  assert.equal(findRandomEligible([...skip, fresh], allowed), fresh);
});

test('match quote text regardless of backlog metadata', () => {
  const allowed = missingFrom([{ japanese: 'ゲーム' }, {}], 'japanese');
  assert.equal(allowed({ id: 1, japanese: 'ｹﾞｰﾑ' }), false);
  assert.equal(allowed({ japanese: '別' }), true);
});

test('skip legacy notes and match complete lines in the destination', () => {
  const file = 'docs/community-notes/maintenance-observations.md';
  const allowed = missingNote();
  assert.equal(allowed({ note: 'legacy' }), false);
  const text = require('node:fs').readFileSync(file, 'utf8').trim().split('\n')[0];
  assert.equal(allowed({ file, text }), false);
  assert.equal(allowed({ file, text: text + ' additional sentence' }), true);
});
