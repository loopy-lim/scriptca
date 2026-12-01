/** A multi-peak signal with an analytic integral for verifying both backends. */
function signal(x: number): number {
  const v = x * 19.9 - 7;
  const w = x * 70.2 - 21;
  return 1 / (1 + v * v) + 0.5 / (1 + w * w) + x * x * x / 3;
}

function integrateInterval(
  a: number, b: number, leftSample: number, midSample: number, rightSample: number,
  estimate: number, tolerance: number, depth: number,
): number {
  const mid = (a + b) * 0.5;
  const delta = (b - a) / 12;
  const leftMid = signal((a + mid) * 0.5);
  const rightMid = signal((mid + b) * 0.5);
  const left = (leftSample + 4 * leftMid + midSample) * delta;
  const right = (midSample + 4 * rightMid + rightSample) * delta;
  const correction = left + right - estimate;
  if (depth <= 0 || Math.abs(correction) <= tolerance * 15) return left + right + correction / 15;
  return integrateInterval(a, mid, leftSample, leftMid, midSample, left, tolerance * 0.5, depth - 1)
    + integrateInterval(mid, b, midSample, rightMid, rightSample, right, tolerance * 0.5, depth - 1);
}

/** Adaptive Simpson integration: subdivide only where the error exceeds tolerance. */
export function integrateSignal(a: number, b: number, tolerance: number): number {
  const left = signal(a);
  const mid = signal((a + b) * 0.5);
  const right = signal(b);
  const estimate = (b - a) / 6 * (left + 4 * mid + right);
  return integrateInterval(a, b, left, mid, right, estimate, tolerance, 24);
}
