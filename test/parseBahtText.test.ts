import { describe, expect, it } from 'vitest'
import { isValidBahtText, parseBahtText } from '../src/parseBahtText'

describe('parseBahtText', () => {
  describe('whole baht', () => {
    it('ศูนย์บาทถ้วน → 0', () => expect(parseBahtText('ศูนย์บาทถ้วน')).toBe(0))
    it('หนึ่งบาทถ้วน → 1', () => expect(parseBahtText('หนึ่งบาทถ้วน')).toBe(1))
    it('สิบบาทถ้วน → 10', () => expect(parseBahtText('สิบบาทถ้วน')).toBe(10))
    it('สิบเอ็ดบาทถ้วน → 11', () => expect(parseBahtText('สิบเอ็ดบาทถ้วน')).toBe(11))
    it('ยี่สิบบาทถ้วน → 20', () => expect(parseBahtText('ยี่สิบบาทถ้วน')).toBe(20))
    it('ยี่สิบเอ็ดบาทถ้วน → 21', () => expect(parseBahtText('ยี่สิบเอ็ดบาทถ้วน')).toBe(21))
    it('หนึ่งร้อยบาทถ้วน → 100', () => expect(parseBahtText('หนึ่งร้อยบาทถ้วน')).toBe(100))
    it('หนึ่งร้อยเอ็ดบาทถ้วน → 101', () => expect(parseBahtText('หนึ่งร้อยเอ็ดบาทถ้วน')).toBe(101))
    it('หนึ่งพันบาทถ้วน → 1000', () => expect(parseBahtText('หนึ่งพันบาทถ้วน')).toBe(1000))
    it('หนึ่งหมื่นบาทถ้วน → 10000', () => expect(parseBahtText('หนึ่งหมื่นบาทถ้วน')).toBe(10000))
    it('หนึ่งแสนบาทถ้วน → 100000', () => expect(parseBahtText('หนึ่งแสนบาทถ้วน')).toBe(100000))
    it('หนึ่งล้านบาทถ้วน → 1000000', () => expect(parseBahtText('หนึ่งล้านบาทถ้วน')).toBe(1000000))
  })

  describe('with satang', () => {
    it('หนึ่งสตางค์ → 0.01', () => expect(parseBahtText('หนึ่งสตางค์')).toBe(0.01))
    it('ห้าสิบสตางค์ → 0.50', () => expect(parseBahtText('ห้าสิบสตางค์')).toBe(0.5))
    it('หนึ่งบาทห้าสิบสตางค์ → 1.50', () => expect(parseBahtText('หนึ่งบาทห้าสิบสตางค์')).toBe(1.5))
    it('หนึ่งร้อยบาทห้าสิบสตางค์ → 100.50', () => expect(parseBahtText('หนึ่งร้อยบาทห้าสิบสตางค์')).toBe(100.5))
  })

  describe('complex numbers', () => {
    it('31 → สามสิบเอ็ดบาทถ้วน', () => expect(parseBahtText('สามสิบเอ็ดบาทถ้วน')).toBe(31))
    it('1200000 → หนึ่งล้านสองแสนบาทถ้วน', () =>
      expect(parseBahtText('หนึ่งล้านสองแสนบาทถ้วน')).toBe(1_200_000))
    it('1234567 → roundtrip', () => {
      const text = 'หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ดบาทถ้วน'
      expect(parseBahtText(text)).toBe(1_234_567)
    })
    it('10000000 → สิบล้านบาทถ้วน', () => expect(parseBahtText('สิบล้านบาทถ้วน')).toBe(10_000_000))
    it('11000000 → สิบเอ็ดล้านบาทถ้วน', () => expect(parseBahtText('สิบเอ็ดล้านบาทถ้วน')).toBe(11_000_000))
    it('21000000 → ยี่สิบเอ็ดล้านบาทถ้วน', () =>
      expect(parseBahtText('ยี่สิบเอ็ดล้านบาทถ้วน')).toBe(21_000_000))
  })

  describe('invalid text', () => {
    it('returns null for empty string', () => {
      expect(parseBahtText('')).toBeNull()
    })
    it('returns null for whitespace only', () => {
      expect(parseBahtText('   ')).toBeNull()
    })
    it('returns null for garbage text', () => {
      expect(parseBahtText('hello world')).toBeNull()
    })
    it('returns null for text without proper suffix', () => {
      expect(parseBahtText('หนึ่งร้อย')).toBeNull()
    })
    it('returns null for garbled baht text', () => {
      expect(parseBahtText('xxxบาทถ้วน')).toBeNull()
    })
  })

  describe('edge cases', () => {
    it('ล้านบาทถ้วน → 1000000', () => {
      expect(parseBahtText('ล้านบาทถ้วน')).toBe(1_000_000)
    })
  })

  describe('roundtrip', () => {
    it('100', () => {
      const text = 'หนึ่งร้อยบาทถ้วน'
      expect(parseBahtText(text)).toBe(100)
    })
    it('999', () => {
      const text = 'เก้าร้อยเก้าสิบเก้าบาทถ้วน'
      expect(parseBahtText(text)).toBe(999)
    })
    it('100.25', () => {
      const text = 'หนึ่งร้อยบาทยี่สิบห้าสตางค์'
      expect(parseBahtText(text)).toBe(100.25)
    })
    it('101 → หนึ่งร้อยหนึ่ง', () => {
      expect(parseBahtText('หนึ่งร้อยหนึ่งบาทถ้วน')).toBe(101)
    })
    it('201 → สองร้อยหนึ่ง', () => {
      expect(parseBahtText('สองร้อยหนึ่งบาทถ้วน')).toBe(201)
    })
    it('1001 → หนึ่งพันหนึ่ง', () => {
      expect(parseBahtText('หนึ่งพันหนึ่งบาทถ้วน')).toBe(1001)
    })
  })

  describe('negative', () => {
    it('ลบหนึ่งร้อยบาทถ้วน → -100', () => {
      expect(parseBahtText('ลบหนึ่งร้อยบาทถ้วน')).toBe(-100)
    })
    it('ลบสิบเอ็ดบาทถ้วน → -11', () => {
      expect(parseBahtText('ลบสิบเอ็ดบาทถ้วน')).toBe(-11)
    })
    it('ลบห้าสิบสตางค์ → -0.50', () => {
      expect(parseBahtText('ลบห้าสิบสตางค์')).toBe(-0.5)
    })
    it('ลบหนึ่งบาทห้าสิบสตางค์ → -1.50', () => {
      expect(parseBahtText('ลบหนึ่งบาทห้าสิบสตางค์')).toBe(-1.5)
    })
  })
})

describe('isValidBahtText', () => {
  it('returns true for valid text', () => {
    expect(isValidBahtText('หนึ่งร้อยบาทถ้วน')).toBe(true)
  })
  it('returns true for satang text', () => {
    expect(isValidBahtText('หนึ่งบาทห้าสิบสตางค์')).toBe(true)
  })
  it('returns true for negative text', () => {
    expect(isValidBahtText('ลบหนึ่งร้อยบาทถ้วน')).toBe(true)
  })
  it('returns false for invalid text', () => {
    expect(isValidBahtText('hello')).toBe(false)
  })
  it('returns false for empty string', () => {
    expect(isValidBahtText('')).toBe(false)
  })
})
