// main.js — the entrypoint: wire the game, the screens and the clock.
// One job: start a round, keep the clock, and end it. The screens are
// render.js's, the input is input.js's, the rules are game.js's.
import { RhymeGame, ROUND_SECONDS } from './game.js';
import { renderHowto, renderPlay, renderFeedback, renderEnd, showScreen } from './render.js';
import { bindInput, focusGuess } from './input.js';

const game = new RhymeGame();
let timer = null;

function stopClock() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

function startClock() {
  stopClock();
  timer = setInterval(() => {
    if (game.tick()) {
      stopClock();
      endRound();
    }
    renderPlay(game);
  }, 1000);
}

function startRound() {
  game.reset();
  showScreen('play');
  renderPlay(game);
  renderFeedback(game.lastMessage, true);
  document.getElementById('guess-input').value = '';
  focusGuess();
  startClock();
}

function endRound() {
  stopClock();
  game.finish();
  renderEnd(game);
  showScreen('end');
}

function showHowto() {
  stopClock();
  renderHowto();
  showScreen('howto');
}

import { familyOf } from './words.js';

// A fixed chain for the screenshot states: the opener is set by hand
// (never random), then each word joins by the game's own submit, so the
// preset is a real round, not a painted picture.
function presetChain(words) {
  game.reset();
  const first = words[0];
  game.startWord = first;
  game.family = familyOf(first);
  game.chain = [first];
  game.used = new Set([first]);
  game.score = 0;
  game.lastMessage = `Round word: ${first.toUpperCase()} — rhyme with it!`;
  for (const w of words.slice(1)) game.submit(w);
}

// Screenshot states for the maker: ?shot=howto shows the rules,
// ?shot=play a round in progress, ?shot=end a finished round. Each is
// the app's own code rendering a fixed state, nothing edited.
function applyShotParam() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === 'play') {
    presetChain(['bee', 'tree', 'three', 'agree']);
    game.secondsLeft = 47;
    showScreen('play');
    renderPlay(game);
    renderFeedback('+60 — AGREE rhymes with THREE!', true);
    return true;
  }
  if (shot === 'end') {
    presetChain(['bee', 'tree', 'three', 'agree', 'degree']);
    game.secondsLeft = 0;
    game.finish();
    renderEnd(game);
    showScreen('end');
    return true;
  }
  return false;
}

bindInput(game, {
  onStart: startRound,
  onAgain: startRound,
  onFinish: endRound,
  onHowto: showHowto,
});
renderHowto();
showScreen('howto');
if (!applyShotParam()) {
  document.getElementById('guess-input').value = '';
}
