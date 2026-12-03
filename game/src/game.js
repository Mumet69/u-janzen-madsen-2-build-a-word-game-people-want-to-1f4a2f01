// game.js — the state of one round of Rhyme Relay.
// One job: hold the round's state and move it forward. No DOM here:
// render.js reads this state and paints it; input.js calls these methods.
import { randomStartWord, WORD_COUNT } from './words.js';
import { validateGuess, pointsFor, unusedRhymes } from './rhyme.js';

export const ROUND_SECONDS = 90;
export const MAX_HINTS = 3;

// A round's state, fresh for every game.
export class RhymeGame {
  constructor() {
    this.reset();
  }

  reset() {
    const start = randomStartWord();
    this.startWord = start.word;
    this.family = start.family;
    this.chain = [start.word];
    this.used = new Set([start.word]);
    this.score = 0;
    this.hintsLeft = MAX_HINTS;
    this.hintWord = null;
    this.secondsLeft = ROUND_SECONDS;
    this.over = false;
    this.lastPoints = 0;
    this.lastMessage = `Round word: ${start.word.toUpperCase()} — rhyme with it!`;
    this.lastOk = true;
  }

  // The word the next guess must rhyme with, or null before the first.
  get lastWord() {
    return this.chain[this.chain.length - 1];
  }

  // How many rhymes of the current family are still unused.
  get rhymesLeft() {
    return unusedRhymes(this.family, this.used).length;
  }

  // Submit one typed word. Returns { ok, message, points }.
  submit(raw) {
    if (this.over) return { ok: false, message: 'Round over — start a new one.', points: 0 };
    const check = validateGuess(raw, this.lastWord, this.used);
    if (!check.ok) {
      this.lastMessage = check.detail;
      this.lastOk = false;
      this.lastPoints = 0;
      return { ok: false, message: check.detail, points: 0 };
    }
    const points = pointsFor(check.word, this.chain.length - 1);
    this.chain.push(check.word);
    this.used.add(check.word);
    this.score += points;
    this.hintWord = null;
    this.lastPoints = points;
    this.lastOk = true;
    this.lastMessage = `+${points} — ${check.word.toUpperCase()} rhymes with ${this.chain[this.chain.length - 2].toUpperCase()}!`;
    return { ok: true, message: this.lastMessage, points };
  }

  // Reveal one unused rhyme of the current family. Costs one hint.
  hint() {
    if (this.over) return null;
    if (this.hintsLeft <= 0) return null;
    const left = unusedRhymes(this.family, this.used);
    if (left.length === 0) return null;
    this.hintsLeft -= 1;
    this.hintWord = left[Math.floor(Math.random() * left.length)];
    return this.hintWord;
  }

  // One second of the clock. Returns true the moment the round ends.
  tick() {
    if (this.over) return false;
    this.secondsLeft -= 1;
    if (this.secondsLeft <= 0) {
      this.secondsLeft = 0;
      this.over = true;
      return true;
    }
    return false;
  }

  // End the round early, by the player's choice.
  finish() {
    this.over = true;
  }

  // The longest word played this round, for the end screen.
  get bestWord() {
    let best = this.chain[0];
    for (const w of this.chain) if (w.length > best.length) best = w;
    return best;
  }

  // How many words the player added after the opener.
  get wordsPlayed() {
    return this.chain.length - 1;
  }
}

// The size of the wordbook, for the how-to screen.
export { WORD_COUNT };
