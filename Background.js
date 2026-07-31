// Background.js — simple parallax hills + clouds

export default class Background {
  constructor() {
    this.hillsScroll = 0;
    this.cloudsScroll = 0;

    this.clouds = [
      { x: 100, y: 40, size: 1 },
      { x: 320, y: 70, size: 0.7 },
      { x: 560, y: 30, size: 1.2 },
      { x: 720, y: 90, size: 0.8 }
    ];
  }

  update(dt, speed) {
    // parallax: slower than ground for depth illusion
    this.hillsScroll -= speed * 0.25 * dt;
    this.cloudsScroll -= speed * 0.1 * dt;

    if (this.hillsScroll <= -200) this.hillsScroll += 200;
    if (this.cloudsScroll <= -900) this.cloudsScroll += 900;
  }

  draw(ctx, canvasWidth, canvasHeight, groundY) {
    // hills
    ctx.fillStyle = 'rgba(100, 170, 120, 0.5)';
    for (let x = this.hillsScroll; x < canvasWidth + 200; x += 200) {
      ctx.beginPath();
      ctx.ellipse(x + 100, groundY, 120, 40, 0, Math.PI, 0, true);
      ctx.fill();
    }

    // clouds
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    this.clouds.forEach(c => {
      let x = c.x + this.cloudsScroll;
      // wrap cloud position across a wide virtual span
      x = ((x % 900) + 900) % 900;
      this.drawCloud(ctx, x, c.y, c.size);
    });
  }

  drawCloud(ctx, x, y, scale) {
    ctx.beginPath();
    ctx.arc(x, y, 14 * scale, 0, Math.PI * 2);
    ctx.arc(x + 16 * scale, y - 6 * scale, 12 * scale, 0, Math.PI * 2);
    ctx.arc(x + 30 * scale, y, 15 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
}
