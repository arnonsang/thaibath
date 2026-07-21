import { describe, expect, it } from 'vitest'
import { parseThaiNumerals, thaiNumerals } from '../src/numerals'

describe('thaiNumerals', () => {
  it('converts single digit', () => {
    expect(thaiNumerals(0)).toBe('๐')
    expect(thaiNumerals(5)).toBe('๕')
    expect(thaiNumerals(9)).toBe('๙')
  })

  it('converts multi-digit', () => {
    expect(thaiNumerals(123)).toBe('๑๒๓')
    expect(thaiNumerals(9876543210)).toBe('๙๘๗๖๕๔๓๒๑๐')
  })

  it('converts with decimal', () => {
    expect(thaiNumerals(123.45)).toBe('๑๒๓.๔๕')
  })

  it('converts negative', () => {
    expect(thaiNumerals(-123)).toBe('-๑๒๓')
  })

  it('converts string input', () => {
    expect(thaiNumerals('456')).toBe('๔๕๖')
  })

  it('converts string with commas', () => {
    expect(thaiNumerals('1,234.56')).toBe('๑,๒๓๔.๕๖')
  })
})

describe('parseThaiNumerals', () => {
  it('parses single digit', () => {
    expect(parseThaiNumerals('๐')).toBe(0)
    expect(parseThaiNumerals('๕')).toBe(5)
  })

  it('parses multi-digit', () => {
    expect(parseThaiNumerals('๑๒๓')).toBe(123)
  })

  it('parses with decimal', () => {
    expect(parseThaiNumerals('๑๒๓.๔๕')).toBe(123.45)
  })

  it('parses with commas', () => {
    expect(parseThaiNumerals('๑,๒๓๔.๕๖')).toBe(1234.56)
  })

  it('parses negative', () => {
    expect(parseThaiNumerals('-๑๒๓')).toBe(-123)
  })

  it('parses mixed arabic and thai', () => {
    expect(parseThaiNumerals('1๒3')).toBe(123)
  })

  it('returns null for invalid text', () => {
    expect(parseThaiNumerals('hello')).toBeNull()
  })

  it('returns null for empty string', () => {
    expect(parseThaiNumerals('')).toBeNull()
  })

  it('returns null for standalone minus', () => {
    expect(parseThaiNumerals('-')).toBeNull()
  })
})
