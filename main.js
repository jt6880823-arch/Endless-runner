// main.js — entry point: wires up start/restart buttons and boots the Game

import Game from './game.js';

const canvas = document.getElementById('gameCanvas');
const startScreen = document.getElementById('startScreen');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const game = new Game(canvas);

startBtn.addEventListener('click', () => {
  startScreen.classList.add('hidden');
  game.start();
});

restartBtn.addEventListener('click', () => {
  game.restart();
});
