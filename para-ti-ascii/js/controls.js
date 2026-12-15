// Controles interactivos: ratón (arrastrar + rueda) y táctil (deslizar + pellizco).

import { CAMERA } from './config.js';

export function createState() {
  return {
    rotationY: CAMERA.initialRotationY,
    rotationX: CAMERA.initialRotationX,
    userZoom: 1.0,
    isDragging: false,
  };
}

const clampZoom = (z) => Math.max(CAMERA.minZoom, Math.min(CAMERA.maxZoom, z));
const clampTilt = (x) => Math.max(-0.65, Math.min(0.65, x));

export function setupControls(canvas, state) {
  let lastX = 0;
  let lastY = 0;
  let initialPinchDistance = null;
  let initialZoom = 1.0;

  // Ratón
  canvas.addEventListener('mousedown', (e) => {
    state.isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    state.rotationY += (e.clientX - lastX) * 0.008;
    state.rotationX = clampTilt(state.rotationX + (e.clientY - lastY) * 0.006);
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    state.isDragging = false;
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      state.userZoom = clampZoom(state.userZoom * (e.deltaY < 0 ? 1.08 : 0.92));
    },
    { passive: false }
  );

  // Táctil
  canvas.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        state.isDragging = true;
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        state.isDragging = false;
        initialPinchDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialZoom = state.userZoom;
      }
    },
    { passive: false }
  );

  canvas.addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault();
      if (e.touches.length === 1 && state.isDragging) {
        state.rotationY += (e.touches[0].clientX - lastX) * 0.01;
        state.rotationX = clampTilt(state.rotationX + (e.touches[0].clientY - lastY) * 0.008);
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
      } else if (e.touches.length === 2 && initialPinchDistance) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        state.userZoom = clampZoom(initialZoom * (dist / initialPinchDistance));
      }
    },
    { passive: false }
  );

  canvas.addEventListener('touchend', () => {
    state.isDragging = false;
    initialPinchDistance = null;
  });
}
