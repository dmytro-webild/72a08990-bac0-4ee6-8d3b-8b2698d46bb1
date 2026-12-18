import { useMemo } from "react";
import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

type ArtisanalBlanketProps = {
  color?: string;
};

function createBlanketGeometry(): THREE.BufferGeometry {
  const width = 2.8;
  const gridX = 96;
  const gridY = 120;
  const numVertsPerFace = (gridX + 1) * (gridY + 1);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const getPos = (u: number, v: number, isBack = false): [number, number, number] => {
    const x0 = (u - 0.5) * width;
    let y = 0;
    let z = 0;

    if (v > 0.65) {
      const t = (v - 0.65) / 0.35;
      y = 0.5 + t * 0.7 - Math.sin(t * Math.PI) * 0.12;
      z = -0.3 - Math.sin(t * Math.PI) * 0.4;
    } else if (v > 0.25) {
      const t = (v - 0.25) / 0.4;
      y = -0.7 + t * 1.2;
      z = Math.sin(t * Math.PI) * 0.25 - 0.05;
    } else {
      const t = (0.25 - v) / 0.25;
      y = -0.7 - t * 0.55 + Math.sin(t * Math.PI) * 0.08;
      z = 0.25 + t * 0.8;
    }

    const foldWave1 = Math.sin(u * Math.PI * 7 + Math.cos(v * Math.PI * 2) * 0.5) * 0.2;
    const foldWave2 = Math.sin(u * Math.PI * 13 + v * 4) * 0.06;
    const x = x0 + Math.sin(u * Math.PI * 6 + v * 3) * 0.05;
    z += foldWave1 + foldWave2;

    const gridCols = 22;
    const gridRows = 28;
    const gu = (u * gridCols) % 1;
    const gv = (v * gridRows) % 1;

    const pu = Math.sin(gu * Math.PI);
    const pv = Math.sin(gv * Math.PI);
    let puff = 0;
    if (pu > 0 && pv > 0) {
      puff = Math.pow(pu * pv, 0.75) * 0.065;
    } else {
      puff = -0.01;
    }

    const edgeDist = Math.min(u, 1 - u, v, 1 - v);
    let hem = 0;
    if (edgeDist < 0.04) {
      hem = Math.sin((edgeDist / 0.04) * Math.PI) * 0.035;
    }

    const thickness = 0.035;
    const disp = puff + hem;
    const nz = isBack ? -1 : 1;
    const dispZ = disp * nz + (isBack ? -thickness : thickness * 0.5);

    return [x, y, z + dispZ];
  };

  // 1. Front face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const [x, y, z] = getPos(u, v, false);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  // 2. Back face
  for (let j = 0; j <= gridY; j++) {
    const v = j / gridY;
    for (let i = 0; i <= gridX; i++) {
      const u = i / gridX;
      const [x, y, z] = getPos(u, v, true);
      positions.push(x, y, z);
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

  return geometry;
}

function createTasselGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.015, 0.025, 0.12, 8);
  geo.translate(0, -0.06, 0);
  return geo;
}

export default function ArtisanalBlanket({ color = "#faebe3" }: ArtisanalBlanketProps) {
  const parts = useParts(
    () => ({
      blanket: createBlanketGeometry(),
      tassel: createTasselGeometry(),
      material: new THREE.MeshStandardMaterial({
        name: "Soft knit wool material",
        color: color,
        roughness: 0.92,
        metalness: 0.02,
        side: THREE.DoubleSide,
      }),
      fringeMaterial: new THREE.MeshStandardMaterial({
        name: "Soft knit wool material",
        color: color,
        roughness: 0.95,
        metalness: 0.01,
      }),
    }),
    [color],
  );

  const tassels = useMemo(() => {
    const items: { x: number; y: number; z: number; rotZ: number }[] = [];
    const count = 24;
    for (let i = 0; i <= count; i++) {
      const u = i / count;
      const x0 = (u - 0.5) * 2.8;
      const foldWave1 = Math.sin(u * Math.PI * 7) * 0.2;
      const x = x0 + Math.sin(u * Math.PI * 6) * 0.05;
      const y = -1.25;
      const z = 1.05 + foldWave1;
      const rotZ = Math.sin(u * Math.PI * 5) * 0.15;
      items.push({ x, y, z, rotZ });
    }
    return items;
  }, []);

  return (
    <group name="artisanal-blanket">
      <group name="part-blanket">
        <mesh name="blanket-body" geometry={parts.blanket} material={parts.material} />
        {tassels.map((t, idx) => (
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
