import type { RoundingMode } from './types.js'

export function roundToSatang(n: number, mode: RoundingMode = 'round'): number {
  if (!Number.isFinite(n)) {
    throw new TypeError(`roundToSatang: expected a finite number, got ${n}`)
  }

  const scaled = n * 100
  switch (mode) {
    case 'round':
      return Math.round(scaled) / 100
    case 'ceil':
      return Math.ceil(scaled) / 100
    case 'floor':
      return Math.floor(scaled) / 100
    /* v8 ignore next 2 */
    default:
      return 0
  }
}

export function roundToBaht(n: number, mode: RoundingMode = 'round'): number {
  if (!Number.isFinite(n)) {
    throw new TypeError(`roundToBaht: expected a finite number, got ${n}`)
  }

  switch (mode) {
    case 'round':
      return Math.round(n)
    case 'ceil':
      return Math.ceil(n)
    case 'floor':
      return Math.floor(n)
    /* v8 ignore next 2 */
    default:
      return 0
  }
}

export function getBahtSatang(n: number | string): { baht: number; satang: number } {
  const num = typeof n === 'string' ? Number(n) : n

  if (!Number.isFinite(num)) {
    throw new TypeError(`getBahtSatang: expected a finite number, got ${n}`)
  }

  const absNum = Math.abs(num)
  const baht = Math.floor(absNum)
  const satang = Math.round((absNum - baht) * 100)

  const sign = num < 0 ? -1 : 1

  return { baht: baht * sign, satang }
}
