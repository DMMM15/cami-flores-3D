// Punto de entrada: arma la escena, los controles y arranca el render.

import { buildScene } from './scene.js';
import { Background } from './background.js';
import { AsciiRenderer } from './renderer.js';
import { createState, setupControls } from './controls.js';

const canvas = document.getElementById('asciiCanvas');

const state = createState();
const background = new Background();
const scenePoints = buildScene();
const renderer = new AsciiRenderer(canvas, background, scenePoints, state);

setupControls(canvas, state);
window.addEventListener('resize', () => renderer.resize());

renderer.resize();
renderer.start();
