/**
 * Original 4D -> 3D -> 2D projection mathematics for the BEYO.ND Dimensional Core.
 * Pure functions, no DOM or WebGL dependencies — shared by the SSR SVG poster,
 * the progressive Canvas 2D renderer and unit tests.
 */

export type Vec4 = [number, number, number, number];
export type Vec3 = [number, number, number];

export type RotationAngles = {
  xw: number;
  yw: number;
  zw: number;
  xy: number;
  yz: number;
  xz: number;
};

export const POSTER_ANGLES: RotationAngles = {
  xw: 0.46,
  yw: 0.32,
  zw: 0.19,
  xy: 0.24,
  yz: 0.16,
  xz: 0.1,
};

export type TesseractGeometry = {
  /** Canonical outer 16 vertices (all sign combinations of +-1). */
  vertices: Vec4[];
  /** 32 edges connecting Hamming-distance-1 vertices. */
  edges: [number, number][];
  /** 24 square faces (indices into vertices). */
  faces: [number, number, number, number][];
};

function buildTesseract(): TesseractGeometry {
  const vertices: Vec4[] = [];
  for (let i = 0; i < 16; i++) {
    vertices.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1,
    ]);
  }
  const edges: [number, number][] = [];
  for (let a = 0; a < 16; a++) {
    for (let b = a + 1; b < 16; b++) {
      // Hamming distance 1: a XOR b is a single power of two
      const x = a ^ b;
      if ((x & (x - 1)) === 0) edges.push([a, b]);
    }
  }
  const faces: [number, number, number, number][] = [];
  const axes = [0, 1, 2, 3];
  for (let p = 0; p < axes.length; p++) {
    for (let q = p + 1; q < axes.length; q++) {
      const ax0 = axes[p];
      const ax1 = axes[q];
      const fixed = axes.filter((a) => a !== ax0 && a !== ax1);
      for (const s0 of [-1, 1]) {
        for (const s1 of [-1, 1]) {
          const find = (u: number, v: number) =>
            vertices.findIndex((vert) => {
              return (
                vert[ax0] === u &&
                vert[ax1] === v &&
                vert[fixed[0]] === s0 &&
                vert[fixed[1]] === s1
              );
            });
          const a = find(-1, -1);
          const b = find(1, -1);
          const c = find(1, 1);
          const d = find(-1, 1);
          faces.push([a, b, c, d]);
        }
      }
    }
  }
  return { vertices, edges, faces };
}

export const TESSERACT = buildTesseract();

function rotatePlane(
  v: Vec4,
  i: number,
  j: number,
  angle: number
): Vec4 {
  const out: Vec4 = [v[0], v[1], v[2], v[3]];
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  out[i] = v[i] * c - v[j] * s;
  out[j] = v[i] * s + v[j] * c;
  return out;
}

/** SO(4) rotation across six 4D rotation planes. */
export function rotate4D(v: Vec4, angles: RotationAngles): Vec4 {
  let out = rotatePlane(v, 0, 3, angles.xw); // XW
  out = rotatePlane(out, 1, 3, angles.yw); // YW
  out = rotatePlane(out, 2, 3, angles.zw); // ZW
  out = rotatePlane(out, 0, 1, angles.xy); // XY
  out = rotatePlane(out, 1, 2, angles.yz); // YZ
  out = rotatePlane(out, 0, 2, angles.xz); // XZ
  return out;
}

export const DISTANCE_4D = 3.4;
export const DISTANCE_3D = 6.2;

/** 4D perspective projection onto 3D hyperplane, then 3D perspective to 2D screen. */
export function projectVec4(
  v: Vec4,
  width: number,
  height: number,
  scaleMultiplier = 1,
  distance4D = DISTANCE_4D,
  distance3D = DISTANCE_3D
): { x: number; y: number; z: number; w: number } {
  const scaledW = v[3] * scaleMultiplier;
  const safeW = Math.min(scaledW, distance4D - 0.85);
  const k4 = distance4D / (distance4D - safeW);
  const x3 = v[0] * scaleMultiplier * k4;
  const y3 = v[1] * scaleMultiplier * k4;
  const z3 = v[2] * scaleMultiplier * k4;
  const denom = Math.max(2.2, distance3D + z3);
  const focal = Math.min(width, height) * 0.86;
  const k3 = focal / denom;
  return {
    x: width / 2 + x3 * k3,
    y: height / 2 - y3 * k3,
    z: z3,
    w: v[3],
  };
}

export type ProjectedScene = {
  outerPoints: { x: number; y: number; z: number; w: number }[];
  innerPoints: { x: number; y: number; z: number; w: number }[];
  orbitPoints: { x: number; y: number; z: number; w: number }[];
  facesSorted: { indices: number[]; z: number; inner: boolean }[];
  connectorPairs: [number, number][];
};

/** Inner tesseract phase offset so the core breathes/inverts in true 4D. */
export function buildCoreScene(
  angles: RotationAngles,
  width = 560,
  height = 560
): ProjectedScene {
  const outerAngles: RotationAngles = angles;
  const innerAngles: RotationAngles = {
    xw: -angles.xw * 0.85,
    yw: -angles.yw * 0.7 + 0.4,
    zw: angles.zw * 0.9,
    xy: angles.xy * 0.6,
    yz: -angles.yz * 0.8,
    xz: angles.xz,
  };

  const outerPoints = TESSERACT.vertices.map((v) =>
    projectVec4(rotate4D(v, outerAngles), width, height, 1.0)
  );
  const innerPoints = TESSERACT.vertices.map((v) =>
    projectVec4(rotate4D(v, innerAngles), width, height, 0.52)
  );

  // 9 capability constellation nodes on an outer 3D ring (representing 9 capability domains)
  const orbitPoints: { x: number; y: number; z: number; w: number }[] = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + angles.xy * 0.9;
    const tilt = Math.sin(i * 1.7) * 0.42 + angles.yz * 0.35;
    const r = 2.35;
    const vx = Math.cos(a) * r;
    const vz = Math.sin(a) * r * Math.cos(tilt);
    const vy = Math.sin(a) * r * Math.sin(tilt);
    const k = DISTANCE_3D / (DISTANCE_3D + vz);
    const focal = Math.min(width, height) * 0.86;
    orbitPoints.push({
      x: width / 2 + vx * k * (focal / DISTANCE_3D),
      y: height / 2 - vy * k * (focal / DISTANCE_3D),
      z: vz,
      w: 0,
    });
  }

  const facesSorted: { indices: number[]; z: number; inner: boolean }[] = [];
  for (const f of TESSERACT.faces) {
    const zOut =
      outerPoints[f[0]].z +
      outerPoints[f[1]].z +
      outerPoints[f[2]].z +
      outerPoints[f[3]].z;
    facesSorted.push({
      indices: f,
      z: zOut / 4,
      inner: false,
    });
    const zIn =
      innerPoints[f[0]].z +
      innerPoints[f[1]].z +
      innerPoints[f[2]].z +
      innerPoints[f[3]].z;
    facesSorted.push({
      indices: f,
      z: zIn / 4,
      inner: true,
    });
  }
  // Sort back-to-front by camera depth (larger z = farther away in our projection where denom = D + z)
  facesSorted.sort((a, b) => b.z - a.z);

  const connectorPairs: [number, number][] = [];
  for (let i = 0; i < 16; i++) connectorPairs.push([i, i]);

  return { outerPoints, innerPoints, orbitPoints, facesSorted, connectorPairs };
}

/** Advances rotation angles by elapsed seconds (time-based, framerate independent). */
export function advanceAngles(
  a: RotationAngles,
  deltaSeconds: number
): RotationAngles {
  const dt = Math.min(0.05, Math.max(0, deltaSeconds));
  return {
    xw: a.xw + dt * 0.23,
    yw: a.yw + dt * 0.11,
    zw: a.zw + dt * 0.17,
    xy: a.xy + dt * 0.07,
    yz: a.yz + dt * 0.05,
    xz: a.xz,
  };
}
