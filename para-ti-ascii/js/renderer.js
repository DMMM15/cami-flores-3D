// Motor de render ASCII 3D: proyecta la nube de puntos, aplica Z-buffer,
// iluminación direccional y dibuja un carácter por celda.

import { ASCII_CHARS, LIGHT_DIR, CAMERA } from './config.js';
import { normalize } from './math.js';

const lightDir = normalize(LIGHT_DIR);

export class AsciiRenderer {
  constructor(canvas, background, scenePoints, state) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.background = background;
    this.points = scenePoints;
    this.state = state;
    this.width = 0;
    this.height = 0;
    this.frame = 0;
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.background.init(this.width, this.height);
  }

  start() {
    const loop = () => {
      this.drawFrame();
      requestAnimationFrame(loop);
    };
    loop();
  }

  drawFrame() {
    const { ctx, width, height, state, points } = this;
    this.frame++;

    this.background.draw(ctx, this.frame, width, height);

    if (!state.isDragging) state.rotationY += CAMERA.autoRotateSpeed;

    // Zoom con efecto de "latido" + zoom del usuario
    const breathingZoom = 1.0 + 0.065 * Math.sin(this.frame * 0.028);
    const minDim = Math.min(width, height);
    const baseScale = (minDim / 34) * state.userZoom * breathingZoom;

    // Tamaño de celda ASCII adaptativo
    const cellSize = Math.max(5, Math.min(9, Math.round(minDim / 105)));
    const cols = Math.ceil(width / cellSize);
    const rows = Math.ceil(height / cellSize);

    const totalCells = cols * rows;
    const zBuffer = new Float32Array(totalCells).fill(-Infinity);
    const charBuffer = new Array(totalCells);
    const colorBuffer = new Array(totalCells);

    const cosY = Math.cos(state.rotationY);
    const sinY = Math.sin(state.rotationY);
    const cosX = Math.cos(state.rotationX);
    const sinX = Math.sin(state.rotationX);

    const centerX = width * 0.5;
    const centerY = height * 0.57;
    const fov = CAMERA.fov;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];

      // Rotación en Y y luego en X
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      // Perspectiva suave
      const perspective = fov / (fov - z2 * 0.65);
      if (perspective <= 0.1) continue;

      const col = Math.floor((centerX + x1 * baseScale * perspective) / cellSize);
      const row = Math.floor((centerY + y2 * baseScale * perspective) / cellSize);
      if (col < 0 || col >= cols || row < 0 || row >= rows) continue;

      const cellIdx = row * cols + col;
      if (z2 <= zBuffer[cellIdx]) continue;
      zBuffer[cellIdx] = z2;

      // Rotar la normal y calcular iluminación
      const nx1 = p.nx * cosY - p.nz * sinY;
      const nz1 = p.nz * cosY + p.nx * sinY;
      const ny2 = p.ny * cosX - nz1 * sinX;
      const nz2 = nz1 * cosX + p.ny * sinX;

      const dot = nx1 * lightDir.x + ny2 * lightDir.y + nz2 * lightDir.z;
      const rim = 1.0 - Math.abs(nz2);
      const shade = Math.max(0.22, Math.min(1.0, 0.50 + dot * 0.52 + rim * 0.14));

      const charIndex = Math.min(
        ASCII_CHARS.length - 1,
        Math.max(1, Math.floor(shade * (ASCII_CHARS.length - 1)))
      );
      charBuffer[cellIdx] = ASCII_CHARS[charIndex];

      const k = 0.45 + shade * 0.72;
      const r = Math.min(255, Math.round(p.color.r * k));
      const g = Math.min(255, Math.round(p.color.g * k));
      const b = Math.min(255, Math.round(p.color.b * k));
      colorBuffer[cellIdx] = `rgb(${r},${g},${b})`;
    }

    // Dibujar los caracteres
    ctx.font = `bold ${cellSize + 1}px 'Courier New', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let r = 0; r < rows; r++) {
      const py = r * cellSize + cellSize * 0.5;
      const rowOffset = r * cols;
      for (let c = 0; c < cols; c++) {
        const idx = rowOffset + c;
        if (zBuffer[idx] > -Infinity) {
          ctx.fillStyle = colorBuffer[idx];
          ctx.fillText(charBuffer[idx], c * cellSize + cellSize * 0.5, py);
        }
      }
    }
  }
}
