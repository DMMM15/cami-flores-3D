// Fondo espacial: estrellas parpadeantes y corazones flotantes.

import { BACKGROUND } from './config.js';

export class Background {
  constructor() {
    this.stars = [];
    this.hearts = [];
  }

  init(width, height) {
    this.stars = [];
    this.hearts = [];

    const starCount = Math.min(260, Math.floor((width * height) / 4800));
    for (let i = 0; i < starCount; i++) {
      this.stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() < 0.75 ? 1.2 : 2.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.035,
        baseAlpha: 0.35 + Math.random() * 0.65,
      });
    }

    const heartCount = Math.min(34, Math.max(16, Math.floor((width * height) / 38000)));
    const colors = BACKGROUND.heartColors;
    for (let i = 0; i < heartCount; i++) {
      this.hearts.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 7 + Math.random() * 6,
        vy: -0.18 - Math.random() * 0.35, // flotan hacia arriba
        vx: (Math.random() - 0.5) * 0.25,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.02,
        alpha: 0.45 + Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  draw(ctx, time, width, height) {
    ctx.fillStyle = BACKGROUND.color;
    ctx.fillRect(0, 0, width, height);

    for (const s of this.stars) {
      const twinkle = 0.55 + 0.45 * Math.sin(time * s.speed + s.phase);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha * twinkle})`;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const h of this.hearts) {
      h.y += h.vy;
      h.x += h.vx + Math.sin(time * h.swaySpeed + h.swayPhase) * 0.22;

      if (h.y < -20) {
        h.y = height + 20;
        h.x = Math.random() * width;
      }
      if (h.x < -20) h.x = width + 20;
      if (h.x > width + 20) h.x = -20;

      ctx.globalAlpha = h.alpha * (0.75 + 0.25 * Math.sin(time * 0.03 + h.swayPhase));
      ctx.fillStyle = h.color;
      ctx.font = `${Math.round(h.size)}px monospace`;
      ctx.fillText('♥', h.x, h.y);
    }
    ctx.globalAlpha = 1.0;
  }
}
