import { describe, expect, it } from 'vitest'
import { numberToThaiText } from '../src/numberToThaiText'

describe('numberToThaiText', () => {
  it('returns ศูนย์ for 0', () => {
    expect(numberToThaiText(0)).toBe('ศูนย์')
  })

  it('handles single digits', () => {
    expect(numberToThaiText(1)).toBe('หนึ่ง')
    expect(numberToThaiText(5)).toBe('ห้า')
    expect(numberToThaiText(9)).toBe('เก้า')
  })

  it('handles tens', () => {
    expect(numberToThaiText(10)).toBe('สิบ')
    expect(numberToThaiText(11)).toBe('สิบเอ็ด')
    expect(numberToThaiText(20)).toBe('ยี่สิบ')
    expect(numberToThaiText(21)).toBe('ยี่สิบเอ็ด')
  })

  it('handles hundreds', () => {
    expect(numberToThaiText(100)).toBe('หนึ่งร้อย')
    expect(numberToThaiText(101)).toBe('หนึ่งร้อยหนึ่ง')
    expect(numberToThaiText(111)).toBe('หนึ่งร้อยสิบเอ็ด')
    expect(numberToThaiText(201)).toBe('สองร้อยหนึ่ง')
  })

  it('handles thousands', () => {
    expect(numberToThaiText(1_000)).toBe('หนึ่งพัน')
    expect(numberToThaiText(1_001)).toBe('หนึ่งพันหนึ่ง')
  })

  it('handles millions', () => {
    expect(numberToThaiText(1_000_000)).toBe('หนึ่งล้าน')
    expect(numberToThaiText(1_234_567)).toBe('หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ด')
  })

  it('handles large numbers', () => {
    expect(numberToThaiText(10_000_000)).toBe('สิบล้าน')
    expect(numberToThaiText(100_000_000)).toBe('หนึ่งร้อยล้าน')
  })

  it('handles string input', () => {
    expect(numberToThaiText('21')).toBe('ยี่สิบเอ็ด')
  })

  it('handles string with commas', () => {
    expect(numberToThaiText('1,000')).toBe('หนึ่งพัน')
  })

  it('ignores decimal part', () => {
    expect(numberToThaiText(100.5)).toBe('หนึ่งร้อย')
  })

  describe('errors', () => {
    it('throws TypeError on NaN', () => {
      expect(() => numberToThaiText(Number.NaN)).toThrow(TypeError)
    })
    it('throws TypeError on Infinity', () => {
      expect(() => numberToThaiText(Number.POSITIVE_INFINITY)).toThrow(TypeError)
    })
  })

  describe('negative numbers', () => {
    it('-1 → ลบหนึ่ง', () => expect(numberToThaiText(-1)).toBe('ลบหนึ่ง'))
    it('-10 → ลบสิบ', () => expect(numberToThaiText(-10)).toBe('ลบสิบ'))
    it('-21 → ลบยี่สิบเอ็ด', () => expect(numberToThaiText(-21)).toBe('ลบยี่สิบเอ็ด'))
    it('-100 → ลบหนึ่งร้อย', () => expect(numberToThaiText(-100)).toBe('ลบหนึ่งร้อย'))
  })
})
