import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

/**
 * Creates high-definition procedural normal and roughness maps for soft faux-fur plush throw
 * covered in small, evenly spaced, puffy rounded bubbles (bubble/cloud jacquard texture).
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

  // Small, evenly spaced, puffy rounded bubble grid
  const numPuffsX = 32;
  const numPuffsY = 42;
  const cellW = size / numPuffsX;
  const cellH = size / numPuffsY;

  for (let y = 0; y < size; y++) {
    const cy = (y % cellH) / cellH;
    const dy = (cy - 0.5) * 2;

    for (let x = 0; x < size; x++) {
      const cx = (x % cellW) / cellW;
      const dx = (cx - 0.5) * 2;

      const distSq = dx * dx + dy * dy;
      let puff = 0;
      if (distSq < 1.0) {
        const r = Math.sqrt(distSq);
        // Smooth rounded dome profile
        puff = Math.pow(Math.cos(r * Math.PI * 0.5), 1.25);
      }

      // Microfiber plush fuzzy micro-texture
      const fuzz = (Math.sin(x * 1.5 + y * 0.8) + Math.cos(x * 0.8 - y * 1.5)) * 0.015;

      const totalH = Math.max(0, Math.min(1, puff * 0.85 + fuzz + 0.08));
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

  const normalStrength = 4.8;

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
      // Soft matte plush roughness: tops slightly smoother, valleys slightly rougher
      const roughness = Math.floor((0.84 + (1 - hVal) * 0.12) * 255);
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
 * Creates 3D organic plush blanket geometry draped over an armchair:
 * large soft folds, 3D vertex bubble displacement, plain soft rolled hem edges, and true volume.
 */
function createBlanketGeometry(baseColorHex: string): THREE.BufferGeometry {
  const width = 3.0;
  const gridX = 180;
  const gridY = 240;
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

    // Organic armchair drape curve (Chair Backrest -> Seat Bend -> Hanging Front Drape)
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

    // Large, smooth, luxury armchair drapes & soft organic vertical folds
    const fold1 = Math.sin(u * Math.PI * 3.6 + v * 0.7) * 0.21;
    const fold2 = Math.sin(u * Math.PI * 7.5 - v * 1.3) * 0.065;
    const fold3 = Math.cos(u * Math.PI * 4.8 + v * 2.2) * 0.045;
    const xShift = Math.sin(u * Math.PI * 2.4 + v * 1.4) * 0.05;

    const x = x0 + xShift;
    z += fold1 + fold2 + fold3;

    // 3D Puffy Rounded Bubble Grid Displacement (matching 32x42 bubble grid)
    const numPuffsX = 32;
    const numPuffsY = 42;

    const cellU = (u * numPuffsX) % 1;
    const cellV = (v * numPuffsY) % 1;
    const dU = (cellU - 0.5) * 2;
    const dV = (cellV - 0.5) * 2;
    const distSq = dU * dU + dV * dV;

    let puffProfile = 0;
    if (distSq < 1.0) {
      const r = Math.sqrt(distSq);
      puffProfile = Math.pow(Math.cos(r * Math.PI * 0.5), 1.2);
    }

    const puffHeight = 0.038;
    const puffDisp = puffProfile * puffHeight;

    // Soft rolled hem border around all 4 edges (plain soft rolled edges, NO fringe/tassels)
    const edgeDistX = Math.min(u, 1 - u);
    const edgeDistY = Math.min(v, 1 - v);
    const edgeDist = Math.min(edgeDistX, edgeDistY);

    let borderEffect = 1;
    let hemDisp = 0;
    if (edgeDist < 0.04) {
      const t = edgeDist / 0.04;
      borderEffect = Math.sin(t * Math.PI * 0.5);
      hemDisp = Math.sin(t * Math.PI) * 0.032;
    }

    const netPuff = puffDisp * borderEffect + hemDisp;
    const thickness = 0.045;
    const normalZ = isBack ? -1 : 1;
    const totalZ = z + netPuff * normalZ + (isBack ? -thickness : thickness * 0.5);

    // Vertex Ambient Occlusion calculation based on fold depth and bubble grooves
    const foldCurvature = Math.abs(fold1 * 1.6) + Math.abs(fold2 * 1.1);
    const bubbleGroove = 1 - puffProfile * 0.2;
    const aoFactor = Math.max(0.72, Math.min(1.0, (1.0 - foldCurvature * 0.3) * bubbleGroove));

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

export default function ArtisanalBlanket({ color = "#CDB59A" }: ArtisanalBlanketProps) {
  const textures = useMemo(() => createFabricTextures(), []);
  const blanketGeometry = useMemo(() => createBlanketGeometry(color), [color]);

  const parts = useParts(
    () => {
      const material = new THREE.MeshPhysicalMaterial({
        name: "Soft performance microfiber material",
        color: new THREE.Color(color),
        roughness: 0.86,
        metalness: 0.0,
        sheen: 0.88,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color("#fff7ec"),
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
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
      {/* Studio lighting for soft plush fabric sheen and deep fold shadows */}
      <directionalLight position={[6, 8, 7]} intensity={1.4} color="#fff9ef" />
      <directionalLight position={[-6, -3, -4]} intensity={0.65} color="#dce8ff" />
      <directionalLight position={[0, 4, -6]} intensity={0.45} color="#fff1e0" />
      <ambientLight intensity={0.55} />

      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
      </group>
    </group>
  );
}
