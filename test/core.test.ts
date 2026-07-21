import { describe, expect, it } from 'vitest'
import { toThaiDigits } from '../src/core'

describe('toThaiDigits', () => {
  it('handles 0', () => expect(toThaiDigits(0)).toBe('ศูนย์'))
  it('handles 1', () => expect(toThaiDigits(1)).toBe('หนึ่ง'))
  it('handles 10', () => expect(toThaiDigits(10)).toBe('สิบ'))
  it('handles 11', () => expect(toThaiDigits(11)).toBe('สิบเอ็ด'))
  it('handles 20', () => expect(toThaiDigits(20)).toBe('ยี่สิบ'))
  it('handles 21', () => expect(toThaiDigits(21)).toBe('ยี่สิบเอ็ด'))
  it('handles 101', () => expect(toThaiDigits(101)).toBe('หนึ่งร้อยหนึ่ง'))
  it('handles 201', () => expect(toThaiDigits(201)).toBe('สองร้อยหนึ่ง'))
  it('handles 1001', () => expect(toThaiDigits(1001)).toBe('หนึ่งพันหนึ่ง'))
  it('handles 1000000', () => expect(toThaiDigits(1_000_000)).toBe('หนึ่งล้าน'))
  it('handles 1234567', () =>
    expect(toThaiDigits(1_234_567)).toBe('หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ด'))
  it('handles 10000000', () => expect(toThaiDigits(10_000_000)).toBe('สิบล้าน'))
  it('handles 123456789', () =>
    expect(toThaiDigits(123_456_789)).toBe('หนึ่งร้อยยี่สิบสามล้านสี่แสนห้าหมื่นหกพันเจ็ดร้อยแปดสิบเก้า'))

  describe('errors', () => {
    it('throws TypeError on NaN', () => {
      expect(() => toThaiDigits(Number.NaN)).toThrow(TypeError)
    })
    it('throws TypeError on Infinity', () => {
      expect(() => toThaiDigits(Number.POSITIVE_INFINITY)).toThrow(TypeError)
    })
    it('throws RangeError on > MAX_SAFE_INTEGER', () => {
      expect(() => toThaiDigits(Number.MAX_SAFE_INTEGER + 1)).toThrow(RangeError)
    })
  })

  it('handles MAX_SAFE_INTEGER boundary', () => {
    expect(() => toThaiDigits(Number.MAX_SAFE_INTEGER)).not.toThrow()
  })

  it('handles string input with commas', () => {
    expect(toThaiDigits('1,000')).toBe('หนึ่งพัน')
  })

  it('handles input with decimal (strips decimal part)', () => {
    expect(toThaiDigits(100.5)).toBe('หนึ่งร้อย')
  })
})
