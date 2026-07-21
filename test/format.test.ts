import { describe, expect, it } from 'vitest'
import { format, formatLong } from '../src/format'

describe('format', () => {
  it('formats zero', () => {
    expect(format(0)).toBe('฿0.00')
  })

  it('formats integer', () => {
    expect(format(1234)).toBe('฿1,234.00')
  })

  it('formats with decimals', () => {
    expect(format(1234.56)).toBe('฿1,234.56')
  })

  it('formats negative', () => {
    expect(format(-1234.56)).toBe('฿-1,234.56')
  })

  it('formats without symbol', () => {
    expect(format(1234.56, { symbol: false })).toBe('1,234.56')
  })

  it('formats with custom decimals', () => {
    expect(format(1234.5, { decimals: 3 })).toBe('฿1,234.500')
  })

  it('formats with zero decimals', () => {
    expect(format(1234.56, { decimals: 0 })).toBe('฿1,235')
  })

  it('throws on NaN', () => {
    expect(() => format(Number.NaN)).toThrow(TypeError)
  })

  it('throws on Infinity', () => {
    expect(() => format(Number.POSITIVE_INFINITY)).toThrow(TypeError)
  })
})

describe('formatLong', () => {
  it('formats whole baht', () => {
    expect(formatLong(1234)).toBe('1,234 บาทถ้วน')
  })

  it('formats with satang', () => {
    expect(formatLong(1234.56)).toBe('1,234 บาท 56 สตางค์')
  })

  it('formats zero', () => {
    expect(formatLong(0)).toBe('0 บาทถ้วน')
  })

  it('formats with custom decimals (shows satang when decimals > 0)', () => {
    expect(formatLong(1234, { decimals: 2 })).toBe('1,234 บาท 00 สตางค์')
  })

  it('formats negative', () => {
    expect(formatLong(-1234.56)).toBe('-1,234 บาท 56 สตางค์')
  })

  it('formats whole baht with default decimals (0)', () => {
    expect(formatLong(1234, { decimals: 0 })).toBe('1,234 บาทถ้วน')
  })

  it('throws on NaN', () => {
    expect(() => formatLong(Number.NaN)).toThrow(TypeError)
  })

  it('throws on Infinity', () => {
    expect(() => formatLong(Number.POSITIVE_INFINITY)).toThrow(TypeError)
  })
})
