import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

/**
 * Creates procedural high-detail normal and roughness maps for plush micro-fur waffle fabric.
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

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const heights = new Float32Array(size * size);
  const cellCount = 18;
  const cellSize = size / cellCount;

  for (let y = 0; y < size; y++) {
    const cy = (y % cellSize) / cellSize;
    const distY = Math.sin(cy * Math.PI);

    for (let x = 0; x < size; x++) {
      const cx = (x % cellSize) / cellSize;
      const distX = Math.sin(cx * Math.PI);

      // Pillow block profile
      const blockPuff = Math.pow(distX * distY, 0.6);

      // Dense micro-fur fiber noise
      const f1 = (Math.sin(x * 1.4 + y * 0.8) + Math.cos(x * 0.9 - y * 1.5)) * 0.06;
      const f2 = (Math.sin(x * 3.1) * Math.cos(y * 3.1)) * 0.03;

      heights[y * size + x] = Math.max(0, Math.min(1, blockPuff * 0.75 + f1 + f2 + 0.15));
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

  const normalStrength = 4.2;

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
      const roughness = Math.floor((0.78 + (1 - hVal) * 0.18) * 255);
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
  normalTexture.repeat.set(18, 24);

  const roughnessTexture = new THREE.CanvasTexture(roughCanvas);
  roughnessTexture.wrapS = THREE.RepeatWrapping;
  roughnessTexture.wrapT = THREE.RepeatWrapping;
  roughnessTexture.repeat.set(18, 24);

  return { normalMap: normalTexture, roughnessMap: roughnessTexture };
}

/**
 * Creates 3D organic plush blanket geometry with real 3D vertex pillow-block displacement and natural chair drape.
 */
function createBlanketGeometry(): THREE.BufferGeometry {
  const width = 2.85;
  const gridX = 140;
  const gridY = 180;
  const numVertsPerFace = (gridX + 1) * (gridY + 1);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const getPos = (u: number, v: number, isBack = false): [number, number, number] => {
    const x0 = (u - 0.5) * width;
    let y = 0;
    let z = 0;

    // Organic armchair drape curve (backrest -> seat -> front drape)
    if (v > 0.68) {
      const t = (v - 0.68) / 0.32;
      y = 0.52 + t * 0.75 - Math.sin(t * Math.PI) * 0.06;
      z = -0.28 - t * 0.14 - Math.sin(t * Math.PI) * 0.2;
    } else if (v > 0.3) {
      const t = (v - 0.3) / 0.38;
      y = -0.65 + t * 1.17;
      z = Math.sin(t * Math.PI) * 0.22 - 0.06;
    } else {
      const t = (0.3 - v) / 0.3;
      y = -0.65 - t * 0.65 + Math.sin(t * Math.PI) * 0.04;
      z = 0.16 + t * 0.55;
    }

    // Heavy fabric vertical drape channels & ripple folds
    const fold1 = Math.sin(u * Math.PI * 3.0 + v * 0.8) * 0.16;
    const fold2 = Math.sin(u * Math.PI * 7.0 + v * 1.5) * 0.05;
    const fold3 = Math.cos(u * Math.PI * 4.0 - v * 2.0) * 0.04;
    const xShift = Math.sin(u * Math.PI * 2.5 + v * 1.8) * 0.035;

    const x = x0 + xShift;
    z += fold1 + fold2 + fold3;

    // 3D Puffy Pillow/Waffle Grid Displacement (directly matching ref-1.png)
    const numPuffsX = 18;
    const numPuffsY = 24;

    const cellU = (u * numPuffsX) % 1;
    const cellV = (v * numPuffsY) % 1;
    const pX = Math.sin(cellU * Math.PI);
    const pY = Math.sin(cellV * Math.PI);
    const puffProfile = Math.pow(pX * pY, 0.65);
    const puffHeight = 0.055;
    const puffDisp = puffProfile * puffHeight;

    // Soft plush rolled hem border
    const edgeDistX = Math.min(u, 1 - u);
    const edgeDistY = Math.min(v, 1 - v);
    const edgeDist = Math.min(edgeDistX, edgeDistY);

    let borderEffect = 1;
    let hemDisp = 0;
    if (edgeDist < 0.045) {
      const t = edgeDist / 0.045;
      borderEffect = Math.sin(t * Math.PI * 0.5);
      hemDisp = Math.sin(t * Math.PI) * 0.035;
    }

    const netPuff = puffDisp * borderEffect + hemDisp;

    const thickness = 0.045;
    const normalZ = isBack ? -1 : 1;
    const totalZ = z + netPuff * normalZ + (isBack ? -thickness : thickness * 0.5);

    return [x, y, totalZ];
  };

  // 1. Front face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const pos = getPos(u, v, false);
      positions.push(pos[0], pos[1], pos[2]);
      uvs.push(u, v);
    }
  }

  // 2. Back face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const pos = getPos(u, v, true);
      positions.push(pos[0], pos[1], pos[2]);
      uvs.push(u, v);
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
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export default function ArtisanalBlanket({ color = "#dccaad" }: ArtisanalBlanketProps) {
  const textures = useMemo(() => createFabricTextures(), []);
  const blanketGeometry = useMemo(() => createBlanketGeometry(), []);

  const parts = useParts(
    () => {
      const material = new THREE.MeshStandardMaterial({
        name: "Soft performance microfiber material",
        color: color,
        roughness: 0.82,
        metalness: 0.02,
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(0.6, 0.6),
        roughnessMap: textures.roughnessMap,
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
      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
      </group>
    </group>
  );
}
