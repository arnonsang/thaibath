import { toThaiDigits } from './core.js'

export function satangToText(num: number | string): string {
  const parsed = Number(num)

  if (!Number.isFinite(parsed)) {
    throw new TypeError(`satangToText: expected a finite number, got ${num}`)
  }
  if (parsed < 0 || parsed > 99) {
    throw new RangeError(`satangToText: must be between 0 and 99, got ${num}`)
  }
  if (!Number.isInteger(parsed)) {
    throw new RangeError(`satangToText: must be an integer, got ${num}`)
  }

  if (parsed === 0) return 'ศูนย์สตางค์'
  return `${toThaiDigits(String(parsed))}สตางค์`
}
