// Obstacle.js — cactus (ground) and bird (flying) obstacles

export class Obstacle {
  constructor(x, groundY, type = 'cactus') {
    this.type = type;
    this.groundY = groundY;

    if (type === 'cactus') {
      this.width = 20 + Math.random() * 16;
      this.height = 34 + Math.random() * 22;
      this.x = x;
      this.y = groundY - this.height;
    } else {
      // bird flies at roughly jump height
      this.width = 34;
      this.height = 22;
      this.x = x;
      this.y = groundY - 90 - Math.random() * 40;
      this.wingToggle = Math.random() * 10;
    }
  }

  update(dt, speed) {
    this.x -= speed * dt;
    if (this.type === 'bird') this.wingToggle += dt * 10;
  }

  isOffScreen() {
    return this.x + this.width < 0;
  }

  getBounds() {
    const pad = 4;
    return {
      x: this.x + pad,
      y: this.y + pad,
      width: this.width - pad * 2,
      height: this.height - pad * 2
    };
  }

  draw(ctx) {
    if (this.type === 'cactus') {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(this.x, this.y, this.width, this.height);
    } else {
      ctx.fillStyle = '#334155';
      const flap = Math.sin(this.wingToggle) * 8;
      ctx.fillRect(this.x, this.y + this.height / 2 - 3, this.width, 6);
      ctx.fillRect(this.x + this.width / 2 - 3, this.y - flap, 6, this.height / 2);
    }
  }
}

export class ObstacleManager {
  constructor(groundY, canvasWidth) {
    this.groundY = groundY;
    this.canvasWidth = canvasWidth;
    this.obstacles = [];
    this.spawnTimer = 0;
    this.spawnInterval = 1500; // ms, adjusted dynamically in update()
  }

  reset() {
    this.obstacles = [];
    this.spawnTimer = 0;
    this.spawnInterval = 1500;
  }

  update(dt, speed, canvasWidth) {
    this.canvasWidth = canvasWidth;

    this.spawnTimer += dt * 1000;
    // spawn a bit less frequently as speed rises, but stays playable
    const minInterval = Math.max(700, 1500 - speed * 0.6);
    if (this.spawnTimer > minInterval + Math.random() * 600) {
      this.spawnTimer = 0;
      const type = Math.random() < 0.22 ? 'bird' : 'cactus';
      this.obstacles.push(new Obstacle(this.canvasWidth + 20, this.groundY, type));
    }

    this.obstacles.forEach(o => o.update(dt, speed));
    this.obstacles = this.obstacles.filter(o => !o.isOffScreen());
  }

  draw(ctx) {
    this.obstacles.forEach(o => o.draw(ctx));
  }

  checkCollision(playerBounds) {
    return this.obstacles.some(o => rectsOverlap(playerBounds, o.getBounds()));
  }
}

function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}
