// render.js — what the player sees, from the game's state.
// One job: paint the three screens (how-to, play, end) into the DOM.
// It never owns game logic: game.js decides, this file only shows.
import { WORD_COUNT } from './words.js';

const $ = (id) => document.getElementById(id);

// Show one screen, hide the other two.
export function showScreen(name) {
  for (const s of ['howto', 'play', 'end']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
}

// Fill the how-to screen's live numbers (wordbook size, round length).
export function renderHowto() {
  $('howto-wordcount').textContent = String(WORD_COUNT);
}

// Paint the play screen from the round's state.
export function renderPlay(game) {
  $('hud-seconds').textContent = String(game.secondsLeft);
  $('hud-timer-fill').style.width = `${(game.secondsLeft / 90) * 100}%`;
  $('hud-timer-fill').classList.toggle('low', game.secondsLeft <= 15);
  $('hud-score').textContent = String(game.score);
  $('hud-chain').textContent = String(game.wordsPlayed);
  $('hud-rhymes').textContent = String(game.rhymesLeft);
  $('hud-hints').textContent = String(game.hintsLeft);
  $('btn-hint').disabled = game.hintsLeft <= 0 || game.rhymesLeft === 0;
  renderChain(game);
  renderPrompt(game);
}

// The chain of words as tiles, opener first, latest last and lit up.
function renderChain(game) {
  const box = $('chain-tiles');
  box.textContent = '';
  game.chain.forEach((word, i) => {
    const tile = document.createElement('span');
    tile.className = 'tile' + (i === 0 ? ' tile-opener' : '') + (i === game.chain.length - 1 && i > 0 ? ' tile-latest' : '');
    tile.textContent = word.toUpperCase();
    box.appendChild(tile);
    if (i < game.chain.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '→';
      box.appendChild(arrow);
    }
  });
}

// The prompt line: what the next word must rhyme with, and how long.
function renderPrompt(game) {
  const last = game.lastWord;
  $('prompt-word').textContent = last.toUpperCase();
  $('prompt-need').textContent = `at least ${last.length} letters`;
  const hint = $('hint-chip');
  if (game.hintWord) {
    hint.textContent = `Hint: ${game.hintWord.toUpperCase()} rhymes — type it to score!`;
    hint.classList.remove('hidden');
  } else {
    hint.classList.add('hidden');
  }
}

// The feedback line under the input: green for a hit, red for a miss.
export function renderFeedback(message, ok) {
  const line = $('feedback');
  line.textContent = message;
  line.classList.toggle('ok', ok === true);
  line.classList.toggle('bad', ok === false);
}

// Paint the end screen from the finished round.
export function renderEnd(game) {
  $('end-score').textContent = String(game.score);
  $('end-words').textContent = String(game.wordsPlayed);
  $('end-longest').textContent = String(game.chain.length);
  $('end-best').textContent = game.bestWord.toUpperCase();
  const list = $('end-chain');
  list.textContent = '';
  game.chain.forEach((word, i) => {
    const tile = document.createElement('span');
    tile.className = 'tile' + (i === 0 ? ' tile-opener' : '');
    tile.textContent = word.toUpperCase();
    list.appendChild(tile);
    if (i < game.chain.length - 1) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '→';
      list.appendChild(arrow);
    }
  });
  $('end-note').textContent =
    game.wordsPlayed === 0
      ? 'No rhymes yet — the next round is a fresh start word.'
      : game.wordsPlayed >= 8
        ? 'A long chain — the rhyme ladder is yours.'
        : 'A solid chain — try to climb one word longer next time.';
}
