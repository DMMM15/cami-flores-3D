# PARA TI ❤️ — Arte ASCII 3D

Escena 3D interactiva dibujada con caracteres ASCII en un `<canvas>`: un perrito sentado
sosteniendo un ramo de flores, con estrellas y corazones flotando de fondo.

Sin frameworks ni build: HTML + CSS + JavaScript (módulos ES).

## Estructura

```
para-ti-ascii/
├── index.html          # página principal
├── css/
│   └── styles.css      # estilos (título, guía de controles, pantalla completa)
├── js/
│   ├── main.js         # punto de entrada
│   ├── config.js       # ⭐ colores, caracteres ASCII, cámara, luz (personaliza aquí)
│   ├── character.js    # el perrito
│   ├── bouquet.js      # el ramo (edita el arreglo de flores para cambiarlo)
│   ├── scene.js        # junta personaje + ramo
│   ├── geometry.js     # primitivas 3D (elipsoide, cilindro, flor, hoja)
│   ├── renderer.js     # motor ASCII 3D (proyección, Z-buffer, luz)
│   ├── background.js   # estrellas y corazones
│   ├── controls.js     # ratón y táctil (girar + zoom)
│   └── math.js         # utilidades de vectores
├── package.json
└── .gitignore
```

## Correrlo en local

Al usar módulos ES, **no funciona abriendo `index.html` con doble clic** (`file://`); necesita un servidor.

Opción 1 — Live Server (VS Code): instala la extensión *Live Server*, clic derecho en `index.html` → *Open with Live Server*.

Opción 2 — terminal:

```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "Primer commit: PARA TI ASCII 3D"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/para-ti-ascii.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra a https://vercel.com e inicia sesión con GitHub.
2. **Add New → Project** y elige el repo `para-ti-ascii`.
3. Framework Preset: **Other**. Deja *Build Command* y *Output Directory* vacíos.
4. **Deploy**. Te da un link tipo `https://para-ti-ascii.vercel.app` para enviar.

Cada `git push` a `main` redespliega automáticamente.
