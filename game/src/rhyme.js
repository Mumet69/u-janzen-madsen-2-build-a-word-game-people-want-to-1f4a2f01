// rhyme.js — the rules of Rhyme Relay, as pure functions.
// One job: decide whether a typed word may join the chain, and say why
// not when it may not. No DOM, no state: game.js owns the state.
import { familyOf } from './words.js';

// The reasons a guess can fail, each with the line the player sees.
// The line names the rule, so the feedback teaches the game.
export const REASONS = {
  empty: 'Type a word first.',
  unknown: 'Not in the wordbook — try a word the book knows.',
  rhyme: 'It must rhyme with the last word.',
  short: 'It must be at least as long as the last word.',
  used: 'Already played — find a fresh rhyme.',
};

// Check one guess against the chain's last word and the words used.
// Returns { ok: true, word, family } or { ok: false, reason, detail }.
export function validateGuess(raw, lastWord, used) {
  const word = String(raw).trim().toLowerCase();
  if (word === '') return { ok: false, reason: 'empty', detail: REASONS.empty };
  const family = familyOf(word);
  if (family === null) {
    return { ok: false, reason: 'unknown', detail: REASONS.unknown };
  }
  if (used.has(word)) {
    return { ok: false, reason: 'used', detail: REASONS.used };
  }
  if (lastWord !== null) {
    const lastFamily = familyOf(lastWord);
    if (lastFamily === null || family.key !== lastFamily.key) {
      return { ok: false, reason: 'rhyme', detail: `${REASONS.rhyme} Last word: ${lastWord.toUpperCase()} (-${lastFamily ? lastFamily.key : '?'})` };
    }
    if (word.length < lastWord.length) {
      return { ok: false, reason: 'short', detail: `${REASONS.short} Last word has ${lastWord.length} letters.` };
    }
  }
  return { ok: true, word, family };
}

// Points for a word that joins the chain: its length times ten, plus
// five for each word already in the chain after the opener.
export function pointsFor(word, chainLength) {
  return word.length * 10 + chainLength * 5;
}

// Words of the current family the player has not used yet, in book
// order. Powers the hint button and the "rhymes left" count.
export function unusedRhymes(family, used) {
  return family.words.filter((w) => !used.has(w));
}
