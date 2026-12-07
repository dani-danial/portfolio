export interface Point2D {
  x: number;
  y: number;
}

/**
 * Solves an 8x8 linear system Ax = b via Gaussian elimination with partial pivoting.
 */
function solveLinear8(A: number[][], b: number[]): number[] | null {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const val = Math.abs(M[r][col]);
      if (val > maxAbs) {
        maxAbs = val;
        pivotRow = r;
      }
    }
    if (maxAbs < 1e-12) return null;

    if (pivotRow !== col) {
      const tmp = M[col];
      M[col] = M[pivotRow];
      M[pivotRow] = tmp;
    }

    const pivot = M[col][col];
    for (let j = col; j <= n; j++) {
      M[col][j] /= pivot;
    }

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      if (factor === 0) continue;
      for (let j = col; j <= n; j++) {
        M[r][j] -= factor * M[col][j];
      }
    }
  }

  return M.map((row) => row[n]);
}

/**
 * Computes a CSS `matrix3d(...)` string that maps the local rectangle
 * (0,0), (w,0), (0,h), (w,h) directly onto the 4 target viewport points
 * [topLeft, topRight, bottomLeft, bottomRight] with `transform-origin: 0 0`.
 */
export function computeQuadMatrix3d(
  w: number,
  h: number,
  tl: Point2D,
  tr: Point2D,
  bl: Point2D,
  br: Point2D
): string | null {
  const src: Point2D[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: 0, y: h },
    { x: w, y: h },
  ];
  const dst: Point2D[] = [tl, tr, bl, br];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const u = src[i].x;
    const v = src[i].y;
    const x = dst[i].x;
    const y = dst[i].y;

    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]);
    b.push(x);

    A.push([0, 0, 0, u, v, 1, -u * y, -v * y]);
    b.push(y);
  }

  const sol = solveLinear8(A, b);
  if (!sol) return null;

  const [a, bCoef, c, d, e, f, g, hCoef] = sol;

  const fmt = (n: number) => (Math.abs(n) < 1e-10 ? '0' : n.toFixed(10));

  // Column-major order for CSS matrix3d
  return `matrix3d(${fmt(a)},${fmt(d)},0,${fmt(g)},${fmt(bCoef)},${fmt(e)},0,${fmt(hCoef)},0,0,1,0,${fmt(c)},${fmt(f)},0,1)`;
}
