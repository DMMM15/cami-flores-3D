// Ramo de flores detallado: tulipanes, rosas, girasoles y margaritas bien espaciados.

import { addEllipsoid, addCylinder, addFlower, addLeaf } from './geometry.js';
import { COLORS } from './config.js';

function getFlowers(bx) {
  return [
    // Tulipanes protagonistas (copa alta y definida)
    { fx: bx + 1.2, fy: -13.8, fz: 2.3, r: 2.35, petal: { r: 255, g: 85, b: 165 }, center: { r: 255, g: 235, b: 120 }, type: 'tulip' },
    { fx: bx + 4.6, fy: -12.8, fz: -1.8, r: 2.35, petal: { r: 255, g: 45, b: 120 }, center: { r: 255, g: 225, b: 100 }, type: 'tulip' },
    { fx: bx - 1.8, fy: -11.4, fz: 1.9, r: 2.25, petal: { r: 255, g: 135, b: 50 }, center: { r: 255, g: 240, b: 130 }, type: 'tulip' },
    { fx: bx + 6.8, fy: -8.8, fz: 0.9, r: 2.2, petal: { r: 225, g: 75, b: 215 }, center: { r: 255, g: 230, b: 110 }, type: 'tulip' },
    { fx: bx + 0.4, fy: -12.0, fz: -2.8, r: 2.25, petal: { r: 255, g: 110, b: 155 }, center: { r: 255, g: 240, b: 140 }, type: 'tulip' },

    // Rosas rojas
    { fx: bx + 5.2, fy: -10.0, fz: 3.4, r: 2.15, petal: { r: 255, g: 38, b: 75 }, center: { r: 160, g: 10, b: 35 }, type: 'rose' },
    { fx: bx + 3.4, fy: -10.6, fz: -3.6, r: 2.15, petal: { r: 245, g: 45, b: 85 }, center: { r: 150, g: 15, b: 40 }, type: 'rose' },

    // Girasoles
    { fx: bx + 3.0, fy: -13.0, fz: 0.1, r: 2.55, petal: { r: 255, g: 215, b: 25 }, center: { r: 110, g: 60, b: 20 }, type: 'sunflower' },
    { fx: bx - 1.6, fy: -9.0, fz: 4.3, r: 2.25, petal: { r: 255, g: 200, b: 15 }, center: { r: 100, g: 55, b: 15 }, type: 'sunflower' },
    { fx: bx + 6.0, fy: -8.6, fz: -3.9, r: 2.25, petal: { r: 255, g: 225, b: 40 }, center: { r: 115, g: 65, b: 20 }, type: 'sunflower' },

    // Margaritas azules y moradas
    { fx: bx - 1.3, fy: -9.6, fz: -3.4, r: 2.05, petal: { r: 115, g: 165, b: 255 }, center: { r: 255, g: 235, b: 120 }, type: 'daisy' },
    { fx: bx + 2.3, fy: -7.8, fz: 4.9, r: 2.0, petal: { r: 185, g: 115, b: 255 }, center: { r: 255, g: 225, b: 100 }, type: 'daisy' },
    { fx: bx + 5.0, fy: -6.8, fz: 4.4, r: 1.95, petal: { r: 95, g: 200, b: 255 }, center: { r: 255, g: 240, b: 150 }, type: 'daisy' },
    { fx: bx - 0.5, fy: -7.4, fz: -4.7, r: 1.95, petal: { r: 210, g: 125, b: 255 }, center: { r: 255, g: 235, b: 130 }, type: 'daisy' },
  ];
}

export function buildBouquet(points, bx = 2.7) {
  const by = -0.8; // punto de agarre
  const bz = 0.4;
  const { RIBBON, WRAP, STEM } = COLORS;

  // Lazo rojo y moño
  addCylinder(points, bx - 0.3, by - 0.6, bz, bx - 0.1, by + 0.8, bz, 1.9, 2.0, RIBBON, 1.8);
  addEllipsoid(points, bx - 0.2, by + 0.1, bz + 2.2, 0.9, 1.2, 0.7, RIBBON, 1.6);
  addEllipsoid(points, bx - 0.2, by + 0.1, bz - 2.2, 0.9, 1.2, 0.7, RIBBON, 1.6);

  // Papel de envoltura
  addCylinder(points, bx - 0.8, by + 5.5, bz, bx + 1.8, by - 6.5, bz, 1.4, 6.8, WRAP, 0.55);

  getFlowers(bx).forEach((f, idx) => {
    const baseSpreadX = bx - 1.2 + ((idx % 3) - 1) * 0.45;
    const baseSpreadZ = bz + (Math.floor(idx / 3) - 1.5) * 0.45;

    // Tallo inferior (bajo las manos) y superior (hacia la flor)
    addCylinder(points, baseSpreadX, by + 6.2, baseSpreadZ, bx, by, bz, 0.25, 0.25, STEM, 1.3);
    addCylinder(points, bx, by, bz, f.fx, f.fy, f.fz, 0.28, 0.24, STEM, 1.3);

    const dirX = f.fx - bx;
    const dirY = f.fy - (by + 2.0);
    const dirZ = f.fz - bz;

    addFlower(points, f.fx, f.fy, f.fz, dirX, dirY, dirZ, f.r, f.petal, f.center, f.type);

    // Hoja a mitad del tallo
    const midX = (bx + f.fx) * 0.52;
    const midY = (by + f.fy) * 0.52;
    const midZ = (bz + f.fz) * 0.52;
    addLeaf(points, midX, midY, midZ, dirX + 1.5, -0.3, dirZ + 1.2, 2.2);
  });
}
