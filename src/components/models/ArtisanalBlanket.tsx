import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

/**
 * Creates high-definition procedural normal and roughness maps for a fuzzy, soft faux-fur plush throw
 * covered in small, puffy rounded bubbles (12x16 grid) with fine fluffy fur micro-texture.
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

  // Grid of puffy rounded bubbles (12 x 16 across the blanket)
  const numPuffsX = 12;
  const numPuffsY = 16;
  const cellW = size / numPuffsX;
  const cellH = size / numPuffsY;

  for (let y = 0; y < size; y++) {
    const cy = (y % cellH) / cellH;
    const dy = (cy - 0.5) * 2;

    for (let x = 0; x < size; x++) {
      const cx = (x % cellW) / cellW;
      const dx = (cx - 0.5) * 2;

      // Smooth squircle distance metric for rounder, puffier pillow squares
      const dist4 = Math.pow(dx, 4) + Math.pow(dy, 4);
      const r = Math.sqrt(Math.min(1.0, Math.max(0, dist4)));
      const puff = Math.pow(Math.cos(r * Math.PI * 0.5), 1.6);

      // Fine fluffy fur micro-texture for soft fuzzy edges
      const fur1 = Math.sin(x * 2.4 + y * 1.8) * Math.cos(x * 1.5 - y * 2.7) * 0.035;
      const fur2 = Math.sin(x * 5.8 - y * 4.3) * 0.018;
      const fur3 = (Math.random() - 0.5) * 0.015;

      const totalH = Math.max(0, Math.min(1, puff * 0.85 + fur1 + fur2 + fur3 + 0.05));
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

  const normalStrength = 6.2;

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

      // Matte fuzzy plush roughness map: roughness 1.0 throughout for non-glossy finish
      rData[idx] = 255;
      rData[idx + 1] = 255;
      rData[idx + 2] = 255;
      rData[idx + 3] = 255;
    }
  }

  normalCtx.putImageData(normalImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const normalTexture = new THREE.CanvasTexture(normalCanvas);
  normalTexture.wrapS = THREE.RepeatWrapping;
  normalTexture.wrapT = THREE.RepeatWrapping;
  normalTexture.repeat.set(1, 1);
  normalTexture.anisotropy = 16;

  const roughnessTexture = new THREE.CanvasTexture(roughCanvas);
  roughnessTexture.wrapS = THREE.RepeatWrapping;
  roughnessTexture.wrapT = THREE.RepeatWrapping;
  roughnessTexture.repeat.set(1, 1);
  roughnessTexture.anisotropy = 16;

  return { normalMap: normalTexture, roughnessMap: roughnessTexture };
}

/**
 * Creates 3D organic plush blanket geometry draped in 2-3 big soft rounded folds over a chair:
 * 12x16 3D vertex bubble displacement grid with deeper soft valleys and thicker volume.
 */
function createBlanketGeometry(baseColorHex: string): THREE.BufferGeometry {
  const width = 2.85;
  const gridX = 140;
  const gridY = 180;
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

    // Organic armchair drape curve (Backrest -> Seat -> Front Drop)
    if (v > 0.65) {
      const t = (v - 0.65) / 0.35;
      y = 0.45 + t * 0.95 - Math.sin(t * Math.PI) * 0.08;
      z = -0.35 - t * 0.22 - Math.sin(t * Math.PI) * 0.18;
    } else if (v > 0.30) {
      const t = (v - 0.30) / 0.35;
      y = -0.75 + t * 1.20;
      z = Math.sin(t * Math.PI) * 0.26 - 0.09;
    } else {
      const t = (0.30 - v) / 0.30;
      y = -0.75 - t * 0.85 + Math.sin(t * Math.PI) * 0.06;
      z = 0.17 + t * 0.58;
    }

    // 2-3 big soft rounded folds across width and drape (smooth sine curves)
    const fold1 = Math.sin(u * Math.PI * 2.2 + v * 0.4) * 0.28;
    const fold2 = Math.cos(u * Math.PI * 3.6 - v * 0.8) * 0.12;
    const xShift = Math.sin(u * Math.PI * 1.8 + v * 0.8) * 0.03;

    const x = x0 + xShift;
    z += fold1 + fold2;

    // 3D Puffy Rounded Bubble Grid (12 x 16 pillow squares across blanket)
    const numPuffsX = 12;
    const numPuffsY = 16;

    const cellU = (u * numPuffsX) % 1;
    const cellV = (v * numPuffsY) % 1;
    const dU = (cellU - 0.5) * 2;
    const dV = (cellV - 0.5) * 2;
    const dist4 = Math.pow(dU, 4) + Math.pow(dV, 4);
    const r = Math.sqrt(Math.min(1.0, Math.max(0, dist4)));
    const puffProfile = Math.pow(Math.cos(r * Math.PI * 0.5), 1.6);

    const puffHeight = 0.075;
    const puffDisp = puffProfile * puffHeight;

    // Soft rolled edges around all 4 sides (NO tassels, NO fringe)
    const edgeDistX = Math.min(u, 1 - u);
    const edgeDistY = Math.min(v, 1 - v);
    const edgeDist = Math.min(edgeDistX, edgeDistY);

    let borderEffect = 1;
    let hemDisp = 0;
    if (edgeDist < 0.05) {
      const t = edgeDist / 0.05;
      borderEffect = Math.sin(t * Math.PI * 0.5);
      hemDisp = Math.sin(t * Math.PI) * 0.04;
    }

    const netPuff = puffDisp * borderEffect + hemDisp;
    const thickness = 0.075; // Thicker plush blanket feel
    const normalZ = isBack ? -1 : 1;
    const totalZ = z + netPuff * normalZ + (isBack ? -thickness : thickness * 0.5);

    // Soft ambient shading in deep valleys for 3D depth
    const foldCurvature = Math.abs(fold1 * 1.2);
    const bubbleGroove = 0.84 + puffProfile * 0.16;
    const aoFactor = Math.max(0.78, Math.min(1.0, (1.0 - foldCurvature * 0.2) * bubbleGroove));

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
      const backAo = ao * 0.90;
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

  // Connecting side rims for complete 3D volume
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

export default function ArtisanalBlanket({ color = "#CDAE8A" }: ArtisanalBlanketProps) {
  const textures = useMemo(() => createFabricTextures(), []);
  const blanketGeometry = useMemo(() => createBlanketGeometry(color), [color]);

  const parts = useParts(
    () => {
      const material = new THREE.MeshPhysicalMaterial({
        name: "Soft performance microfiber material",
        color: new THREE.Color(color),
        roughness: 1.0,
        metalness: 0.0,
        clearcoat: 0,
        sheen: 0.9,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color("#FAF4EC"),
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: textures.roughnessMap,
        vertexColors: true,
        side: THREE.FrontSide,
      });

      return {
        blanket: blanketGeometry,
        material,
      };
    },
    [color, textures, blanketGeometry],
  );

  return (
    <group name="artisanal-blanket">
      {/* Soft warm key light plus fill so fluffy bubbles read clearly with soft shadows */}
      <directionalLight position={[6, 8, 7]} intensity={1.5} color="#FFF5E6" />
      <directionalLight position={[-6, -2, -4]} intensity={0.7} color="#EAE2D8" />
      <directionalLight position={[0, 5, -5]} intensity={0.5} color="#FFF0E0" />
      <ambientLight intensity={0.7} color="#FFF6EE" />

      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
      </group>
    </group>
  );
}
