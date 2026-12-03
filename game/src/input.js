// input.js — keyboard and mouse for Rhyme Relay.
// One job: turn keys and clicks into game calls. It owns no state: it
// calls the game, then asks render to repaint.
import { renderPlay, renderFeedback, renderEnd, showScreen } from './render.js';

// Wire every control on the page to the round. `hooks` carries the
// callbacks the main module owns: onStart, onFinish, onAgain.
export function bindInput(game, hooks) {
  const input = document.getElementById('guess-input');

  const submit = () => {
    const value = input.value;
    const res = game.submit(value);
    renderFeedback(res.message, res.ok);
    if (res.ok) input.value = '';
    renderPlay(game);
    input.focus();
  };

  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') submit();
  });
  document.getElementById('btn-submit').addEventListener('click', submit);

  document.getElementById('btn-hint').addEventListener('click', () => {
    const word = game.hint();
    if (word) {
      renderFeedback(`Hint: ${word.toUpperCase()} — type it to score it!`, true);
    } else {
      renderFeedback('No hints left, or no rhymes left to reveal.', false);
    }
    renderPlay(game);
    input.focus();
  });

  document.getElementById('btn-finish').addEventListener('click', () => {
    hooks.onFinish();
  });

  document.getElementById('btn-start').addEventListener('click', () => {
    hooks.onStart();
  });
  document.getElementById('btn-again').addEventListener('click', () => {
    hooks.onAgain();
  });
  document.getElementById('btn-howto').addEventListener('click', () => {
    hooks.onHowto();
  });

  // H for a hint, Esc back to the how-to screen, from anywhere.
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'h' || ev.key === 'H') {
      if (!document.getElementById('screen-play').classList.contains('hidden')) {
        document.getElementById('btn-hint').click();
      }
    }
    if (ev.key === 'Escape') hooks.onHowto();
  });
}

// Focus the guess box when a round starts, so typing just works.
export function focusGuess() {
  document.getElementById('guess-input').focus();
}
