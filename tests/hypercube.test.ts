import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  advanceAngles,
  buildCoreScene,
  POSTER_ANGLES,
  projectVec4,
  rotate4D,
  TESSERACT,
} from "@/lib/core/hypercube";

describe("4D tesseract geometry & projection math", () => {
  it("has exact 4-cube combinatorics: 16 vertices, 32 unique edges, 24 square faces", () => {
    assert.equal(TESSERACT.vertices.length, 16);
    assert.equal(TESSERACT.edges.length, 32);
    assert.equal(TESSERACT.faces.length, 24);

    const edgeKeys = new Set(TESSERACT.edges.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`));
    assert.equal(edgeKeys.size, 32);

    for (const [a, b] of TESSERACT.edges) {
      assert.ok(a >= 0 && a < 16 && b >= 0 && b < 16 && a !== b);
      const va = TESSERACT.vertices[a];
      const vb = TESSERACT.vertices[b];
      const diffs = va.filter((v, i) => v !== vb[i]).length;
      assert.equal(diffs, 1, "tesseract edges connect Hamming-distance-1 vertices");
    }

    for (const f of TESSERACT.faces) {
      assert.equal(f.length, 4);
      assert.equal(new Set(f).size, 4);
      for (const idx of f) assert.ok(idx >= 0 && idx < 16);
    }
  });

  it("preserves Euclidean L2 norm under arbitrary SO(4) rotations", () => {
    const samples: [number, number, number, number][] = [
      [1, -1, 1, -1],
      [0.3, -0.7, 2.1, 1.4],
      [-3.2, 0, 0.5, -1.9],
    ];
    for (const v of samples) {
      for (let step = 0; step < 12; step++) {
        const r = rotate4D(v, {
          xw: step * 0.31,
          yw: step * 0.17 - 0.4,
          zw: step * 0.09,
          xy: step * 0.21,
          yz: -step * 0.12,
          xz: step * 0.05,
        });
        const n0 = Math.hypot(v[0], v[1], v[2], v[3]);
        const n1 = Math.hypot(r[0], r[1], r[2], r[3]);
        assert.ok(Math.abs(n0 - n1) < 1e-9, `norm drift: ${n0} vs ${n1}`);
      }
    }
  });

  it("projects every vertex to finite screen coordinates within poster bounds", () => {
    const scene = buildCoreScene(POSTER_ANGLES, 560, 560);
    assert.equal(scene.outerPoints.length, 16);
    assert.equal(scene.innerPoints.length, 16);
    assert.equal(scene.orbitPoints.length, 9);
    assert.equal(scene.facesSorted.length, 48);
    assert.equal(scene.connectorPairs.length, 16);

    for (const p of [...scene.outerPoints, ...scene.innerPoints, ...scene.orbitPoints]) {
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z));
      assert.ok(p.x > 0 && p.x < 560 && p.y > 0 && p.y < 560, `off-canvas point: ${p.x},${p.y}`);
    }

    for (let i = 1; i < scene.facesSorted.length; i++) {
      assert.ok(
        scene.facesSorted[i - 1].z >= scene.facesSorted[i].z - 1e-12,
        "faces must be sorted back-to-front (descending z)"
      );
    }
  });

  it("produces finite projections even for extreme coordinates", () => {
    const p = projectVec4([1e4, -1e4, 3.39, 50], 560, 560);
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y));
  });

  it("clamps frame delta time to prevent huge jumps after tab backgrounding", () => {
    assert.deepEqual(advanceAngles(POSTER_ANGLES, 10), advanceAngles(POSTER_ANGLES, 0.05));
    assert.deepEqual(advanceAngles(POSTER_ANGLES, -5), POSTER_ANGLES);
  });
});
