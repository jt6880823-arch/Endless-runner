// Input.js — keyboard + touch/click input, exposes a simple jump-request flag

export default class Input {
  constructor(target) {
    this.jumpRequested = false;

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        this.jumpRequested = true;
      }
    });

    target.addEventListener('mousedown', () => {
      this.jumpRequested = true;
    });

    target.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.jumpRequested = true;
    }, { passive: false });
  }

  // call once per frame; returns true only on the frame the jump was requested
  consumeJump() {
    if (this.jumpRequested) {
      this.jumpRequested = false;
      return true;
    }
    return false;
  }
}
