// Player.js — runner character: jump physics + drawing

export default class Player {
  constructor(groundY) {
    this.width = 34;
    this.height = 46;
    this.x = 60;
    this.groundY = groundY;
    this.y = groundY - this.height;

    this.velocityY = 0;
    this.gravity = 1900;
    this.jumpForce = -680;

    this.isJumping = false;
    this.legToggle = 0; // simple running-leg animation timer
  }

  jump() {
    if (!this.isJumping) {
      this.velocityY = this.jumpForce;
      this.isJumping = true;
      return true; // jump actually happened
    }
    return false;
  }

  update(dt) {
    this.velocityY += this.gravity * dt;
    this.y += this.velocityY * dt;

    const floor = this.groundY - this.height;
    if (this.y >= floor) {
      this.y = floor;
      this.velocityY = 0;
      this.isJumping = false;
    }

    if (!this.isJumping) {
      this.legToggle += dt * 12;
    }
  }

  getBounds() {
    // slightly shrink hitbox for fairer collisions
    const pad = 6;
    return {
      x: this.x + pad,
      y: this.y + pad,
      width: this.width - pad * 2,
      height: this.height - pad * 2
    };
  }

  draw(ctx) {
    ctx.fillStyle = '#1e293b';

    // body
    ctx.fillRect(this.x, this.y, this.width, this.height * 0.65);

    // head
    ctx.fillRect(this.x + 4, this.y - 10, this.width - 8, 14);

    // legs (simple alternating animation while on ground)
    const legOffset = this.isJumping ? 0 : Math.sin(this.legToggle) * 6;
    ctx.fillRect(this.x + 4, this.y + this.height * 0.65, 8, this.height * 0.35 - legOffset);
    ctx.fillRect(this.x + this.width - 12, this.y + this.height * 0.65, 8, this.height * 0.35 + legOffset);
  }
}
