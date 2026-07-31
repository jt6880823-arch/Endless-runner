// Score.js — score accumulation, display updates, and high-score persistence

export default class Score {
  constructor(scoreElId, bestElId, storageKey = 'endlessRunnerBest') {
    this.value = 0;
    this.storageKey = storageKey;
    this.scoreEl = document.getElementById(scoreElId);
    this.bestEl = document.getElementById(bestElId);

    this.best = parseInt(localStorage.getItem(this.storageKey) || '0', 10);
    this.bestEl.textContent = this.best;
  }

  reset() {
    this.value = 0;
    this.render();
  }

  update(dt, speed) {
    // score grows with distance traveled (tied to current speed)
    this.value += speed * dt * 0.1;
    this.render();
  }

  render() {
    this.scoreEl.textContent = Math.floor(this.value);
  }

  finalize() {
    const finalScore = Math.floor(this.value);
    if (finalScore > this.best) {
      this.best = finalScore;
      localStorage.setItem(this.storageKey, this.best);
      this.bestEl.textContent = this.best;
    }
    return finalScore;
  }
}
