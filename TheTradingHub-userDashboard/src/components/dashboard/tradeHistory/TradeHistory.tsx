/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useMemo } from "react"

interface Trade {
  openDate: string
  closeDate: string
  symbol: string
  type: string
  lots: number
  entryPrice: number
  exitPrice: number
  pnl: number
  isPositive: boolean
}

interface TradeHistoryProps {
  singleAccount?: any
  dateFilter?: "today" | "week" | "month" | "last_month" | "" | null
}

export default function TradeHistory({ singleAccount, dateFilter }: TradeHistoryProps) {
  const [showAll, setShowAll] = useState(false)

  const tradesRaw = useMemo(() => {
    if (!singleAccount?.Account) return []

    const account = singleAccount.Account

    switch (dateFilter) {
      case "today":
        return account?.["Today History Data"]?.["Trade History"] || []
      case "week":
        return account?.["Last Week History Data"]?.["Trade History"] || []
      case "month":
        return account?.["Current Month History Data"]?.["Trade History"] || []
      case "last_month":
        return account?.["Last Month History Data"]?.["Trade History"] || []
      default:
        return account?.["All History Data"]?.["Trade History"] || []
    }
  }, [singleAccount, dateFilter])

  const trades: Trade[] = tradesRaw
    .map((t: any) => ({
      openDate: t["Open Date/Time"],
      closeDate: t["Closed Date/Time"],
      symbol: t["Symbol"],
      type: t["Type"],
      lots: t["Lot"],
      entryPrice: t["Entry Price"],
      exitPrice: t["Exit Price"],
      pnl: Number(t["PNL"]),
      isPositive: Number(t["PNL"]) >= 0,
    }))
    // Sort by close date (latest first)
    .sort((a:any, b:any) => new Date(b.openDate).getTime() - new Date(a.openDate).getTime())


  const visibleTrades = showAll ? trades : trades.slice(0, 10)

  // Helper to format PNL with +/-
  const formatPNL = (pnl: number) => {
    return pnl > 0 ? `+${pnl.toFixed(2)}` : pnl.toFixed(2)
  }

  return (
    <div className="w-full bg-[#1d1d29] rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[18px] xl:text-[20px] font-semibold text-white">
          Trade History{" "}
          {dateFilter === "today"
            ? "(Today)"
            : dateFilter === "week"
            ? "(Last Week)"
            : dateFilter === "month"
            ? "(Current Month)"
            : dateFilter === "last_month"
            ? "(Last Month)"
            : "(All)"}
        </h2>

        {trades.length > 10 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            {showAll ? "Show Less" : "View All"}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              className={`${showAll ? "rotate-90" : ""} transition-transform`}
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Show No Data message */}
      {trades.length === 0 ? (
        <div className="flex items-center justify-center text-white text-lg py-10">
          No trade history available.
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <div className="rounded-2xl overflow-hidden">
              <div className="grid grid-cols-8 gap-4 px-6 py-4 bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#a855f7] rounded-2xl">
                <div className="text-white font-semibold">Open Date/Time</div>
                <div className="text-white font-semibold">Close Date/Time</div>
                <div className="text-white font-semibold">Symbol</div>
                <div className="text-white font-semibold">Type</div>
                <div className="text-white font-semibold">Lots</div>
                <div className="text-white font-semibold">Entry Price</div>
                <div className="text-white font-semibold">Exit Price</div>
                <div className="text-white font-semibold">PNL</div>
              </div>
            </div>

            <div className="rounded-b-2xl overflow-hidden">
              {visibleTrades.map((t, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-8 gap-4 px-6 py-4 ${
                    i !== visibleTrades.length - 1 ? "border-b border-slate-700/50" : ""
                  }`}
                >
                  <div className="text-white">
                    <span>
                      {t.openDate.split(" ").map((part, index, array) => (
                        <span key={index}>
                          {part}
                          {index < array.length - 1 && <br />}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="text-white">
                    <span>
                      {t.closeDate.split(" ").map((part, index, array) => (
                        <span key={index}>
                          {part}
                          {index < array.length - 1 && <br />}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="text-white">{t.symbol}</div>
                  <div className="text-white">{t.type}</div>
                  <div className="text-white">{t.lots}</div>
                  <div className="text-white">{t.entryPrice}</div>
                  <div className="text-white">{t.exitPrice}</div>
                  <div
                    className={`${t.isPositive ? "text-green-500" : "text-red-500 "}`}
                  >
                    {formatPNL(t.pnl)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="flex flex-col gap-4 md:hidden">
            {visibleTrades.map((t, i) => (
              <div
                key={i}
                className="bg-[#1f2030] border border-slate-700/50 rounded-xl p-4 space-y-2"
              >
                <div className="flex justify-between text-white font-semibold text-sm">
                  <span>Open Date/Time</span>
                  <span>{t.openDate}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm">
                  <span>Close Date/Time</span>
                  <span>{t.closeDate}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Symbol</span>
                  <span>{t.symbol}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Type</span>
                  <span>{t.type}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Lots</span>
                  <span>{t.lots}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Entry Price</span>
                  <span>{t.entryPrice}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>Exit Price</span>
                  <span>{t.exitPrice}</span>
                </div>
                <div className="flex justify-between text-gray-300 text-sm">
                  <span>PNL</span>
                  <span className={`${t.isPositive ? "text-green-500" : "text-red-500"} font-semibold`}>
                    {formatPNL(t.pnl)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
