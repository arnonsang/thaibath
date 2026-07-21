import { describe, expect, it } from 'vitest'
import { getBahtSatang, roundToBaht, roundToSatang } from '../src/money'

describe('roundToSatang', () => {
  it('rounds half-up by default', () => {
    expect(roundToSatang(100.555)).toBe(100.56)
    expect(roundToSatang(100.554)).toBe(100.55)
    expect(roundToSatang(100.55)).toBe(100.55)
  })

  it('rounds with ceil', () => {
    expect(roundToSatang(100.551, 'ceil')).toBe(100.56)
    expect(roundToSatang(100.55, 'ceil')).toBe(100.55)
  })

  it('rounds with floor', () => {
    expect(roundToSatang(100.559, 'floor')).toBe(100.55)
  })

  it('handles whole numbers', () => {
    expect(roundToSatang(100)).toBe(100)
  })

  it('handles negative', () => {
    expect(roundToSatang(-100.5)).toBe(-100.5)
    expect(roundToSatang(-100.25)).toBe(-100.25)
  })

  it('throws on NaN', () => {
    expect(() => roundToSatang(Number.NaN)).toThrow(TypeError)
  })

  it('throws on Infinity', () => {
    expect(() => roundToSatang(Number.POSITIVE_INFINITY)).toThrow(TypeError)
  })
})

describe('roundToBaht', () => {
  it('rounds half-up by default', () => {
    expect(roundToBaht(100.5)).toBe(101)
    expect(roundToBaht(100.4)).toBe(100)
  })

  it('rounds with ceil', () => {
    expect(roundToBaht(100.1, 'ceil')).toBe(101)
  })

  it('rounds with floor', () => {
    expect(roundToBaht(100.9, 'floor')).toBe(100)
  })

  it('handles negative', () => {
    expect(roundToBaht(-100.5)).toBe(-100)
    expect(roundToBaht(-100.6)).toBe(-101)
  })

  it('throws on NaN', () => {
    expect(() => roundToBaht(Number.NaN)).toThrow(TypeError)
  })

  it('throws on Infinity', () => {
    expect(() => roundToBaht(Number.POSITIVE_INFINITY)).toThrow(TypeError)
  })
})

describe('getBahtSatang', () => {
  it('splits whole number', () => {
    expect(getBahtSatang(1234)).toEqual({ baht: 1234, satang: 0 })
  })

  it('splits with satang', () => {
    expect(getBahtSatang(1234.56)).toEqual({ baht: 1234, satang: 56 })
  })

  it('splits zero', () => {
    expect(getBahtSatang(0)).toEqual({ baht: 0, satang: 0 })
  })

  it('splits small satang', () => {
    expect(getBahtSatang(0.05)).toEqual({ baht: 0, satang: 5 })
  })

  it('splits lingering float', () => {
    expect(getBahtSatang(100.559)).toEqual({ baht: 100, satang: 56 })
  })

  it('handles negative', () => {
    expect(getBahtSatang(-1234.56)).toEqual({ baht: -1234, satang: 56 })
  })

  it('handles string input', () => {
    expect(getBahtSatang('1234.56')).toEqual({ baht: 1234, satang: 56 })
  })

  it('handles large satang close to next baht', () => {
    expect(getBahtSatang(100.99)).toEqual({ baht: 100, satang: 99 })
  })

  it('throws on NaN', () => {
    expect(() => getBahtSatang(Number.NaN)).toThrow(TypeError)
  })

  it('throws on Infinity', () => {
    expect(() => getBahtSatang(Number.POSITIVE_INFINITY)).toThrow(TypeError)
  })
})
