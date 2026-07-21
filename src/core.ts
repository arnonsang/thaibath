import { DIGITS, POSITIONS } from './constants.js'

function validateInteger(n: number | string, label: string): string {
  const str = String(n).replace(/[, ]/g, '')
  const num = Number(str)
  if (!Number.isFinite(num)) {
    throw new TypeError(`${label}: expected a finite number, got ${n}`)
  }
  if (num > Number.MAX_SAFE_INTEGER) {
    throw new RangeError(`${label}: exceeds safe integer range`)
  }
  const intPart = str.includes('.') ? (str.split('.')[0] ?? str) : str
  return intPart
}

export function toThaiDigits(num: number | string): string {
  let intStr = validateInteger(num, 'toThaiDigits')

  intStr = intStr.replace(/^0+/, '')
  if (!intStr) return 'ศูนย์'

  if (intStr.length > 7) {
    const overflow = intStr.slice(0, intStr.length - 6)
    const remains = intStr.slice(-6)
    const overflowText = toThaiDigits(overflow)
    const remainsText = toThaiDigits(remains)
    const remainsClean = remainsText === 'ศูนย์' ? '' : remainsText
    return `${overflowText}ล้าน${remainsClean}`
  }

  const len = intStr.length
  let text = ''

  for (let i = 0; i < len; i++) {
    const digit = Number(intStr[i])
    if (digit === 0) continue

    if (len > 1 && i === len - 1 && digit === 1) {
      text +=
        intStr[i - 1] !== '0' ? `เอ็ด${POSITIONS[len - 1 - i]}` : `หนึ่ง${POSITIONS[len - 1 - i]}`
    } else {
      text += `${DIGITS[digit]}${POSITIONS[len - 1 - i]}`
    }
  }

  text = text.replace('หนึ่งสิบ', 'สิบ')
  text = text.replace('สองสิบ', 'ยี่สิบ')
  text = text.replace('สิบหนึ่ง', 'สิบเอ็ด')

  return text
}
