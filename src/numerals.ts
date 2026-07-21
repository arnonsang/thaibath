import { THAI_NUMERALS } from './constants.js'

export function thaiNumerals(n: number | string): string {
  const str = String(n)
  let result = ''

  for (const ch of str) {
    if (ch >= '0' && ch <= '9') {
      result += THAI_NUMERALS[Number(ch)] as string
    } else {
      result += ch
    }
  }

  return result
}

export function parseThaiNumerals(text: string): number | null {
  let arabic = ''

  const numerals: readonly string[] = THAI_NUMERALS

  for (const ch of text) {
    const idx = numerals.indexOf(ch)
    if (idx !== -1) {
      arabic += String(idx)
    } else if ((ch >= '0' && ch <= '9') || ch === '.' || ch === '-' || ch === ',') {
      arabic += ch
    } else if (ch !== ' ') {
      return null
    }
  }

  if (!arabic) return null

  arabic = arabic.replace(/,/g, '')
  const num = Number(arabic)
  if (Number.isNaN(num)) return null
  return num
}
