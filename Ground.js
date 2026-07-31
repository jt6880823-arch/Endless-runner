// Ground.js — scrolling ground strip

export default class Ground {
  constructor(y) {
    this.y = y;
    this.scrollX = 0;
    this.segmentWidth = 40;
  }

  update(dt, speed) {
    this.scrollX -= speed * dt;
    if (this.scrollX <= -this.segmentWidth) {
      this.scrollX += this.segmentWidth;
    }
  }

  draw(ctx, canvasWidth, canvasHeight) {
    // solid ground base
    ctx.fillStyle = '#d6c39a';
    ctx.fillRect(0, this.y, canvasWidth, canvasHeight - this.y);

    // top line
    ctx.strokeStyle = '#8a7654';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, this.y);
    ctx.lineTo(canvasWidth, this.y);
    ctx.stroke();

    // scrolling dash marks for a sense of motion
    ctx.fillStyle = '#8a7654';
    for (let x = this.scrollX; x < canvasWidth; x += this.segmentWidth) {
      ctx.fillRect(x, this.y + 8, 18, 3);
    }
  }
}
