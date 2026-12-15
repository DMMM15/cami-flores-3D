// Configuración central: aquí puedes personalizar casi todo sin tocar el resto del código.

// Caracteres ASCII de menor a mayor densidad luminosa
export const ASCII_CHARS = ' .:-=+*#%@0';

// Dirección de la luz principal (se normaliza en renderer.js)
export const LIGHT_DIR = { x: -0.35, y: -0.75, z: 0.56 };

// Cámara y animación
export const CAMERA = {
  initialRotationY: -0.32,
  initialRotationX: 0.08,
  autoRotateSpeed: 0.0085,
  fov: 45,
  minZoom: 0.45,
  maxZoom: 2.6,
};

// Fondo espacial
export const BACKGROUND = {
  color: '#050508',
  heartColors: ['#ff4d6d', '#ff758f', '#ff8fa3', '#e01e37', '#ffb3c1'],
};

// Paleta de colores de la escena (con contraste optimizado sobre fondo negro)
export const COLORS = {
  WHITE: { r: 250, g: 252, b: 255 },
  SOFT_WHITE: { r: 215, g: 224, b: 238 },
  BLACK: { r: 95, g: 108, b: 132 }, // gris azulado carbón bien legible en ASCII
  DARK: { r: 75, g: 85, b: 108 },
  SMILE: { r: 110, g: 120, b: 145 },
  COLLAR: { r: 245, g: 45, b: 75 },
  RIBBON: { r: 245, g: 45, b: 75 },
  WRAP: { r: 240, g: 190, b: 205 },
  STEM: { r: 58, g: 210, b: 115 },
  LEAVES: [
    { r: 46, g: 215, b: 118 },
    { r: 39, g: 185, b: 102 },
    { r: 95, g: 225, b: 148 },
  ],
};
