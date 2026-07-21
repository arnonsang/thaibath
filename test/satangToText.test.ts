import { describe, expect, it } from 'vitest'
import { satangToText } from '../src/satangToText'

describe('satangToText', () => {
  it('returns ศูนย์สตางค์ for 0', () => {
    expect(satangToText(0)).toBe('ศูนย์สตางค์')
  })

  it('handles single digits', () => {
    expect(satangToText(1)).toBe('หนึ่งสตางค์')
    expect(satangToText(9)).toBe('เก้าสตางค์')
  })

  it('handles tens', () => {
    expect(satangToText(10)).toBe('สิบสตางค์')
    expect(satangToText(11)).toBe('สิบเอ็ดสตางค์')
    expect(satangToText(20)).toBe('ยี่สิบสตางค์')
    expect(satangToText(21)).toBe('ยี่สิบเอ็ดสตางค์')
  })

  it('handles 50', () => {
    expect(satangToText(50)).toBe('ห้าสิบสตางค์')
  })

  it('handles 99', () => {
    expect(satangToText(99)).toBe('เก้าสิบเก้าสตางค์')
  })

  it('handles string input', () => {
    expect(satangToText('50')).toBe('ห้าสิบสตางค์')
  })

  describe('errors', () => {
    it('throws RangeError on negative', () => {
      expect(() => satangToText(-1)).toThrow(RangeError)
    })
    it('throws RangeError on >= 100', () => {
      expect(() => satangToText(100)).toThrow(RangeError)
    })
    it('throws RangeError on non-integer', () => {
      expect(() => satangToText(1.5)).toThrow(RangeError)
    })
    it('throws TypeError on NaN', () => {
      expect(() => satangToText(Number.NaN)).toThrow(TypeError)
    })
    it('throws TypeError on Infinity', () => {
      expect(() => satangToText(Number.POSITIVE_INFINITY)).toThrow(TypeError)
    })
  })
})
