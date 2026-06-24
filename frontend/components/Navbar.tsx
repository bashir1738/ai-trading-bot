'use client'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Activity } from 'lucide-react'
import useSWR from 'swr'
import { getSymbols } from '@/lib/api'

const links = [
  { href: '/',        label: 'Signals'     },
  { href: '/trades',  label: 'Trades'      },
  { href: '/pnl',    label: 'Performance'  },
  { href: '/chart',  label: 'Chart'        },
  { href: '/status', label: 'Status'       },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeSymbol = searchParams.get('symbol') || 'BTC/USDT'

  // Fetch available symbols from the API
  const { data: symbols = ['BTC/USDT'] } = useSWR<string[]>('symbols', getSymbols, {
    fallbackData: ['BTC/USDT'],
    refreshInterval: 60000,
  })

  const handleSymbolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSymbol = e.target.value
    router.push(`${pathname}?symbol=${encodeURIComponent(newSymbol)}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link 
              href={activeSymbol ? `/?symbol=${encodeURIComponent(activeSymbol)}` : '/'} 
              className="flex items-center gap-2 shrink-0"
            >
              <Activity size={18} className="text-teal-400" />
              <span className="text-teal-400 font-bold text-base tracking-tight hidden sm:inline">
                TradingBot
              </span>
            </Link>

            {/* Nav links */}
            <nav className="flex items-center gap-1 overflow-x-auto scrollbar-none">
              {links.map(({ href, label }) => {
                const active = pathname === href
                const targetUrl = activeSymbol ? `${href === '/' ? '/' : href}?symbol=${encodeURIComponent(activeSymbol)}` : href
                return (
                  <Link
                    key={href}
                    href={targetUrl || '/'}
                    className={`
                      relative px-3 py-1.5 text-sm font-medium rounded-lg
                      transition-colors duration-150 whitespace-nowrap
                      ${active
                        ? 'text-teal-400 bg-teal-400/10'
                        : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/60'
                      }
                    `}
                  >
                    {label}
                    {active && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-teal-400 rounded-full" />
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Symbol Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 hidden md:inline">Asset:</span>
            <select
              value={activeSymbol}
              onChange={handleSymbolChange}
              className="bg-gray-900 border border-gray-800 text-gray-200 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500/50 cursor-pointer"
            >
              {symbols.map(sym => (
                <option key={sym} value={sym}>
                  {sym}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}
