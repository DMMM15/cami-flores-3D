// Snoopy sentado sosteniendo el ramo de flores (alta definición ASCII).
// Coordenadas: Y negativo es arriba, Y positivo es abajo. Snoopy mira hacia +X.

import { addEllipsoid, addCylinder } from './geometry.js';
import { COLORS } from './config.js';

export function buildCharacter(points, sx = -5.2) {
  const { WHITE, SOFT_WHITE, BLACK, DARK, SMILE, COLLAR } = COLORS;

  // Cabeza (cráneo redondo bien definido)
  addEllipsoid(points, sx - 0.5, -9.5, 0.0, 3.8, 3.6, 3.5, WHITE, 1.7);
  // Hocico largo característico hacia +X
  addEllipsoid(points, sx + 3.7, -8.6, 0.0, 3.5, 2.05, 2.35, WHITE, 1.85);
  // Punta de la nariz negra
  addEllipsoid(points, sx + 7.1, -9.1, 0.0, 1.0, 0.88, 1.0, BLACK, 2.4);

  // Sonrisa curva debajo del hocico para darle expresión clara
  addCylinder(points, sx + 2.2, -7.2, 1.75, sx + 4.8, -7.4, 1.55, 0.22, 0.22, SMILE, 1.8);
  addCylinder(points, sx + 2.2, -7.2, -1.75, sx + 4.8, -7.4, -1.55, 0.22, 0.22, SMILE, 1.8);

  // Ojos negros verticales y cejas pequeñas
  addEllipsoid(points, sx + 2.1, -10.4, 1.75, 0.48, 0.82, 0.48, DARK, 2.4);
  addEllipsoid(points, sx + 2.1, -10.4, -1.75, 0.48, 0.82, 0.48, DARK, 2.4);
  addEllipsoid(points, sx + 1.9, -11.5, 1.65, 0.45, 0.22, 0.35, DARK, 2.0);
  addEllipsoid(points, sx + 1.9, -11.5, -1.65, 0.45, 0.22, 0.35, DARK, 2.0);

  // Orejas largas caídas negras a los costados
  addEllipsoid(points, sx - 1.3, -8.1, 3.75, 1.45, 3.5, 0.95, BLACK, 1.9);
  addEllipsoid(points, sx - 1.3, -8.1, -3.75, 1.45, 3.5, 0.95, BLACK, 1.9);

  // Collar rojo en el cuello
  addCylinder(points, sx - 0.5, -5.4, 0.0, sx - 0.3, -4.5, 0.1, 2.25, 2.45, COLLAR, 1.9);

  // Torso sentado con barriguita definida
  addEllipsoid(points, sx - 0.8, 0.5, 0.0, 3.6, 5.2, 3.4, SOFT_WHITE, 1.65);

  // Mancha negra característica en la espalda
  addEllipsoid(points, sx - 3.7, -0.5, 0.0, 1.0, 2.4, 2.0, BLACK, 1.8);

  // Patas traseras largas y deditos marcados
  addEllipsoid(points, sx + 1.3, 5.2, 2.4, 3.2, 1.45, 1.55, WHITE, 1.65);
  addEllipsoid(points, sx + 1.6, 5.2, -2.2, 3.2, 1.45, 1.55, WHITE, 1.65);
  // Líneas de separación de dedos en las patas
  addCylinder(points, sx + 3.2, 5.0, 2.9, sx + 4.4, 5.2, 2.9, 0.18, 0.18, DARK, 1.6);
  addCylinder(points, sx + 3.2, 5.0, 1.9, sx + 4.4, 5.2, 1.9, 0.18, 0.18, DARK, 1.6);
  addCylinder(points, sx + 3.5, 5.0, -2.7, sx + 4.7, 5.2, -2.7, 0.18, 0.18, DARK, 1.6);
  addCylinder(points, sx + 3.5, 5.0, -1.7, sx + 4.7, 5.2, -1.7, 0.18, 0.18, DARK, 1.6);

  // Colita pequeña atrás
  addEllipsoid(points, sx - 4.6, 3.1, -0.3, 0.85, 1.7, 0.85, WHITE, 1.7);

  // Brazos sosteniendo el ramo (hacia +X)
  addCylinder(points, sx + 0.5, -2.5, 2.9, sx + 6.0, -1.2, 2.3, 1.15, 1.0, WHITE, 1.7);
  addCylinder(points, sx + 0.8, -2.5, -2.7, sx + 6.2, -1.2, -1.5, 1.15, 1.0, WHITE, 1.7);

  // Patitas delanteras agarrando el centro del ramo
  addEllipsoid(points, sx + 6.4, -1.1, 2.1, 1.2, 1.1, 1.1, WHITE, 1.8);
  addEllipsoid(points, sx + 6.6, -1.1, -1.4, 1.2, 1.1, 1.1, WHITE, 1.8);
}
