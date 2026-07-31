// game.js — ties Player, Obstacle, Ground, Background, Input, Score, Audio together

import Player from './Player.js';
import { ObstacleManager } from './Obstacle.js';
import Ground from './Ground.js';
import Background from './Background.js';
import Input from './Input.js';
import Score from './Score.js';
import AudioManager from './Audio.js';

export default class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    this.overScreen = document.getElementById('overScreen');
    this.finalScoreEl = document.getElementById('finalScore');

    this.resize();
    window.addEventListener('resize', () => this.resize());

    this.input = new Input(canvas);
    this.audio = new AudioManager();
    this.score = new Score('score', 'best');

    this.state = 'idle'; // idle | playing | over
    this.lastTime = null;
    this.rafId = null;

    this.speed = 300; // px/sec, increases over time
  }

  resize() {
    this.canvas.width = this.canvas.clientWidth;
    this.canvas.height = this.canvas.clientHeight;
    this.groundY = this.canvas.height - 40;
  }

  start() {
    this.resize();
    this.player = new Player(this.groundY);
    this.obstacles = new ObstacleManager(this.groundY, this.canvas.width);
    this.ground = new Ground(this.groundY);
    this.background = new Background();

    this.speed = 300;
    this.score.reset();
    this.state = 'playing';
    this.lastTime = null;

    cancelAnimationFrame(this.rafId);
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  restart() {
    this.overScreen.classList.add('hidden');
    this.start();
  }

  loop(timestamp) {
    if (!this.lastTime) this.lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000);
    this.lastTime = timestamp;

    this.update(dt);
    this.draw();

    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  update(dt) {
    if (this.state !== 'playing') return;

    // gradually speed up the game over time
    this.speed = Math.min(750, this.speed + dt * 6);

    if (this.input.consumeJump()) {
      const jumped = this.player.jump();
      if (jumped) this.audio.playJump();
    }

    this.player.update(dt);
    this.ground.update(dt, this.speed);
    this.background.update(dt, this.speed);
    this.obstacles.update(dt, this.speed, this.canvas.width);
    this.score.update(dt, this.speed);

    if (this.obstacles.checkCollision(this.player.getBounds())) {
      this.gameOver();
    }
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.clearRect(0, 0, w, h);

    this.background.draw(ctx, w, h, this.groundY);
    this.ground.draw(ctx, w, h);
    this.obstacles.draw(ctx);
    if (this.player) this.player.draw(ctx);
  }

  gameOver() {
    this.state = 'over';
    this.audio.playHit();
    cancelAnimationFrame(this.rafId);

    const finalScore = this.score.finalize();
    this.finalScoreEl.textContent = `Score: ${finalScore}`;
    this.overScreen.classList.remove('hidden');

    // keep drawing the final frame frozen (already drawn in last update loop)
  }
}
