import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

/**
 * Creates procedural normal and roughness textures for realistic waffle-knit fabric.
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
  const cellCount = 16;
  const cellSize = size / cellCount;

  for (let y = 0; y < size; y++) {
    const cy = (y % cellSize) / cellSize;
    const distY = Math.min(cy, 1 - cy);

    for (let x = 0; x < size; x++) {
      const cx = (x % cellSize) / cellSize;
      const distX = Math.min(cx, 1 - cx);

      const edgeDist = Math.min(distX, distY);

      let h = 0.5;
      if (edgeDist < 0.22) {
        const t = edgeDist / 0.22;
        h = 0.65 + Math.sin(t * Math.PI * 0.5) * 0.35;
      } else {
        const t = (edgeDist - 0.22) / 0.28;
        h = 0.3 + Math.sin(t * Math.PI) * 0.3;
      }

      // Micro thread weave noise
      const weaveX = Math.sin(x * 0.9) * 0.04;
      const weaveY = Math.cos(y * 0.9) * 0.04;

      heights[y * size + x] = Math.max(0, Math.min(1, h + weaveX + weaveY));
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

  const normalStrength = 3.5;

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
      const roughness = Math.floor((0.82 + (1 - hVal) * 0.15) * 255);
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
  normalTexture.repeat.set(16, 20);

  const roughnessTexture = new THREE.CanvasTexture(roughCanvas);
  roughnessTexture.wrapS = THREE.RepeatWrapping;
  roughnessTexture.wrapT = THREE.RepeatWrapping;
  roughnessTexture.repeat.set(16, 20);

  return { normalMap: normalTexture, roughnessMap: roughnessTexture };
}

type TasselPos = { x: number; y: number; z: number; rotZ: number };

/**
 * Creates high-resolution organic blanket geometry with smooth, natural drapes (less harsh sine waves).
 */
function createBlanketGeometry(): { geometry: THREE.BufferGeometry; tasselPositions: TasselPos[] } {
  const width = 2.8;
  const gridX = 120;
  const gridY = 160;
  const numVertsPerFace = (gridX + 1) * (gridY + 1);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const getPos = (u: number, v: number, isBack = false): { pos: [number, number, number]; zVal: number } => {
    const x0 = (u - 0.5) * width;
    let y = 0;
    let z = 0;

    // Smooth organic S-drape curve from top to bottom
    if (v > 0.65) {
      const t = (v - 0.65) / 0.35;
      y = 0.5 + t * 0.7 - Math.sin(t * Math.PI) * 0.08;
      z = -0.25 - Math.sin(t * Math.PI) * 0.25;
    } else if (v > 0.25) {
      const t = (v - 0.25) / 0.4;
      y = -0.7 + t * 1.2;
      z = Math.sin(t * Math.PI) * 0.2 - 0.05;
    } else {
      const t = (0.25 - v) / 0.25;
      y = -0.7 - t * 0.55 + Math.sin(t * Math.PI) * 0.05;
      z = 0.2 + t * 0.65;
    }

    // Natural broad folds across width (gentle, realistic fabric drape)
    const fold1 = Math.sin(u * Math.PI * 2.5) * 0.2;
    const fold2 = Math.sin(u * Math.PI * 5.0 + v * 1.8) * 0.06;
    const xShift = Math.sin(u * Math.PI * 3 + v * 2) * 0.03;

    const x = x0 + xShift;
    z += fold1 + fold2;

    // Soft rolled hem/border along edges
    const edgeDist = Math.min(u, 1 - u, v, 1 - v);
    let hem = 0;
    if (edgeDist < 0.04) {
      hem = Math.sin((edgeDist / 0.04) * Math.PI) * 0.03;
    }

    const thickness = 0.04;
    const dispZ = hem * (isBack ? -1 : 1) + (isBack ? -thickness : thickness * 0.5);

    return { pos: [x, y, z + dispZ], zVal: z + dispZ };
  };

  const tasselPositions: TasselPos[] = [];

  // 1. Front face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const { pos, zVal } = getPos(u, v, false);
      positions.push(pos[0], pos[1], pos[2]);
      uvs.push(u, v);

      // Collect bottom edge points for tassels
      if (j === 0 && i % 4 === 0) {
        const rotZ = Math.sin(u * Math.PI * 4) * 0.12;
        tasselPositions.push({ x: pos[0], y: pos[1] - 0.04, z: zVal, rotZ });
      }
    }
  }

  // 2. Back face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const { pos } = getPos(u, v, true);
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

  // Connecting rims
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
    indices.push(fB, bB, bA);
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

  return { geometry, tasselPositions };
}

function createTasselGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.014, 0.024, 0.13, 10);
  geo.translate(0, -0.065, 0);
  return geo;
}

export default function ArtisanalBlanket({ color = "#faebe3" }: ArtisanalBlanketProps) {
  const textures = useMemo(() => createFabricTextures(), []);
  const blanketGeometryData = useMemo(() => createBlanketGeometry(), []);

  const parts = useParts(
    () => {
      const material = new THREE.MeshStandardMaterial({
        name: "Soft knit wool material",
        color: color,
        roughness: 0.88,
        metalness: 0.01,
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughnessMap: textures.roughnessMap,
        side: THREE.FrontSide,
      });

      const fringeMaterial = new THREE.MeshStandardMaterial({
        name: "Soft knit wool material fringe",
        color: color,
        roughness: 0.95,
        metalness: 0.01,
      });

      return {
        blanket: blanketGeometryData.geometry,
        tassel: createTasselGeometry(),
        material,
        fringeMaterial,
        normalMap: textures.normalMap,
        roughnessMap: textures.roughnessMap,
      };
    },
    [color, textures, blanketGeometryData],
  );

  return (
    <group name="artisanal-blanket">
      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
        {blanketGeometryData.tasselPositions.map((t: TasselPos, idx: number) => (
          <mesh
            key={idx}
            name={`tassel-${idx}`}
            geometry={parts.tassel}
            material={parts.fringeMaterial}
            position={[t.x, t.y, t.z]}
            rotation-z={t.rotZ}
          />
        ))}
      </group>
    </group>
  );
}
