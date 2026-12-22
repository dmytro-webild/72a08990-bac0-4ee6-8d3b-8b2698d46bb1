import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

const BLANKET_IMAGE_URL =
  "https://storage.googleapis.com/webild/users/user_3Nc9AdklgyigIK3bd5o8H7RCAU9/uploaded-1797574271864-7xybbu86.png";

function useBlanketImageTexture(url: string): THREE.Texture | null {
  const texture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const loader = new THREE.TextureLoader();
    const tex = loader.load(url, (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.wrapS = THREE.ClampToEdgeWrapping;
      loaded.wrapT = THREE.ClampToEdgeWrapping;
      loaded.needsUpdate = true;
    });
    return tex;
  }, [url]);

  return texture;
}

/**
 * Creates 100x high-definition procedural normal and roughness maps for luxury performance microfiber waffle fabric.
 */
function createFabricTextures(): {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  if (typeof window === "undefined") {
    const emptyCanvas = document.createElement("canvas");
    const dummy = new THREE.CanvasTexture(emptyCanvas);
    return { normalMap: dummy, roughnessMap: dummy };
  }

  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const heights = new Float32Array(size * size);
  const numPuffsX = 20;
  const numPuffsY = 26;
  const cellW = size / numPuffsX;
  const cellH = size / numPuffsY;

  for (let y = 0; y < size; y++) {
    const cy = (y % cellH) / cellH;
    const sinY = Math.sin(cy * Math.PI);

    for (let x = 0; x < size; x++) {
      const cx = (x % cellW) / cellW;
      const sinX = Math.sin(cx * Math.PI);

      // Pillow block puff cushion profile
      const puff = Math.pow(sinX * sinY, 0.55);

      // Waffle grid inner frame ridge
      const rimX = Math.sin(Math.min(cx, 1 - cx) * Math.PI * 4.0);
      const rimY = Math.sin(Math.min(cy, 1 - cy) * Math.PI * 4.0);
      const rim = Math.max(0, rimX * rimY) * 0.18;

      // Microfiber thread weave & cross-stitch fiber noise
      const weave1 = Math.sin((x + y) * 0.45) * 0.04;
      const weave2 = Math.cos((x - y) * 0.45) * 0.04;
      const fiberFuzz = (Math.sin(x * 1.8 + y * 1.2) + Math.cos(x * 1.2 - y * 1.8)) * 0.025;

      const totalH = Math.max(0, Math.min(1, puff * 0.7 + rim + weave1 + weave2 + fiberFuzz + 0.12));
      heights[y * size + x] = totalH;
    }
  }

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = size;
  normalCanvas.height = size;
  const normalCtx = normalCanvas.getContext("2d")!;
  const normalImg = normalCtx.createImageData(size, size);
  const nData = normalImg.data;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d")!;
  const roughImg = roughCtx.createImageData(size, size);
  const rData = roughImg.data;

  const normalStrength = 5.2;

  for (let y = 0; y < size; y++) {
    const yPrev = (y - 1 + size) % size;
    const yNext = (y + 1) % size;

    for (let x = 0; x < size; x++) {
      const xPrev = (x - 1 + size) % size;
      const xNext = (x + 1) % size;

      const idx = (y * size + x) * 4;

      const hL = heights[y * size + xPrev];
      const hR = heights[y * size + xNext];
      const hU = heights[yPrev * size + x];
      const hD = heights[yNext * size + x];

      const dx = (hL - hR) * normalStrength;
      const dy = (hU - hD) * normalStrength;
      const dz = 1.0;

      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const nx = (dx / len) * 0.5 + 0.5;
      const ny = (dy / len) * 0.5 + 0.5;
      const nz = (dz / len) * 0.5 + 0.5;

      nData[idx] = Math.floor(nx * 255);
      nData[idx + 1] = Math.floor(ny * 255);
      nData[idx + 2] = Math.floor(nz * 255);
      nData[idx + 3] = 255;

      const hVal = heights[y * size + x];
      // Microfiber fuzz roughness variation
      const roughness = Math.floor((0.76 + (1 - hVal) * 0.2) * 255);
      rData[idx] = roughness;
      rData[idx + 1] = roughness;
      rData[idx + 2] = roughness;
      rData[idx + 3] = 255;
    }
  }

  normalCtx.putImageData(normalImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const normalTexture = new THREE.CanvasTexture(normalCanvas);
  normalTexture.wrapS = THREE.RepeatWrapping;
  normalTexture.wrapT = THREE.RepeatWrapping;
  normalTexture.repeat.set(20, 26);
  normalTexture.anisotropy = 16;

  const roughnessTexture = new THREE.CanvasTexture(roughCanvas);
  roughnessTexture.wrapS = THREE.RepeatWrapping;
  roughnessTexture.wrapT = THREE.RepeatWrapping;
  roughnessTexture.repeat.set(20, 26);
  roughnessTexture.anisotropy = 16;

  return { normalMap: normalTexture, roughnessMap: roughnessTexture };
}

/**
 * Creates 3D organic plush blanket geometry with vertex pillow displacement, organic armchair drape,
 * rolled hem borders, vertex ambient occlusion, and front/back faces.
 */
function createBlanketGeometry(baseColorHex: string): THREE.BufferGeometry {
  const width = 2.95;
  const gridX = 160;
  const gridY = 200;
  const numVertsPerFace = (gridX + 1) * (gridY + 1);

  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const baseCol = new THREE.Color(baseColorHex);

  const getPos = (u: number, v: number, isBack = false): { pos: [number, number, number]; ao: number } => {
    const x0 = (u - 0.5) * width;
    let y = 0;
    let z = 0;

    // Organic lounge chair drape curve (Backrest -> Seat -> Hanging Front Drape)
    if (v > 0.65) {
      const t = (v - 0.65) / 0.35;
      y = 0.5 + t * 0.82 - Math.sin(t * Math.PI) * 0.07;
      z = -0.28 - t * 0.16 - Math.sin(t * Math.PI) * 0.22;
    } else if (v > 0.32) {
      const t = (v - 0.32) / 0.33;
      y = -0.68 + t * 1.18;
      z = Math.sin(t * Math.PI) * 0.24 - 0.04;
    } else {
      const t = (0.32 - v) / 0.32;
      y = -0.68 - t * 0.68 + Math.sin(t * Math.PI) * 0.05;
      z = 0.2 + t * 0.52;
    }

    // Heavy fabric main folds and natural gravity sags
    const fold1 = Math.sin(u * Math.PI * 3.2 + v * 0.85) * 0.17;
    const fold2 = Math.sin(u * Math.PI * 7.2 - v * 1.4) * 0.055;
    const fold3 = Math.cos(u * Math.PI * 4.5 + v * 2.1) * 0.045;
    const xShift = Math.sin(u * Math.PI * 2.8 + v * 1.6) * 0.04;

    const x = x0 + xShift;
    z += fold1 + fold2 + fold3;

    // 3D Puffy Pillow / Waffle Grid Displacement
    const numPuffsX = 20;
    const numPuffsY = 26;

    const cellU = (u * numPuffsX) % 1;
    const cellV = (v * numPuffsY) % 1;
    const pX = Math.sin(cellU * Math.PI);
    const pY = Math.sin(cellV * Math.PI);
    const puffProfile = Math.pow(pX * pY, 0.6);

    const rimX = Math.sin(Math.min(cellU, 1 - cellU) * Math.PI * 4.0);
    const rimY = Math.sin(Math.min(cellV, 1 - cellV) * Math.PI * 4.0);
    const rimPuff = Math.max(0, rimX * rimY) * 0.012;

    const puffHeight = 0.058;
    const puffDisp = puffProfile * puffHeight + rimPuff;

    // Soft plush rolled hem border
    const edgeDistX = Math.min(u, 1 - u);
    const edgeDistY = Math.min(v, 1 - v);
    const edgeDist = Math.min(edgeDistX, edgeDistY);

    let borderEffect = 1;
    let hemDisp = 0;
    if (edgeDist < 0.042) {
      const t = edgeDist / 0.042;
      borderEffect = Math.sin(t * Math.PI * 0.5);
      hemDisp = Math.sin(t * Math.PI) * 0.038;
    }

    const netPuff = puffDisp * borderEffect + hemDisp;
    const thickness = 0.048;
    const normalZ = isBack ? -1 : 1;
    const totalZ = z + netPuff * normalZ + (isBack ? -thickness : thickness * 0.5);

    // Vertex Ambient Occlusion calculation based on fold depth and waffle grooves
    const foldCurvature = Math.abs(fold1 * 1.8) + Math.abs(fold2 * 1.2);
    const waffleGroove = 1 - puffProfile * 0.25;
    const aoFactor = Math.max(0.68, Math.min(1.0, (1.0 - foldCurvature * 0.35) * waffleGroove));

    return { pos: [x, y, totalZ], ao: aoFactor };
  };

  // 1. Front face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const { pos, ao } = getPos(u, v, false);
      positions.push(pos[0], pos[1], pos[2]);
      uvs.push(u, v);
      colors.push(baseCol.r * ao, baseCol.g * ao, baseCol.b * ao);
    }
  }

  // 2. Back face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const { pos, ao } = getPos(u, v, true);
      positions.push(pos[0], pos[1], pos[2]);
      uvs.push(u, v);
      const backAo = ao * 0.88;
      colors.push(baseCol.r * backAo, baseCol.g * backAo, baseCol.b * backAo);
    }
  }

  // Front face indices
  for (let j = 0; j < gridY; j++) {
    for (let i = 0; i < gridX; i++) {
      const a = j * (gridX + 1) + i;
      const b = a + 1;
      const c = a + (gridX + 1);
      const d = c + 1;
      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  // Back face indices
  const offset = numVertsPerFace;
  for (let j = 0; j < gridY; j++) {
    for (let i = 0; i < gridX; i++) {
      const a = offset + j * (gridX + 1) + i;
      const b = a + 1;
      const c = a + (gridX + 1);
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  // Connecting side rims
  // Bottom rim (j = 0)
  for (let i = 0; i < gridX; i++) {
    const fA = i;
    const fB = i + 1;
    const bA = offset + i;
    const bB = offset + i + 1;
    indices.push(fA, bA, fB);
    indices.push(fB, bA, bB);
  }
  // Top rim (j = gridY)
  const topFrontStart = gridY * (gridX + 1);
  const topBackStart = offset + gridY * (gridX + 1);
  for (let i = 0; i < gridX; i++) {
    const fA = topFrontStart + i;
    const fB = topFrontStart + i + 1;
    const bA = topBackStart + i;
    const bB = topBackStart + i + 1;
    indices.push(fA, fB, bA);
    indices.push(fB, bB, bA);
  }
  // Left rim (i = 0)
  for (let j = 0; j < gridY; j++) {
    const fA = j * (gridX + 1);
    const fB = (j + 1) * (gridX + 1);
    const bA = offset + j * (gridX + 1);
    const bB = offset + (j + 1) * (gridX + 1);
    indices.push(fA, fB, bA);
    indices.push(fB, bA, bB);
  }
  // Right rim (i = gridX)
  for (let j = 0; j < gridY; j++) {
    const fA = j * (gridX + 1) + gridX;
    const fB = (j + 1) * (gridX + 1) + gridX;
    const bA = offset + j * (gridX + 1) + gridX;
    const bB = offset + (j + 1) * (gridX + 1) + gridX;
    indices.push(fA, bA, fB);
    indices.push(fB, bA, bB);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

/**
 * Creates 3D braided fringe tassels along the bottom hem of the blanket.
 */
function createTasselsGeometry(baseColorHex: string): THREE.BufferGeometry {
  const tasselCount = 32;
  const width = 2.95;

  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const baseCol = new THREE.Color(baseColorHex);

  let vertexIndex = 0;

  for (let t = 0; t < tasselCount; t++) {
    const u = (t + 0.5) / tasselCount;
    const x0 = (u - 0.5) * width;
    const v = 0; // Bottom hem

    const y0 = -1.36 - Math.sin(Math.PI * (0.32 - v)) * 0.05;
    const z0 = 0.72 + Math.sin(u * Math.PI * 3.2) * 0.17;

    const tasselLength = 0.26;
    const strandSegments = 8;

    // Create 3 braided yarn strands per tassel
    for (let s = 0; s < 3; s++) {
      const strandAngle = (s / 3) * Math.PI * 2;
      const strandOffset = 0.015;

      const startIndex = vertexIndex;

      for (let seg = 0; seg <= strandSegments; seg++) {
        const segT = seg / strandSegments;
        const len = segT * tasselLength;

        // Twist and dangle sway curve
        const twist = Math.sin(segT * Math.PI * 3.0 + strandAngle) * 0.018;
        const swayX = Math.sin(u * 12 + segT * 4) * 0.012;

        const px = x0 + Math.cos(strandAngle) * strandOffset + swayX;
        const py = y0 - len;
        const pz = z0 + Math.sin(strandAngle) * strandOffset + twist;

        const strandRadius = 0.007 * (1 - segT * 0.4);

        // Cylinder cross section (4 points)
        for (let c = 0; c < 4; c++) {
          const cAngle = (c / 4) * Math.PI * 2;
          const cx = px + Math.cos(cAngle) * strandRadius;
          const cy = py;
          const cz = pz + Math.sin(cAngle) * strandRadius;

          positions.push(cx, cy, cz);
          uvs.push(c / 4, segT);

          const ao = (0.75 + segT * 0.25) * (0.85 + Math.sin(strandAngle) * 0.15);
          colors.push(baseCol.r * ao, baseCol.g * ao, baseCol.b * ao);
          vertexIndex++;
        }

        if (seg < strandSegments) {
          const curr = startIndex + seg * 4;
          const next = startIndex + (seg + 1) * 4;
          for (let c = 0; c < 4; c++) {
            const cNext = (c + 1) % 4;
            indices.push(curr + c, next + c, curr + cNext);
            indices.push(curr + cNext, next + c, next + cNext);
          }
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export default function ArtisanalBlanket({ color = "#dccaad" }: ArtisanalBlanketProps) {
  const imageTexture = useBlanketImageTexture(BLANKET_IMAGE_URL);
  const textures = useMemo(() => createFabricTextures(), []);
  const blanketGeometry = useMemo(() => createBlanketGeometry(color), [color]);
  const tasselsGeometry = useMemo(() => createTasselsGeometry(color), [color]);

  const parts = useParts(
    () => {
      const material = new THREE.MeshPhysicalMaterial({
        name: "Soft performance microfiber material",
        color: imageTexture ? new THREE.Color("#ffffff") : new THREE.Color(color),
        map: imageTexture || undefined,
        roughness: 0.82,
        metalness: 0.0,
        sheen: 0.85,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color("#fff7ec"),
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(0.4, 0.4),
        roughnessMap: textures.roughnessMap,
        vertexColors: true,
        side: THREE.FrontSide,
      });

      const tasselMaterial = new THREE.MeshPhysicalMaterial({
        name: "Tassel fringe material",
        color: new THREE.Color("#cbb191"),
        roughness: 0.88,
        metalness: 0.0,
        sheen: 0.8,
        sheenRoughness: 0.4,
        sheenColor: new THREE.Color("#fff7ec"),
        vertexColors: true,
        side: THREE.DoubleSide,
      });

      return {
        blanket: blanketGeometry,
        tassels: tasselsGeometry,
        material,
        tasselMaterial,
      };
    },
    [color, textures, blanketGeometry, tasselsGeometry, imageTexture],
  );

  return (
    <group name="artisanal-blanket">
      {/* Dedicated studio lights for physical fabric sheen and depth shadows */}
      <directionalLight position={[6, 8, 7]} intensity={1.4} color="#fff9ef" />
      <directionalLight position={[-6, -3, -4]} intensity={0.65} color="#dce8ff" />
      <directionalLight position={[0, 4, -6]} intensity={0.45} color="#fff1e0" />
      <ambientLight intensity={0.55} />

      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
        <mesh name="blanket-tassels" geometry={parts.tassels} material={parts.tasselMaterial} />
      </group>
    </group>
  );
}
