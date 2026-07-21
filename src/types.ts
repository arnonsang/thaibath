export interface BahtTextOptions {
  unit?: string
  suffix?: string
  subUnit?: string
}

export interface FormatOptions {
  symbol?: boolean
  decimals?: number
}

export type RoundingMode = 'round' | 'ceil' | 'floor'
