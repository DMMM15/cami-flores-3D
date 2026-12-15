// Ensambla toda la escena 3D en una sola nube de puntos.

import { buildCharacter } from './character.js';
import { buildBouquet } from './bouquet.js';

export function buildScene() {
  const points = [];
  buildCharacter(points, -4.8);
  buildBouquet(points, 2.5);
  return points;
}
