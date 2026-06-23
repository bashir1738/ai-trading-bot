import { NextResponse } from 'next/server'
import getDb from '@/lib/db'

export async function GET() {
  try {
    const db = getDb()
    const rows = db.prepare('SELECT DISTINCT symbol FROM candles').all() as { symbol: string }[]
    const dbSymbols = rows.map(r => r.symbol)

    const envSymbolStr = process.env.BOT_SYMBOL || 'BTC/USDT'
    const envSymbols = envSymbolStr.split(',').map(s => s.trim())

    const allSymbols = Array.from(new Set([...envSymbols, ...dbSymbols]))

    return NextResponse.json(allSymbols)
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}
