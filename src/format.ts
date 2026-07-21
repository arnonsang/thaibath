import { getBahtSatang } from './money.js'
import type { FormatOptions } from './types.js'

export function format(amount: number, options?: FormatOptions): string {
  const symbol = options?.symbol ?? true
  const decimals = options?.decimals ?? 2

  if (!Number.isFinite(amount)) {
    throw new TypeError(`format: expected a finite number, got ${amount}`)
  }

  const formatted = new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount)

  return symbol ? `฿${formatted}` : formatted
}

export function formatLong(amount: number, options?: FormatOptions): string {
  const decimals = options?.decimals ?? 0

  if (!Number.isFinite(amount)) {
    throw new TypeError(`formatLong: expected a finite number, got ${amount}`)
  }

  const { baht, satang } = getBahtSatang(amount)

  const bahtFormatted = new Intl.NumberFormat('th-TH').format(Math.abs(baht))
  const sign = amount < 0 ? '-' : ''

  if (satang > 0 || decimals > 0) {
    const satangStr = String(satang).padStart(2, '0')
    return `${sign}${bahtFormatted} บาท ${satangStr} สตางค์`
  }

  return `${sign}${bahtFormatted} บาทถ้วน`
}
