import { THAI_DIGIT_MAP, THAI_POSITION_MAP } from './constants.js'

function parseChunk(text: string): number {
  let result = 0
  let currentDigit = 0
  let i = 0

  while (i < text.length) {
    let matched = false

    for (const [posWord, posValue] of Object.entries(THAI_POSITION_MAP) as [string, number][]) {
      if (text.startsWith(posWord, i)) {
        if (currentDigit === 0) currentDigit = 1
        result += currentDigit * posValue
        currentDigit = 0
        i += posWord.length
        matched = true
        break
      }
    }

    if (!matched) {
      for (const [digitWord, digitValue] of Object.entries(THAI_DIGIT_MAP) as [string, number][]) {
        if (text.startsWith(digitWord, i)) {
          currentDigit = digitValue
          i += digitWord.length
          matched = true
          break
        }
      }
    }
    if (!matched) return Number.NaN
  }

  result += currentDigit
  return result
}

function parseThaiDigits(text: string): number {
  const millionParts = text.split('ล้าน')
  let total = 0

  for (let mi = 0; mi < millionParts.length; mi++) {
    const chunk = millionParts[mi] ?? ''
    const isLast = mi === millionParts.length - 1

    let partValue: number
    if (chunk === '') {
      partValue = isLast ? 0 : 1
    } else {
      partValue = parseChunk(chunk)
    }

    if (isLast) {
      total += partValue
    } else {
      total = (total + partValue) * 1_000_000
    }
  }

  return total
}

export function parseBahtText(text: string): number | null {
  text = text.trim()
  if (!text) return null

  const isNegative = text.startsWith('ลบ')
  if (isNegative) text = text.slice('ลบ'.length)

  if (/^ศูนย์บาทถ้วน$/.test(text)) return 0

  let bahtPart = ''
  let satangPart = ''

  const satangIdx = text.indexOf('สตางค์')

  if (satangIdx !== -1) {
    const bahtIdx = text.indexOf('บาท')
    if (bahtIdx !== -1) {
      bahtPart = text.slice(0, bahtIdx)
      satangPart = text.slice(bahtIdx + 'บาท'.length, satangIdx)
    } else {
      satangPart = text.slice(0, satangIdx)
    }
  } else {
    if (!text.endsWith('บาทถ้วน')) return null
    bahtPart = text.slice(0, -'บาทถ้วน'.length)
  }

  const baht = bahtPart ? parseThaiDigits(bahtPart) : 0
  const satang = satangPart ? parseThaiDigits(satangPart) : 0

  if (Number.isNaN(baht) || Number.isNaN(satang)) return null

  const value = baht + satang / 100
  return isNegative ? -value : value
}

export function isValidBahtText(text: string): boolean {
  return parseBahtText(text) !== null
}
