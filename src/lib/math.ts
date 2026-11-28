export const C = 3e8
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
export const log10 = (x: number) => Math.log(x) / Math.LN10
export const dB10 = (ratio: number) => 10 * log10(ratio)
export const dB20 = (ratio: number) => 20 * log10(ratio)
export const fromDB10 = (db: number) => Math.pow(10, db / 10)
export const mWtodBm = (mw: number) => 10 * log10(mw)
export const dBmtomW = (dbm: number) => Math.pow(10, dbm / 10)
export const lambdaFromFMHz = (fMHz: number) => 300 / fMHz // metres
export const fMHzFromLambda = (m: number) => 300 / m

export function fmt(n: number, d = 2): string {
  if (!isFinite(n)) return '∞'
  const a = Math.abs(n)
  if (a !== 0 && (a >= 1e6 || a < 1e-3)) return n.toExponential(2)
  return Number(n.toFixed(d)).toString()
}
export function fmtFreq(hz: number): string {
  const a = Math.abs(hz)
  if (a >= 1e12) return fmt(hz / 1e12) + ' THz'
  if (a >= 1e9) return fmt(hz / 1e9) + ' GHz'
  if (a >= 1e6) return fmt(hz / 1e6) + ' MHz'
  if (a >= 1e3) return fmt(hz / 1e3) + ' kHz'
  return fmt(hz) + ' Hz'
}
export function fmtLen(m: number): string {
  const a = Math.abs(m)
  if (a >= 1000) return fmt(m / 1000) + ' km'
  if (a >= 1) return fmt(m) + ' m'
  if (a >= 0.01) return fmt(m * 100) + ' cm'
  if (a >= 0.001) return fmt(m * 1000) + ' mm'
  return fmt(m * 1e6) + ' µm'
}
export const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
/** Box–Muller gaussian from a uniform rng */
export const gauss = (rng: () => number) => Math.sqrt(-2 * Math.log(rng() || 1e-9)) * Math.cos(2 * Math.PI * rng())
