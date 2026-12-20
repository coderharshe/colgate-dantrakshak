import * as THREE from 'three';

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable');
  }
  return [canvas, ctx];
}

export function createWoodTexture(baseHex = '#5c3a21', grainHex = '#3d2412'): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle plank seams
  for (let y = 0; y < 512; y += 128) {
    ctx.fillStyle = grainHex;
    ctx.fillRect(0, y, 512, 4);
  }

  // Wood grain streaks
  ctx.strokeStyle = grainHex;
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 140; i++) {
    const y = (i * 3.7) % 512;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(i) * 6, 340, y - Math.cos(i) * 6, 512, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWallTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#d9b98b');
  grad.addColorStop(0.65, '#c7a06b');
  grad.addColorStop(1, '#8c6943');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Aged plaster speckles
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(60,40,20,0.08)' : 'rgba(255,245,225,0.08)';
    ctx.fillRect(x, y, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKiranaSignTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 320);

  // Vintage cream painted board with weathered border
  ctx.fillStyle = '#f5e6c8';
  ctx.fillRect(0, 0, 1024, 320);

  ctx.strokeStyle = '#9b2226';
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 996, 292);

  ctx.strokeStyle = '#1b4332';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 968, 264);

  // Hindi shop name
  ctx.fillStyle = '#9b2226';
  ctx.font = 'bold 74px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('शर्मा किराना एवं जनरल स्टोर', 512, 128);

  // English sub-name
  ctx.fillStyle = '#1f2937';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('SHARMA KIRANA & GENERAL STORE', 512, 200);

  // Est. badge
  ctx.fillStyle = '#1b4332';
  ctx.font = '600 26px sans-serif';
  ctx.fillText('ESTD. 1978  •  DAILY ESSENTIALS  •  ORAL CARE', 512, 255);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export type ColgateVariant =
  | 'power-dant-raksh'
  | 'strong-teeth'
  | 'maxfresh'
  | 'vedshakti'
  | 'active-salt';

export function createColgatePackTexture(
  variant: ColgateVariant,
  face: 'front' | 'side' | 'back' = 'front'
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);

  const palette: Record<ColgateVariant, { bg: string; accent: string; title: string; sub: string }> = {
    'power-dant-raksh': {
      bg: '#E11D2E',
      accent: '#FACC15',
      title: 'POWER DANT RAKSH',
      sub: 'Traditional Strength • Everyday Confidence',
    },
    'strong-teeth': {
      bg: '#D91E2A',
      accent: '#FFFFFF',
      title: 'STRONG TEETH',
      sub: 'Cavity Protection',
    },
    maxfresh: {
      bg: '#0284C7',
      accent: '#E0F2FE',
      title: 'MAXFRESH',
      sub: 'Cooling Crystals',
    },
    vedshakti: {
      bg: '#15803D',
      accent: '#FEF08A',
      title: 'VEDSHAKTI',
      sub: 'Ayurvedic Care',
    },
    'active-salt': {
      bg: '#BE123C',
      accent: '#FDE68A',
      title: 'ACTIVE SALT',
      sub: 'Healthy Gums',
    },
  };

  const cfg = palette[variant];

  if (face === 'front') {
    // Authentic Colgate Red / variant base
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, 512, 256);

    // Crisp white wave band on right
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(310, 0);
    ctx.quadraticCurveTo(355, 128, 300, 256);
    ctx.lineTo(512, 256);
    ctx.lineTo(512, 0);
    ctx.closePath();
    ctx.fill();

    // Signature Colgate wordmark (clean, undistorted white on red)
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold italic 68px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Colgate', 28, 86);

    // Variant title
    ctx.fillStyle = cfg.accent;
    ctx.font = 'bold 25px sans-serif';
    ctx.fillText(cfg.title, 30, 140);

    // Subtitle
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 15px sans-serif';
    ctx.fillText(cfg.sub, 30, 174);

    // Shield / protection emblem on white panel
    ctx.fillStyle = cfg.bg;
    ctx.beginPath();
    ctx.arc(415, 118, 46, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('100g', 415, 124);

    // Bottom bar
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(0, 218, 512, 38);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 14px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('DAILY ORAL CARE • TRUSTED PROTECTION', 28, 242);
  } else if (face === 'side') {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold italic 44px Georgia, serif';
    ctx.fillText('Colgate', 24, 72);
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(cfg.title, 24, 120);
    ctx.font = '500 16px sans-serif';
    ctx.fillText('Directions: Brush twice daily for 2 minutes.', 24, 170);
    ctx.fillText('Net Weight: Refer to physical pack.', 24, 202);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, 512, 46);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('COLGATE POWER DANT RAKSH — PACK INFO', 24, 30);

    ctx.fillStyle = '#1f2937';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('PACKAGING & VERIFIED INFORMATION', 24, 84);
    ctx.font = '14px sans-serif';
    ctx.fillText('• Always verify MRP, batch number, and full', 24, 118);
    ctx.fillText('  ingredient list printed on the physical carton.', 24, 140);
    ctx.fillText('• Store in a cool, dry place away from heat.', 24, 170);
    ctx.fillText('• Children under 6: use pea-sized amount', 24, 200);
    ctx.fillText('  under adult supervision.', 24, 222);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSnackPackTexture(
  label: string,
  bgHex: string,
  accentHex: string
): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = accentHex;
  ctx.fillRect(16, 16, 224, 224);

  ctx.fillStyle = bgHex;
  ctx.beginPath();
  ctx.arc(128, 128, 72, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 128, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
