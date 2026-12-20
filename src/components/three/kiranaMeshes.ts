import * as THREE from 'three';

/**
 * Loads the user-uploaded Colgate Super Rakshak photo and crops out the white
 * studio background so it wraps cleanly onto the 3D oval tin canister.
 */
export function loadCroppedHeroTinTexture(
  imageUrl = '/images/colgate-super-rakshak.jpg'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  if (ctx) {
    // Fallback Colgate red + white until image finishes loading
    ctx.fillStyle = '#d9141c';
    ctx.fillRect(0, 0, 512, 200);
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 200, 512, 312);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Crop the central tin body from the 4:3 product photo (removes white margins & top cap)
      const sx = img.width * 0.27;
      const sy = img.height * 0.22;
      const sw = img.width * 0.46;
      const sh = img.height * 0.68;
      ctx.clearRect(0, 0, 512, 512);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 512, 512);
      tex.needsUpdate = true;
    };
    img.src = imageUrl;
  }

  return tex;
}

export function loadPhotoTexture(url: string): THREE.Texture {
  const loader = new THREE.TextureLoader();
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a sculpted 3D pillow-pouch bag (pinched top/bottom crimp, puffed center)
 * for Indian kirana chips & namkeen packets using a real photo texture.
 */
export function create3DChipsPacket(
  photoTex: THREE.Texture,
  tintColor = '#ffffff'
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(0.3, 0.42, 0.13, 6, 12, 4);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const normY = Math.abs(y) / 0.21; // 0 at middle, 1 at top/bottom edge
    // Puff out middle, pinch top and bottom seams flat
    const puff = normY > 0.84 ? 0.15 : 0.45 + 0.85 * Math.cos(normY * Math.PI * 0.5);
    pos.setZ(i, z * puff);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    map: photoTex,
    color: tintColor,
    roughness: 0.34,
    metalness: 0.18,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds a 3D rectangular biscuit pack with real photo wrapper.
 */
export function create3DBiscuitPack(photoTex: THREE.Texture): THREE.Mesh {
  const geo = new THREE.BoxGeometry(0.42, 0.22, 0.18);
  const mat = new THREE.MeshStandardMaterial({
    map: photoTex,
    roughness: 0.45,
    metalness: 0.04,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds a transparent 3D glass toffee jar filled with colorful 3D candies
 * and wrapped with a real toffee/candy photo band.
 */
export function create3DToffeeJar(toffeeTex: THREE.Texture): THREE.Group {
  const jarGroup = new THREE.Group();

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#eef8ff',
    roughness: 0.12,
    transmission: 0.68,
    transparent: true,
    opacity: 0.88,
    ior: 1.48,
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.38, 22), glassMat);
  body.castShadow = true;
  jarGroup.add(body);

  // Real photo label band around center of jar
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.163, 0.163, 0.16, 22, 1, true, -Math.PI * 0.45, Math.PI * 0.9),
    new THREE.MeshStandardMaterial({ map: toffeeTex, roughness: 0.35 })
  );
  jarGroup.add(label);

  // Screw metal/red lid
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.145, 0.06, 20),
    new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.35, metalness: 0.25 })
  );
  lid.position.y = 0.21;
  jarGroup.add(lid);

  // Colorful 3D toffees visible inside the glass jar
  const candyColors = ['#ef4444', '#f59e0b', '#10b981', '#ec4899', '#3b82f6'];
  for (let i = 0; i < 12; i++) {
    const candy = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      new THREE.MeshStandardMaterial({
        color: candyColors[i % candyColors.length],
        roughness: 0.35,
      })
    );
    const angle = i * 1.3;
    const radius = 0.04 + (i % 3) * 0.032;
    candy.position.set(
      Math.cos(angle) * radius,
      -0.12 + Math.floor(i / 4) * 0.07,
      Math.sin(angle) * radius
    );
    jarGroup.add(candy);
  }

  return jarGroup;
}

/**
 * Builds the 3D oval-cylinder Colgate Super Rakshak Toothpowder tin canister
 * matching the uploaded product photo (red shoulder, red cap, metallic base rim,
 * and front photo wrap).
 */
export function create3DSuperRakshakTin(
  frontWrapTex: THREE.Texture,
  backInfoTex: THREE.Texture
): THREE.Group {
  const tin = new THREE.Group();

  // Main oval-cylinder body
  const bodyGeo = new THREE.CylinderGeometry(0.21, 0.2, 0.44, 36);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#d9141c',
    roughness: 0.28,
    metalness: 0.14,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.scale.set(1, 1, 0.62);
  body.castShadow = true;
  tin.add(body);

  // Front curved photo label from user's uploaded image
  const frontLabelGeo = new THREE.CylinderGeometry(
    0.213,
    0.203,
    0.42,
    32,
    1,
    true,
    -Math.PI * 0.44,
    Math.PI * 0.88
  );
  const frontLabel = new THREE.Mesh(
    frontLabelGeo,
    new THREE.MeshStandardMaterial({
      map: frontWrapTex,
      roughness: 0.26,
      metalness: 0.08,
    })
  );
  frontLabel.scale.set(1, 1, 0.62);
  tin.add(frontLabel);

  // Back information panel
  const backLabelGeo = new THREE.CylinderGeometry(
    0.213,
    0.203,
    0.38,
    24,
    1,
    true,
    Math.PI * 0.62,
    Math.PI * 0.76
  );
  const backLabel = new THREE.Mesh(
    backLabelGeo,
    new THREE.MeshStandardMaterial({
      map: backInfoTex,
      roughness: 0.35,
    })
  );
  backLabel.scale.set(1, 1, 0.62);
  tin.add(backLabel);

  // Contoured red top shoulder
  const shoulder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.21, 0.065, 36),
    new THREE.MeshStandardMaterial({ color: '#d8141c', roughness: 0.22, metalness: 0.1 })
  );
  shoulder.scale.set(1, 1, 0.62);
  shoulder.position.y = 0.252;
  tin.add(shoulder);

  // Red top dispenser cap
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.06, 0.065, 24),
    new THREE.MeshStandardMaterial({ color: '#e11d2e', roughness: 0.2, metalness: 0.08 })
  );
  cap.position.y = 0.31;
  tin.add(cap);

  // Metallic bottom rim
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.204, 0.204, 0.02, 36),
    new THREE.MeshStandardMaterial({ color: '#d4d4d8', roughness: 0.25, metalness: 0.85 })
  );
  rim.scale.set(1, 1, 0.62);
  rim.position.y = -0.225;
  tin.add(rim);

  return tin;
}
