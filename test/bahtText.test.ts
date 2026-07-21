import { describe, expect, it } from 'vitest'
import { bahtText } from '../src/bahtText'

describe('bahtText', () => {
  describe('zero', () => {
    it('returns ศูนย์บาทถ้วน for 0', () => {
      expect(bahtText(0)).toBe('ศูนย์บาทถ้วน')
    })

    it('returns ศูนย์บาทถ้วน for 0.00', () => {
      expect(bahtText(0.0)).toBe('ศูนย์บาทถ้วน')
    })

    it('returns ศูนย์บาทถ้วน for "0"', () => {
      expect(bahtText('0')).toBe('ศูนย์บาทถ้วน')
    })

    it('returns ศูนย์บาทถ้วน for very small rounded number', () => {
      expect(bahtText(0.001)).toBe('ศูนย์บาทถ้วน')
    })
  })

  describe('single digits', () => {
    it('1', () => expect(bahtText(1)).toBe('หนึ่งบาทถ้วน'))
    it('2', () => expect(bahtText(2)).toBe('สองบาทถ้วน'))
    it('5', () => expect(bahtText(5)).toBe('ห้าบาทถ้วน'))
    it('9', () => expect(bahtText(9)).toBe('เก้าบาทถ้วน'))
  })

  describe('tens', () => {
    it('10', () => expect(bahtText(10)).toBe('สิบบาทถ้วน'))
    it('11', () => expect(bahtText(11)).toBe('สิบเอ็ดบาทถ้วน'))
    it('12', () => expect(bahtText(12)).toBe('สิบสองบาทถ้วน'))
    it('20', () => expect(bahtText(20)).toBe('ยี่สิบบาทถ้วน'))
    it('21', () => expect(bahtText(21)).toBe('ยี่สิบเอ็ดบาทถ้วน'))
    it('25', () => expect(bahtText(25)).toBe('ยี่สิบห้าบาทถ้วน'))
    it('30', () => expect(bahtText(30)).toBe('สามสิบบาทถ้วน'))
    it('31', () => expect(bahtText(31)).toBe('สามสิบเอ็ดบาทถ้วน'))
    it('99', () => expect(bahtText(99)).toBe('เก้าสิบเก้าบาทถ้วน'))
  })

  describe('hundreds', () => {
    it('100', () => expect(bahtText(100)).toBe('หนึ่งร้อยบาทถ้วน'))
    it('101', () => expect(bahtText(101)).toBe('หนึ่งร้อยหนึ่งบาทถ้วน'))
    it('110', () => expect(bahtText(110)).toBe('หนึ่งร้อยสิบบาทถ้วน'))
    it('111', () => expect(bahtText(111)).toBe('หนึ่งร้อยสิบเอ็ดบาทถ้วน'))
    it('200', () => expect(bahtText(200)).toBe('สองร้อยบาทถ้วน'))
    it('201', () => expect(bahtText(201)).toBe('สองร้อยหนึ่งบาทถ้วน'))
    it('999', () => expect(bahtText(999)).toBe('เก้าร้อยเก้าสิบเก้าบาทถ้วน'))
  })

  describe('thousands', () => {
    it('1000', () => expect(bahtText(1_000)).toBe('หนึ่งพันบาทถ้วน'))
    it('1001', () => expect(bahtText(1_001)).toBe('หนึ่งพันหนึ่งบาทถ้วน'))
    it('1010', () => expect(bahtText(1_010)).toBe('หนึ่งพันสิบบาทถ้วน'))
    it('1100', () => expect(bahtText(1_100)).toBe('หนึ่งพันหนึ่งร้อยบาทถ้วน'))
    it('9999', () => expect(bahtText(9_999)).toBe('เก้าพันเก้าร้อยเก้าสิบเก้าบาทถ้วน'))
  })

  describe('ten thousands', () => {
    it('10000', () => expect(bahtText(10_000)).toBe('หนึ่งหมื่นบาทถ้วน'))
    it('10001', () => expect(bahtText(10_001)).toBe('หนึ่งหมื่นหนึ่งบาทถ้วน'))
    it('11000', () => expect(bahtText(11_000)).toBe('หนึ่งหมื่นหนึ่งพันบาทถ้วน'))
  })

  describe('hundred thousands', () => {
    it('100000', () => expect(bahtText(100_000)).toBe('หนึ่งแสนบาทถ้วน'))
    it('100001', () => expect(bahtText(100_001)).toBe('หนึ่งแสนหนึ่งบาทถ้วน'))
  })

  describe('millions', () => {
    it('1000000', () => expect(bahtText(1_000_000)).toBe('หนึ่งล้านบาทถ้วน'))
    it('1000001', () => expect(bahtText(1_000_001)).toBe('หนึ่งล้านหนึ่งบาทถ้วน'))
    it('1100000', () => expect(bahtText(1_100_000)).toBe('หนึ่งล้านหนึ่งแสนบาทถ้วน'))
    it('1234567', () => expect(bahtText(1_234_567)).toBe('หนึ่งล้านสองแสนสามหมื่นสี่พันห้าร้อยหกสิบเจ็ดบาทถ้วน'))
  })

  describe('ten millions', () => {
    it('10000000', () => expect(bahtText(10_000_000)).toBe('สิบล้านบาทถ้วน'))
    it('11000000', () => expect(bahtText(11_000_000)).toBe('สิบเอ็ดล้านบาทถ้วน'))
    it('20000000', () => expect(bahtText(20_000_000)).toBe('ยี่สิบล้านบาทถ้วน'))
    it('21000000', () => expect(bahtText(21_000_000)).toBe('ยี่สิบเอ็ดล้านบาทถ้วน'))
  })

  describe('large numbers', () => {
    it('100000000', () => expect(bahtText(100_000_000)).toBe('หนึ่งร้อยล้านบาทถ้วน'))
    it('1000000000', () => expect(bahtText(1_000_000_000)).toBe('หนึ่งพันล้านบาทถ้วน'))
    it('2100000000', () => expect(bahtText(2_100_000_000)).toBe('สองพันหนึ่งร้อยล้านบาทถ้วน'))
    it('MAX_SAFE_INTEGER', () => expect(bahtText(9_007_199_254_740_991)).toMatch(/บาทถ้วน$/))
  })

  describe('decimals (satang)', () => {
    it('0.01', () => expect(bahtText(0.01)).toBe('หนึ่งสตางค์'))
    it('0.05', () => expect(bahtText(0.05)).toBe('ห้าสตางค์'))
    it('0.10', () => expect(bahtText(0.1)).toBe('สิบสตางค์'))
    it('0.25', () => expect(bahtText(0.25)).toBe('ยี่สิบห้าสตางค์'))
    it('0.50', () => expect(bahtText(0.5)).toBe('ห้าสิบสตางค์'))
    it('0.99', () => expect(bahtText(0.99)).toBe('เก้าสิบเก้าสตางค์'))
    it('1.00', () => expect(bahtText(1.0)).toBe('หนึ่งบาทถ้วน'))
    it('1.50', () => expect(bahtText(1.5)).toBe('หนึ่งบาทห้าสิบสตางค์'))
    it('100.50', () => expect(bahtText(100.5)).toBe('หนึ่งร้อยบาทห้าสิบสตางค์'))
    it('1.01', () => expect(bahtText(1.01)).toBe('หนึ่งบาทหนึ่งสตางค์'))
    it('1.11', () => expect(bahtText(1.11)).toBe('หนึ่งบาทสิบเอ็ดสตางค์'))
    it('1.21', () => expect(bahtText(1.21)).toBe('หนึ่งบาทยี่สิบเอ็ดสตางค์'))
    it('.50 string', () => expect(bahtText('.50')).toBe('ห้าสิบสตางค์'))
    it('0.9 rounds to 90 satang', () => expect(bahtText(0.9)).toBe('เก้าสิบสตางค์'))
  })

  describe('string input', () => {
    it('handles string "100"', () => expect(bahtText('100')).toBe('หนึ่งร้อยบาทถ้วน'))
    it('handles string "0.50"', () => expect(bahtText('0.50')).toBe('ห้าสิบสตางค์'))
    it('handles string "1.00"', () => expect(bahtText('1.00')).toBe('หนึ่งบาทถ้วน'))
    it('handles string with commas', () => expect(bahtText('1,000')).toBe('หนึ่งพันบาทถ้วน'))
    it('handles string with spaces', () => expect(bahtText('1 000')).toBe('หนึ่งพันบาทถ้วน'))
  })

  describe('custom options', () => {
    it('custom unit', () => {
      expect(bahtText(100, { unit: 'หน่วย' })).toBe('หนึ่งร้อยหน่วยถ้วน')
    })
    it('custom suffix', () => {
      expect(bahtText(100, { suffix: 'ล้วน' })).toBe('หนึ่งร้อยบาทล้วน')
    })
    it('custom subUnit', () => {
      expect(bahtText(0.5, { subUnit: 'สต.' })).toBe('ห้าสิบสต.')
    })
    it('custom unit and suffix on satang', () => {
      expect(bahtText(100.5, { unit: 'หน่วย', subUnit: 'สต.' })).toBe('หนึ่งร้อยหน่วยห้าสิบสต.')
    })
  })

  describe('negative numbers', () => {
    it('-1', () => expect(bahtText(-1)).toBe('ลบหนึ่งบาทถ้วน'))
    it('-10', () => expect(bahtText(-10)).toBe('ลบสิบบาทถ้วน'))
    it('-11', () => expect(bahtText(-11)).toBe('ลบสิบเอ็ดบาทถ้วน'))
    it('-21', () => expect(bahtText(-21)).toBe('ลบยี่สิบเอ็ดบาทถ้วน'))
    it('-100', () => expect(bahtText(-100)).toBe('ลบหนึ่งร้อยบาทถ้วน'))
    it('-201', () => expect(bahtText(-201)).toBe('ลบสองร้อยหนึ่งบาทถ้วน'))
    it('-0.50', () => expect(bahtText(-0.5)).toBe('ลบห้าสิบสตางค์'))
    it('-1.50', () => expect(bahtText(-1.5)).toBe('ลบหนึ่งบาทห้าสิบสตางค์'))
    it('string "-100"', () => expect(bahtText('-100')).toBe('ลบหนึ่งร้อยบาทถ้วน'))
  })

  describe('errors', () => {
    it('throws TypeError on NaN', () => {
      expect(() => bahtText(Number.NaN)).toThrow(TypeError)
    })
    it('throws TypeError on Infinity', () => {
      expect(() => bahtText(Number.POSITIVE_INFINITY)).toThrow(TypeError)
    })
  })
})
