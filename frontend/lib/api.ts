import type { BotStatus, Candle, DailyStat, PnLSummary, Signal, Trade } from './types'

async function fetchApi<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error(`API error ${res.status}: ${url}`)
  return res.json() as Promise<T>
}

export const getSignals = (limit = 20, symbol?: string): Promise<Signal[]> => {
  const url = symbol 
    ? `/api/signals?limit=${limit}&symbol=${encodeURIComponent(symbol)}`
    : `/api/signals?limit=${limit}`
  return fetchApi<Signal[]>(url)
}

export const getCandles = (symbol: string, timeframe: string, limit: number): Promise<Candle[]> =>
  fetchApi<Candle[]>(`/api/candles?symbol=${encodeURIComponent(symbol)}&timeframe=${timeframe}&limit=${limit}`)

export const getPnL = (days: number): Promise<DailyStat[]> =>
  fetchApi<DailyStat[]>(`/api/pnl?days=${days}`)

export const getPnLSummary = (): Promise<PnLSummary> =>
  fetchApi<PnLSummary>('/api/pnl/summary')

export const getBotStatus = (symbol?: string): Promise<BotStatus> => {
  const url = symbol 
    ? `/api/status?symbol=${encodeURIComponent(symbol)}`
    : '/api/status'
  return fetchApi<BotStatus>(url)
}

export const getTrades = (limit = 50, symbol?: string): Promise<Trade[]> => {
  const url = symbol
    ? `/api/trades?limit=${limit}&symbol=${encodeURIComponent(symbol)}`
    : `/api/trades?limit=${limit}`
  return fetchApi<Trade[]>(url)
}

export const getSymbols = (): Promise<string[]> =>
  fetchApi<string[]>('/api/symbols')
