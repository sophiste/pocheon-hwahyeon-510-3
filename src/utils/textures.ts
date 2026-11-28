import * as THREE from 'three';

/**
 * Procedural Tadao Ando fair-faced exposed concrete texture
 * with 1800x900mm formwork panel seams and signature P-cone tie-rod holes.
 */
export function createAndoConcreteTexture(repeatX = 3, repeatY = 1.5): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Base concrete tone
  ctx.fillStyle = '#b9bcc0';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concrete mottling
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 1 + Math.random() * 4;
    const shade = 172 + Math.floor(Math.random() * 26);
    ctx.fillStyle = `rgba(${shade},${shade + 1},${shade + 3},0.16)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Formwork panel grid (2 cols x 4 rows)
  const cols = 2;
  const rows = 4;
  const pw = 512 / cols;
  const ph = 512 / rows;

  ctx.strokeStyle = 'rgba(72, 76, 82, 0.42)';
  ctx.lineWidth = 2;
  for (let c = 0; c <= cols; c++) {
    ctx.beginPath();
    ctx.moveTo(c * pw, 0);
    ctx.lineTo(c * pw, 512);
    ctx.stroke();
  }
  for (let r = 0; r <= rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * ph);
    ctx.lineTo(512, r * ph);
    ctx.stroke();
  }

  // Signature P-cone tie-rod holes (6 per panel: 3 x 2)
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const px = c * pw;
      const py = r * ph;
      const xs = [px + pw * 0.17, px + pw * 0.5, px + pw * 0.83];
      const ys = [py + ph * 0.28, py + ph * 0.72];
      for (const hx of xs) {
        for (const hy of ys) {
          ctx.fillStyle = 'rgba(58, 62, 68, 0.72)';
          ctx.beginPath();
          ctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(225, 228, 232, 0.35)';
          ctx.beginPath();
          ctx.arc(hx - 1, hy - 1, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural board-formed concrete (송판무늬 콘크리트) texture for Option 1 accents.
 */
export function createBoardFormedTexture(repeatX = 3, repeatY = 1.5): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#aca9a2';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 32;
  for (let y = 0; y < 512; y += plankH) {
    const shade = 160 + Math.floor(Math.random() * 18);
    ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade - 6})`;
    ctx.fillRect(0, y, 512, plankH - 1);

    // Subtle wood grain streaks
    for (let s = 0; s < 14; s++) {
      ctx.fillStyle = `rgba(90, 86, 78, ${0.06 + Math.random() * 0.08})`;
      ctx.fillRect(0, y + Math.random() * plankH, 512, 1.5);
    }
    ctx.fillStyle = 'rgba(65, 62, 58, 0.4)';
    ctx.fillRect(0, y + plankH - 1, 512, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Warm architectural timber / oak texture for Option 1 wood cladding & Option 2 interiors.
 */
export function createTimberTexture(
  baseHex = '#b8946e',
  repeatX = 4,
  repeatY = 2
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const stripW = 32;
  for (let x = 0; x < 512; x += stripW) {
    const delta = Math.floor(Math.random() * 18) - 9;
    ctx.fillStyle = `rgba(${delta > 0 ? 255 : 40}, ${delta > 0 ? 240 : 25}, ${delta > 0 ? 210 : 10}, ${Math.abs(delta) * 0.012})`;
    ctx.fillRect(x, 0, stripW - 1, 512);
    ctx.fillStyle = 'rgba(60, 38, 18, 0.25)';
    ctx.fillRect(x + stripW - 1, 0, 1.5, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Crushed gravel texture for the entry road & courtyard.
 */
export function createGravelTexture(repeatX = 6, repeatY = 3): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#c8c3b8';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 0.8 + Math.random() * 2.2;
    const v = 130 + Math.floor(Math.random() * 90);
    ctx.fillStyle = `rgb(${v},${v - 3},${v - 8})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Vertical standing-seam matte grey zinc siding texture (matches the completed 10-pyeong Nongmak!).
 */
export function createZincTexture(repeatX = 5, repeatY = 1.5): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#aeb5bd';
  ctx.fillRect(0, 0, 512, 512);

  const ribW = 24;
  for (let x = 0; x < 512; x += ribW) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(x, 0, 4, 512);
    ctx.fillStyle = 'rgba(40, 46, 54, 0.34)';
    ctx.fillRect(x + ribW - 3, 0, 3, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Architectural warm terracotta / grey-brown brick texture (for Yoo Hyunjoon & Local Apt styles).
 */
export function createBrickTexture(
  baseHex = '#9c6652',
  repeatX = 5,
  repeatY = 2
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#d6d2ca'; // mortar
  ctx.fillRect(0, 0, 512, 512);

  const rows = 16;
  const cols = 6;
  const rh = 512 / rows;
  const cw = 512 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw / 2);
    for (let c = -1; c <= cols; c++) {
      ctx.fillStyle = baseHex;
      ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
      const v = Math.floor(Math.random() * 24) - 12;
      ctx.fillStyle = v > 0 ? `rgba(255,245,235,${v * 0.008})` : `rgba(30,20,15,${-v * 0.01})`;
      ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
