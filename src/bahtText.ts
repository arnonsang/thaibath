import { toThaiDigits } from './core.js'
import type { BahtTextOptions } from './types.js'

export function bahtText(num: number | string, options?: BahtTextOptions): string {
  const unit = options?.unit ?? 'บาท'
  const suffix = options?.suffix ?? 'ถ้วน'
  const subUnit = options?.subUnit ?? 'สตางค์'

  const raw = String(num).replace(/[, ]/g, '')
  const isNegative = raw.startsWith('-')
  const str = isNegative ? raw.slice(1) : raw
  const parsed = Number(str)

  if (!Number.isFinite(parsed)) {
    throw new TypeError(`bahtText: expected a finite number, got ${num}`)
  }

  if (Math.round(parsed * 100) === 0) {
    return `ศูนย์${unit}${suffix}`
  }

  const dotIdx = str.indexOf('.')
  if (dotIdx === -1) {
    const result = `${toThaiDigits(str)}${unit}${suffix}`
    return isNegative ? `ลบ${result}` : result
  }

  const integerPart = str.slice(0, dotIdx)
  const decimalRaw = `0.${str.slice(dotIdx + 1)}`
  const decimalNum = Math.round(Number.parseFloat(decimalRaw) * 100)

  const bahtInt = Number.parseInt(integerPart || '0', 10) + Math.floor(decimalNum / 100)
  const satang = decimalNum % 100

  let bahtPart = ''
  if (bahtInt > 0) {
    bahtPart = `${toThaiDigits(String(bahtInt))}${unit}`
  }

  let result: string
  if (satang > 0) {
    const satangText = toThaiDigits(String(satang))
    result = `${bahtPart}${satangText}${subUnit}`
  } else {
    result = `${bahtPart}${suffix}`
  }

  return isNegative ? `ลบ${result}` : result
}
