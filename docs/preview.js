'use strict';

const dial = document.getElementById('dial');
const message = document.getElementById('message');
const moves = document.querySelectorAll('.turns button');
const original = { src: dial.src, alt: dial.alt, message: message.textContent };

function show(move) {
  for (const button of moves) {
    button.setAttribute('aria-pressed', String(button === move));
  }

  if (!move) {
    dial.src = original.src;
    dial.alt = original.alt;
    message.textContent = original.message;
    return;
  }

  const { image, lit } = move.dataset;
  const description = move.getAttribute('aria-label');
  dial.src = image + '.png';
  dial.alt = description + '. ' + lit + ' stars lit.';
  const result = lit === '12' ? 'All 12 lit. Solved!' : lit + ' of 12 lit. Try again.';
  message.textContent = description + '. ' + result;
}

for (const button of moves) {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => show(button));
}
document.getElementById('reset').addEventListener('click', () => show(null));
