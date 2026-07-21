import { toThaiDigits } from './core.js'

export function numberToThaiText(num: number | string): string {
  const raw = String(num).replace(/[, ]/g, '')
  const isNegative = raw.startsWith('-')
  const str = isNegative ? raw.slice(1) : raw
  const parsed = Number(str)

  if (!Number.isFinite(parsed)) {
    throw new TypeError(`numberToThaiText: expected a finite number, got ${num}`)
  }

  if (parsed === 0) return 'ศูนย์'

  const dotIdx = str.indexOf('.')
  const intStr = dotIdx === -1 ? str : str.slice(0, dotIdx)

  const result = toThaiDigits(intStr)
  return isNegative ? `ลบ${result}` : result
}
