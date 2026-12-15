// Primitivas 3D basadas en nubes de puntos.
// Cada función agrega puntos {x, y, z, nx, ny, nz, color} al arreglo `points`.

import { normalize, cross } from './math.js';
import { COLORS } from './config.js';

// Superficie (o volumen) de un elipsoide: cabeza, cuerpo, orejas, pétalos...
export function addEllipsoid(points, cx, cy, cz, rx, ry, rz, color, density = 1.0, hollow = true) {
  const area =
    4 * Math.PI *
    Math.pow((Math.pow(rx * ry, 1.6) + Math.pow(rx * rz, 1.6) + Math.pow(ry * rz, 1.6)) / 3, 1 / 1.6);
  const count = Math.floor(area * 5.6 * density);

  for (let i = 0; i < count; i++) {
    // Distribución uniforme en esfera con espiral áurea
    const u = (i + 0.5) / count;
    const phi = Math.acos(1 - 2 * u);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;

    const rScale = hollow ? 1.0 : Math.cbrt(Math.random());
    const nx = Math.sin(phi) * Math.cos(theta);
    const ny = Math.cos(phi);
    const nz = Math.sin(phi) * Math.sin(theta);

    points.push({
      x: cx + nx * rx * rScale,
      y: cy + ny * ry * rScale,
      z: cz + nz * rz * rScale,
      nx, ny, nz,
      color,
    });
  }
}

// Cilindro (o cono truncado) entre dos puntos: tallos, brazos, cintas...
export function addCylinder(points, x1, y1, z1, x2, y2, z2, r1, r2, color, density = 1.0) {
  const dist = Math.hypot(x2 - x1, y2 - y1, z2 - z1);
  const steps = Math.max(6, Math.floor(dist * 3.0 * density));
  const radialSteps = Math.max(8, Math.floor(2 * Math.PI * Math.max(r1, r2) * 2.7 * density));

  const d = { x: (x2 - x1) / dist, y: (y2 - y1) / dist, z: (z2 - z1) / dist };
  const up = Math.abs(d.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
  const u = normalize(cross(up, d));
  const v = cross(d, u);

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    const pz = z1 + (z2 - z1) * t;
    const r = r1 + (r2 - r1) * t;

    for (let j = 0; j < radialSteps; j++) {
      const angle = (j / radialSteps) * Math.PI * 2 + i * 0.3;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const nx = u.x * cosA + v.x * sinA;
      const ny = u.y * cosA + v.y * sinA;
      const nz = u.z * cosA + v.z * sinA;

      points.push({
        x: px + nx * r,
        y: py + ny * r,
        z: pz + nz * r,
        nx, ny, nz,
        color,
      });
    }
  }
}

// Flor con pétalos en capas + centro, orientada hacia (dirX, dirY, dirZ)
export function addFlower(points, cx, cy, cz, dirX, dirY, dirZ, radius, petalColor, centerColor, type = 'rose') {
  const dir = normalize({ x: dirX, y: dirY, z: dirZ });
  const up = Math.abs(dir.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
  const right = normalize(cross(up, dir));
  const forward = cross(dir, right);

  if (type === 'tulip') {
    // Base redondeada de la copa del tulipán
    addEllipsoid(
      points,
      cx + dir.x * radius * 0.1,
      cy + dir.y * radius * 0.1,
      cz + dir.z * radius * 0.1,
      radius * 0.52, radius * 0.52, radius * 0.52,
      petalColor, 1.35
    );
    // 6 pétalos cerrados formando la copa característica del tulipán
    const tulipPetals = 6;
    for (let p = 0; p < tulipPetals; p++) {
      const angle = (p / tulipPetals) * Math.PI * 2 + (p % 2) * 0.18;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const spread = radius * 0.44;
      const heightOffset = radius * 0.55;

      const px = cx + (right.x * cosA + forward.x * sinA) * spread + dir.x * heightOffset;
      const py = cy + (right.y * cosA + forward.y * sinA) * spread + dir.y * heightOffset;
      const pz = cz + (right.z * cosA + forward.z * sinA) * spread + dir.z * heightOffset;

      addEllipsoid(points, px, py, pz, radius * 0.34, radius * 0.58, radius * 0.34, petalColor, 1.25);
    }
    // Pistilo interior sutil
    addEllipsoid(
      points,
      cx + dir.x * radius * 0.45,
      cy + dir.y * radius * 0.45,
      cz + dir.z * radius * 0.45,
      radius * 0.2, radius * 0.25, radius * 0.2,
      centerColor, 1.2
    );
    return;
  }


  // Centro
  addEllipsoid(
    points,
    cx + dir.x * radius * 0.15,
    cy + dir.y * radius * 0.15,
    cz + dir.z * radius * 0.15,
    radius * 0.32, radius * 0.32, radius * 0.32,
    centerColor, 1.3
  );

  // Pétalos
  const numPetals = type === 'sunflower' ? 14 : 9;
  const layers = type === 'rose' ? 2 : 1;

  for (let l = 0; l < layers; l++) {
    const layerRadius = radius * (l === 0 ? 0.68 : 0.45);
    const tilt = l === 0 ? 0.25 : 0.55;
    const count = l === 0 ? numPetals : Math.floor(numPetals * 0.7);

    for (let p = 0; p < count; p++) {
      const angle = (p / count) * Math.PI * 2 + l * 0.4;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const petalX = cx + (right.x * cosA + forward.x * sinA) * layerRadius + dir.x * radius * tilt * 0.4;
      const petalY = cy + (right.y * cosA + forward.y * sinA) * layerRadius + dir.y * radius * tilt * 0.4;
      const petalZ = cz + (right.z * cosA + forward.z * sinA) * layerRadius + dir.z * radius * tilt * 0.4;

      addEllipsoid(points, petalX, petalY, petalZ, radius * 0.36, radius * 0.22, radius * 0.36, petalColor, 0.95);
    }
  }
}

// Hoja verde orgánica
export function addLeaf(points, cx, cy, cz, dirX, dirY, dirZ, length) {
  const dir = normalize({ x: dirX, y: dirY, z: dirZ });
  const col = COLORS.LEAVES[Math.floor(Math.random() * COLORS.LEAVES.length)];
  addEllipsoid(
    points,
    cx + dir.x * length * 0.5,
    cy + dir.y * length * 0.5,
    cz + dir.z * length * 0.5,
    length * 0.55, length * 0.14, length * 0.32,
    col, 0.9
  );
}
